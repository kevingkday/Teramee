'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { PlatformNavbar } from '@/components/PlatformNavbar';
import { ThemeEditor } from '@/components/ThemeEditor';
import { UserProfile } from '@/lib/types';
import { THEME_PRESETS } from '@/lib/presets';
import { Lock, Sparkles, ArrowRight, Palette } from 'lucide-react';

function createBlankProfile(username: string): UserProfile {
  const clean = username.toLowerCase().trim() || 'member';
  const displayName = clean.charAt(0).toUpperCase() + clean.slice(1);
  return {
    username: clean,
    displayName,
    headline: `${displayName} is on Teramee`,
    tagline: '',
    mood: '',
    avatarUrl: '',
    bannerUrl: '',
    bioHtml: '',
    whoIdLikeToMeetHtml: '',
    interestsHtml: '',
    songTitle: '',
    songArtist: '',
    songAudioUrl: '',
    mediaType: 'retro-cassette',
    mediaUrl: '',
    tokens: THEME_PRESETS[0].tokens,
    layout: [
      { id: 'bio', title: 'About Me & Interests', column: 'left', order: 1, visible: true },
      { id: 'photos', title: 'My Pics & Polaroids', column: 'left', order: 2, visible: true },
      { id: 'interests', title: 'Details & Favorites', column: 'left', order: 3, visible: true },
      { id: 'mediaPlayer', title: 'Profile Track Player', column: 'right', order: 1, visible: true },
      { id: 'topConnections', title: `${displayName}'s Top 8`, column: 'right', order: 2, visible: true },
      { id: 'guestbook', title: 'Friend Blurbs & Comments', column: 'right', order: 3, visible: true }
    ],
    rawCss: THEME_PRESETS[0].sampleCss || '',
    topFriends: [
      {
        id: 'f1',
        name: 'Kevin',
        username: 'kevin',
        avatarUrl: 'https://github.com/kevingkday.png',
        role: 'First Friend',
        status: 'online'
      }
    ],
    friends: ['kevin'],
    photos: [],
    guestbook: [],
    updatedAt: new Date().toISOString()
  };
}

function EditorContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawUserParam = searchParams.get('user');
  const isNew = searchParams.get('new') === 'true';

  const [authChecked, setAuthChecked] = useState<boolean>(false);
  const [authedUser, setAuthedUser] = useState<string | null>(null);
  const [deniedTarget, setDeniedTarget] = useState<string | null>(null);

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let isCancelled = false;
    const requested = rawUserParam ? rawUserParam.toLowerCase().trim() : null;
    const normalizedRequested = requested === 'tom' ? 'kevin' : requested;

    fetch('/api/auth/me')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (isCancelled) return;
        const sessionUser =
          data?.authenticated && data?.user?.username
            ? String(data.user.username).toLowerCase()
            : null;

        if (!sessionUser) {
          setAuthedUser(null);
          setAuthChecked(true);
          setLoading(false);
          if (isNew) {
            router.replace('/signup');
          }
          return;
        }

        setAuthedUser(sessionUser);

        if (normalizedRequested && normalizedRequested !== sessionUser) {
          setDeniedTarget(normalizedRequested);
          setAuthChecked(true);
          setLoading(false);
          return;
        }

        setDeniedTarget(null);
        setAuthChecked(true);

        fetch(`/api/profiles/${encodeURIComponent(sessionUser)}`)
          .then((res) => (res.ok ? res.json() : null))
          .then((profData) => {
            if (isCancelled) return;
            if (profData?.profile) {
              setProfile(profData.profile);
            } else {
              setProfile(createBlankProfile(sessionUser));
            }
          })
          .catch(() => {
            if (!isCancelled) {
              setProfile(createBlankProfile(sessionUser));
            }
          })
          .finally(() => {
            if (!isCancelled) setLoading(false);
          });
      })
      .catch(() => {
        if (isCancelled) return;
        setAuthedUser(null);
        setAuthChecked(true);
        setLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [rawUserParam, isNew, router]);

  if (!authChecked || loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col">
        <PlatformNavbar />
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-3">
          <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-xs text-slate-400 font-mono">Verifying Theme Studio session...</p>
        </div>
      </div>
    );
  }

  if (!authedUser) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col">
        <PlatformNavbar />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8 text-center space-y-5 shadow-2xl">
            <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h1 className="text-xl font-black text-white">Sign In Required</h1>
              <p className="text-xs text-slate-400 leading-relaxed">
                Theme Studio is private to each profile owner. Sign in with your account in the top bar or claim a new handle to customize your own space.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <Link
                href="/signup"
                className="flex-1 px-4 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-indigo-600 hover:from-pink-400 hover:to-indigo-500 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Claim Your Handle</span>
              </Link>
              <Link
                href="/members"
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Browse Members</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (deniedTarget) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col">
        <PlatformNavbar currentUsername={authedUser} />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8 text-center space-y-5 shadow-2xl">
            <div className="w-12 h-12 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400 mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h1 className="text-xl font-black text-white">Owner Session Required</h1>
              <p className="text-xs text-slate-400 leading-relaxed">
                You are signed in as <span className="font-mono text-cyan-300">@{authedUser}</span>. Only the owner of <span className="font-mono text-white">@{deniedTarget}</span> can open their Theme Studio.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <Link
                href={`/editor?user=${authedUser}`}
                className="flex-1 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
              >
                <Palette className="w-3.5 h-3.5" />
                <span>Open My Studio</span>
              </Link>
              <Link
                href={`/user/${deniedTarget}`}
                prefetch={false}
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors flex items-center justify-center gap-1.5"
              >
                <span>View @{deniedTarget}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const activeProfile = profile || createBlankProfile(authedUser);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <PlatformNavbar currentUsername={authedUser} />
      <main className="flex-1">
        <ThemeEditor key={activeProfile.username} initialProfile={activeProfile} isClaimingNew={isNew} />
      </main>
    </div>
  );
}

export default function EditorPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
          <div className="space-y-2 text-center">
            <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="text-xs text-slate-400 font-mono">Loading Teramee Theme Studio...</p>
          </div>
        </div>
      }
    >
      <EditorContent />
    </Suspense>
  );
}
