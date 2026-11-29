'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { PlatformNavbar } from '@/components/PlatformNavbar';
import { Search, Users, ArrowRight, Sparkles } from 'lucide-react';

interface MemberSummary {
  username: string;
  displayName: string;
  headline?: string;
  mood?: string;
  avatarUrl?: string;
}

export default function MembersPage() {
  const [query, setQuery] = useState('');
  const [members, setMembers] = useState<MemberSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(() => {
      setLoading(true);
      const url = query.trim()
        ? `/api/profiles?q=${encodeURIComponent(query.trim())}`
        : '/api/profiles';

      fetch(url)
        .then((res) => (res.ok ? res.json() : { profiles: [] }))
        .then((data) => {
          if (!cancelled) {
            setMembers(Array.isArray(data?.profiles) ? data.profiles : []);
          }
        })
        .catch(() => {
          if (!cancelled) setMembers([]);
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }, 180);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <PlatformNavbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold">
              <Users className="w-3.5 h-3.5" />
              <span>Community Directory</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Member Profiles
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Browse and search Teramee members, check out their custom CSS spaces, and leave a wall comment.
            </p>
          </div>

          <div className="w-full sm:w-80">
            <label htmlFor="member-search" className="sr-only">
              Search members
            </label>
            <div className="flex items-center gap-2 rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 focus-within:border-cyan-500 transition-colors">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                id="member-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by @handle or name..."
                className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {loading ? (
          <div className="py-16 flex flex-col items-center justify-center gap-3 text-slate-400">
            <div className="w-7 h-7 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-xs font-mono">Loading member directory...</span>
          </div>
        ) : members.length === 0 ? (
          <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-10 text-center space-y-3">
            <Sparkles className="w-8 h-8 text-slate-500 mx-auto" />
            <h2 className="text-base font-bold text-white">No matching members found</h2>
            <p className="text-xs text-slate-400">
              {query.trim()
                ? `No profiles matched "${query.trim()}". Try another handle or display name.`
                : 'No member profiles are available yet.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {members.map((member) => (
              <Link
                key={member.username}
                href={`/user/${member.username}`}
                prefetch={false}
                className="group rounded-2xl bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/50 p-4 transition-all flex items-start gap-3.5 shadow-sm"
              >
                {member.avatarUrl ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={member.avatarUrl}
                    alt={member.displayName}
                    className="w-14 h-14 rounded-xl object-cover border border-slate-700 shrink-0 bg-slate-800"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-xl border border-slate-700 bg-slate-800 flex items-center justify-center text-slate-300 font-bold text-lg shrink-0">
                    {(member.displayName || member.username).charAt(0).toUpperCase()}
                  </div>
                )}

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-white truncate group-hover:text-cyan-300 transition-colors">
                      {member.displayName || member.username}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 shrink-0 transition-colors" />
                  </div>
                  <div className="text-xs font-mono text-cyan-400 truncate">
                    @{member.username}
                  </div>
                  {member.headline && (
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {member.headline}
                    </p>
                  )}
                  {member.mood && (
                    <span className="inline-block text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      Mood: {member.mood}
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
