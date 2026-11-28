import { NextRequest, NextResponse } from 'next/server';
import { getAllProfiles } from '@/lib/db';

export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get('q') || '').trim().toLowerCase();
  const all = getAllProfiles().filter((p) => p.username.toLowerCase() !== 'tom');

  const filtered = q
    ? all.filter(
        (p) =>
          p.username.toLowerCase().includes(q) ||
          p.displayName.toLowerCase().includes(q) ||
          (p.headline || '').toLowerCase().includes(q)
      )
    : all;

  const profiles = filtered
    .sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''))
    .slice(0, 50)
    .map((p) => ({
      username: p.username,
      displayName: p.displayName,
      headline: p.headline || '',
      mood: p.mood || '',
      avatarUrl: p.avatarUrl || ''
    }));

  return NextResponse.json({ profiles });
}
