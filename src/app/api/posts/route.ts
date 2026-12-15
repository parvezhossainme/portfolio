import { NextResponse } from 'next/server';

import { fetchPosts } from '@/lib/posts';

export async function GET() {
  try {
    const posts = await fetchPosts();

    return NextResponse.json(posts, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=7200',
      },
    });
  } catch (error) {
    console.error('Error fetching posts:', error);

    return NextResponse.json({ error: 'Failed to fetch posts' }, { status: 500 });
  }
}
