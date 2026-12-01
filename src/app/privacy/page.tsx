import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { DEFAULT_SHARE_IMAGE, SITE_NAME } from '@/lib/seo';
import { PlatformNavbar } from '@/components/PlatformNavbar';
import {
  ShieldCheck,
  Database,
  Cookie,
  Globe,
  Eye,
  Lock,
  UserCheck,
  Mail,
  FileText
} from 'lucide-react';

const title = 'Privacy Policy | Teramee';
const description =
  'How Teramee collects, uses, stores, and protects your account information, custom profile data, and cookies.';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/privacy'
  },
  openGraph: {
    title,
    description,
    url: '/privacy',
    siteName: SITE_NAME,
    images: [DEFAULT_SHARE_IMAGE]
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/twitter-image']
  }
};

const LAST_UPDATED = 'December 1, 2026';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-pink-500 selection:text-white">
      <PlatformNavbar />

      {/* Header */}
      <section className="relative overflow-hidden pt-14 pb-10 border-b border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/25 via-slate-950 to-slate-950 -z-10" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>Last Updated: {LAST_UPDATED}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Privacy{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
              Policy
            </span>
          </h1>

          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Teramee is built for creative expression, not surveillance advertising. Here is a clear, plain-English
            breakdown of what information we collect, how we use it, and the controls you have over your space.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs">
            <Link
              href="/"
              className="text-slate-400 hover:text-white transition-colors"
            >
              &larr; Back to Home
            </Link>
            <span className="text-slate-700">&bull;</span>
            <Link
              href="/terms"
              className="text-pink-400 hover:text-pink-300 font-semibold transition-colors inline-flex items-center gap-1"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Read Terms of Service &rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* 1. Information We Collect */}
        <section className="p-6 sm:p-7 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <Database className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white">1. Information We Collect</h2>
          </div>

          <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
            <p>
              We collect only the information needed to operate your Teramee account, render your customized profile,
              and power community features:
            </p>
            <ul className="space-y-2.5 list-disc pl-5 text-slate-300">
              <li>
                <strong className="text-white">Account Information:</strong> Your chosen handle (username), display
                name, email address (kept private and used for account verification and recovery), and a salted/hashed
                version of your password.
              </li>
              <li>
                <strong className="text-white">Profile &amp; Customization Data:</strong> Everything you add in the
                Theme Studio, including your headline, tagline, mood, bio, interests, avatar and banner URLs, photo
                gallery links, soundtrack metadata, Top 8 connections, theme design tokens, layout blocks, widgets, and
                custom CSS.
              </li>
              <li>
                <strong className="text-white">Community Interactions:</strong> Public guestbook wall comments, friend
                and favorite lists, direct messages sent between members, activity feed events, and signed-in profile
                visit logs (&ldquo;Recent Visitors&rdquo;).
              </li>
              <li>
                <strong className="text-white">Technical &amp; Usage Logs:</strong> Standard web request metadata (such
                as IP address, browser type, and requested URLs) processed by our hosting infrastructure and analytics
                tools to keep the service reliable and secure.
              </li>
            </ul>
          </div>
        </section>

        {/* 2. How We Use Your Information */}
        <section className="p-6 sm:p-7 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
              <Lock className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white">2. How We Use Information</h2>
          </div>

          <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
            <p>We use the information we collect to:</p>
            <ul className="space-y-2 list-disc pl-5">
              <li>Create, authenticate, and protect your Teramee account and Theme Studio.</li>
              <li>Host, sanitize, and display your public profile, custom CSS, guestbook, and Top 8 connections.</li>
              <li>Deliver direct messages, recent visitor lists, and community activity updates.</li>
              <li>
                Prevent abuse, spam, clickjacking, and cross-site scripting (XSS) through automated HTML and CSS
                sanitization.
              </li>
              <li>Measure aggregate site traffic and improve platform performance and reliability.</li>
            </ul>
            <p className="text-slate-400 text-xs pt-1">
              We do <strong className="text-slate-200">not</strong> sell your personal information, and we do{' '}
              <strong className="text-slate-200">not</strong> use algorithmic ad-targeting profiles.
            </p>
          </div>
        </section>

        {/* 3. Public vs. Private Information */}
        <section className="p-6 sm:p-7 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400">
              <Eye className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white">3. Public vs. Private Data</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
              <h3 className="font-bold text-cyan-400 uppercase tracking-wider text-xs font-mono">
                Public by Design
              </h3>
              <p className="text-slate-300 leading-relaxed">
                Your handle, display name, profile page, custom CSS, bio, photos, Top 8, guestbook comments, and
                community activity updates are publicly visible on the web and may be indexed by search engines.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
              <h3 className="font-bold text-emerald-400 uppercase tracking-wider text-xs font-mono">
                Kept Private
              </h3>
              <p className="text-slate-300 leading-relaxed">
                Your email address, hashed password, and direct messages are not displayed on your public profile.
                Direct messages are visible to the sender and recipient, and may be reviewed by administrators only when
                necessary for abuse investigation or legal compliance.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Cookies, Local Storage & Analytics */}
        <section className="p-6 sm:p-7 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400">
              <Cookie className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white">4. Cookies, Local Storage &amp; Analytics</h2>
          </div>

          <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
            <ul className="space-y-2.5 list-disc pl-5">
              <li>
                <strong className="text-white">Authentication Cookie:</strong> When you log in or register, Teramee sets
                an <code className="text-cyan-300 font-mono text-xs">HttpOnly</code> session cookie (
                <code className="text-cyan-300 font-mono text-xs">teramee_session</code>) lasting up to 7 days so you
                stay signed in across page loads.
              </li>
              <li>
                <strong className="text-white">Browser Local Storage:</strong> We may store lightweight session state in{' '}
                <code className="text-cyan-300 font-mono text-xs">localStorage</code> to keep the Theme Studio and
                navigation bar in sync. Logging out clears your session.
              </li>
              <li>
                <strong className="text-white">Google Analytics:</strong> Teramee uses Google Analytics to understand
                aggregate visitor counts, page views, and feature usage. You can opt out using browser privacy controls,
                content blockers, or Google&apos;s Analytics Opt-Out Browser Add-on.
              </li>
            </ul>
          </div>
        </section>

        {/* 5. Third-Party Services & External Media */}
        <section className="p-6 sm:p-7 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
              <Globe className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white">5. Infrastructure &amp; Third-Party Services</h2>
          </div>

          <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
            <p>
              Teramee runs on <strong className="text-white">Cloudflare Workers</strong> and stores application data in{' '}
              <strong className="text-white">Cloudflare D1</strong>. Optional features also interact with third-party
              providers when you choose to use them:
            </p>
            <ul className="space-y-2 list-disc pl-5">
              <li>
                <strong className="text-white">Studio AI Assistant &amp; Widgets:</strong> Prompts you submit to the
                Studio AI Assistant are processed by Cloudflare Workers AI to generate theme or widget suggestions.
                Weather and music lookup widgets query external public APIs for the city or track you enter.
              </li>
              <li>
                <strong className="text-white">Embedded Media &amp; Fonts:</strong> Profiles may load external images,
                audio links, or web fonts from whitelisted font CDNs (such as Google Fonts, Bunny Fonts, Typekit, or
                CDNFonts). Those third-party hosts may receive standard HTTP request information (such as your IP
                address and browser user agent) when your browser fetches those assets.
              </li>
            </ul>
          </div>
        </section>

        {/* 6. Your Choices, Retention & Children's Privacy */}
        <section className="p-6 sm:p-7 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <UserCheck className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white">6. Your Rights, Retention &amp; Eligibility</h2>
          </div>

          <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
            <p>
              <strong className="text-white">Control &amp; Deletion:</strong> You can edit your profile content, remove
              guestbook entries on your wall, or delete messages from your inbox at any time. To request permanent
              deletion of your account or a copy of your account data, contact us using the details below.
            </p>
            <p>
              <strong className="text-white">Data Retention:</strong> We retain your account and profile data for as
              long as your account remains active, or as needed to comply with legal obligations and enforce our{' '}
              <Link href="/terms" className="text-pink-400 hover:text-pink-300 underline">
                Terms of Service
              </Link>
              .
            </p>
            <p>
              <strong className="text-white">Children&apos;s Privacy:</strong> Teramee is not directed to children under
              13 years of age (or the minimum digital consent age in your jurisdiction), and we do not knowingly collect
              personal information from children under 13. If you believe a child has created an account, please contact
              us so we can promptly remove it.
            </p>
          </div>
        </section>

        {/* 7. Changes & Contact */}
        <section className="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-indigo-950/50 via-slate-900 to-pink-950/30 border border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
              <Mail className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white">7. Policy Updates &amp; Contact</h2>
          </div>

          <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
            <p>
              We may update this Privacy Policy as Teramee evolves. When we make material changes, we will update the
              &ldquo;Last Updated&rdquo; date at the top of this page.
            </p>
            <p>
              Questions, privacy requests, or account deletion inquiries? Reach out at{' '}
              <a
                href="mailto:privacy@teramee.com"
                className="text-cyan-400 hover:text-cyan-300 font-semibold underline"
              >
                privacy@teramee.com
              </a>{' '}
              or send a message to{' '}
              <Link href="/user/kevin" prefetch={false} className="text-pink-400 hover:text-pink-300 font-mono underline">
                @kevin
              </Link>{' '}
              on Teramee.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-800 bg-slate-950 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Teramee &bull; The Expressive Web</p>
          <div className="flex items-center gap-5">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <Link href="/privacy" className="text-white font-semibold">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
