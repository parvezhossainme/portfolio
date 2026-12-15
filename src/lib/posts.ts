import { safeHttpUrl } from './url';

export interface Post {
  id: string;
  title: string;
  brief: string;
  slug: string;
  url: string;
  publishedAt: string;
  readTimeInMinutes?: number;
  coverImage?: string;
  tags: { name: string }[];
  source: 'hashnode' | 'medium';
}

interface HashnodePost {
  id: string;
  title: string;
  brief: string;
  slug: string;
  url: string;
  publishedAt: string;
  readTimeInMinutes: number;
  coverImage?: { url: string };
  tags: { name: string }[];
}

interface MediumItem {
  title: string;
  link: string;
  pubDate: string;
  description: string;
  categories: string[];
}

const HASHNODE_QUERY = `
  query GetPosts($host: String!, $first: Int!) {
    publication(host: $host) {
      posts(first: $first) {
        edges {
          node {
            id
            title
            brief
            slug
            url
            publishedAt
            readTimeInMinutes
            coverImage {
              url
            }
            tags {
              name
            }
          }
        }
      }
    }
  }
`;

function extractImageFromContent(content: string): string | undefined {
  if (!content) return undefined;
  const imgMatch = content.match(/<img[^>]+src="([^">]+)"/);
  return imgMatch ? imgMatch[1] : undefined;
}

async function fetchHashnodePosts(posts: Post[]): Promise<void> {
  const hashnodeHost = process.env.NEXT_PUBLIC_HASHNODE_PUBLICATION_HOST;
  if (!hashnodeHost) return;

  try {
    const response = await fetch('https://gql.hashnode.com/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: process.env.HASHNODE_API_TOKEN || '',
      },
      body: JSON.stringify({
        query: HASHNODE_QUERY,
        variables: { host: hashnodeHost, first: 10 },
      }),
      cache: 'force-cache',
      next: { revalidate: 3600 },
    });

    if (!response.ok) return;

    const data = await response.json();
    const edges = data?.data?.publication?.posts?.edges || [];

    edges.forEach((edge: { node: HashnodePost }) => {
      const post = edge.node;
      const url = safeHttpUrl(post.url);
      if (!url) return;

      posts.push({
        id: `hashnode-${post.id}`,
        title: post.title,
        brief: post.brief,
        slug: post.slug,
        url,
        publishedAt: post.publishedAt,
        readTimeInMinutes: post.readTimeInMinutes,
        coverImage: safeHttpUrl(post.coverImage?.url),
        tags: post.tags.map((tag) => ({ name: tag.name })),
        source: 'hashnode',
      });
    });
  } catch (error) {
    console.error('Error fetching Hashnode posts:', error);
  }
}

async function fetchMediumPosts(posts: Post[]): Promise<void> {
  const mediumUsername = process.env.NEXT_PUBLIC_MEDIUM_USERNAME;
  if (!mediumUsername) return;

  try {
    const response = await fetch(
      `https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/${mediumUsername}`,
      { cache: 'force-cache', next: { revalidate: 3600 } }
    );

    if (!response.ok) return;

    const data = await response.json();
    const items: MediumItem[] = data?.items || [];

    items.slice(0, 10).forEach((post, index) => {
      const url = safeHttpUrl(post.link);
      if (!url) return;

      const brief =
        post.description?.replace(/<[^>]*>/g, '').substring(0, 200) + '...';

      posts.push({
        id: `medium-${index}-${url}`,
        title: post.title,
        brief: brief || 'No description available',
        slug: url.split('/').pop() || '',
        url,
        publishedAt: post.pubDate,
        readTimeInMinutes: Math.ceil((post.description?.length || 0) / 200),
        coverImage: safeHttpUrl(extractImageFromContent(post.description)),
        tags: post.categories?.map((name) => ({ name })) || [],
        source: 'medium',
      });
    });
  } catch (error) {
    console.error('Error fetching Medium posts:', error);
  }
}

/** Aggregates Hashnode + Medium posts, newest first, capped at 20. */
export async function fetchPosts(): Promise<Post[]> {
  const posts: Post[] = [];
  await Promise.all([fetchHashnodePosts(posts), fetchMediumPosts(posts)]);
  posts.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
  return posts.slice(0, 20);
}
