import { NextResponse } from 'next/server';

interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
  created_at: string;
  updated_at: string;
  pushed_at: string;
  fork: boolean;
  private: boolean;
}

const REPOS_ENDPOINT = (username: string) =>
  `https://api.github.com/users/${username}/repos?sort=updated&per_page=100&type=owner`;

const BASE_HEADERS = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'Portfolio-App',
};

async function fetchRepos(username: string, token?: string) {
  const headers: Record<string, string> = { ...BASE_HEADERS };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return fetch(REPOS_ENDPOINT(username), {
    headers,
    next: { revalidate: 3600 },
  });
}

export async function GET() {
  try {
    const githubToken = process.env.GITHUB_TOKEN;
    const githubUsername = process.env.GITHUB_USERNAME || 'parvezhossainme';

    let response = await fetchRepos(githubUsername, githubToken);

    // An expired or under-scoped token should not take the archive down.
    // GitHub's public endpoint is rate-limited but sufficient for this page,
    // and the response is cached for an hour.
    if (githubToken && (response.status === 401 || response.status === 403)) {
      response = await fetchRepos(githubUsername);
    }

    if (!response.ok) {
      throw new Error(`GitHub API responded with status ${response.status}`);
    }

    const repos = (await response.json()) as GitHubRepo[];

    const publicRepos = repos
      .filter((repo) => !repo.private)
      .sort((a, b) => {
        // Surface documented, first-party work before unexplained forks and
        // scratch repositories, then fall back to recency.
        if (Boolean(a.description) !== Boolean(b.description)) {
          return a.description ? -1 : 1;
        }
        if (a.fork !== b.fork) {
          return a.fork ? 1 : -1;
        }
        return (
          new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
        );
      });

    return NextResponse.json(publicRepos, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=7200',
      },
    });
  } catch (error) {
    console.error('Error fetching GitHub repositories:', error);

    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}
