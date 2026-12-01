import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { DEFAULT_SHARE_IMAGE, SITE_NAME } from '@/lib/seo';
import { PlatformNavbar } from '@/components/PlatformNavbar';
import {
  FileText,
  UserCheck,
  Code2,
  ShieldAlert,
  Copyright,
  Globe,
  Scale,
  Mail,
  ShieldCheck
} from 'lucide-react';

const title = 'Terms of Service | Teramee';
const description =
  'The rules, community guidelines, custom CSS security boundaries, and terms governing your use of Teramee.';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/terms'
  },
  openGraph: {
    title,
    description,
    url: '/terms',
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

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-pink-500 selection:text-white">
      <PlatformNavbar />

      {/* Header */}
      <section className="relative overflow-hidden pt-14 pb-10 border-b border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-pink-900/20 via-slate-950 to-slate-950 -z-10" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400 text-xs font-semibold">
            <FileText className="w-4 h-4" />
            <span>Last Updated: {LAST_UPDATED}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Terms of{' '}
            <span className="bg-gradient-to-r from-pink-400 via-purple-300 to-cyan-400 bg-clip-text text-transparent">
              Service
            </span>
          </h1>

          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Welcome to Teramee. By creating a handle, customizing a profile, or browsing the platform, you agree to
            these Terms of Service and our{' '}
            <Link href="/privacy" className="text-cyan-400 hover:text-cyan-300 underline">
              Privacy Policy
            </Link>
            .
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
              href="/privacy"
              className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors inline-flex items-center gap-1"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Read Privacy Policy &rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* 1. Eligibility & Accounts */}
        <section className="p-6 sm:p-7 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <UserCheck className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white">1. Eligibility, Accounts &amp; Handles</h2>
          </div>

          <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
            <ul className="space-y-2.5 list-disc pl-5">
              <li>
                <strong className="text-white">Age Requirement:</strong> You must be at least 13 years old (or the
                minimum legal age required in your country) to create a Teramee account.
              </li>
              <li>
                <strong className="text-white">Account Security:</strong> You are responsible for keeping your password
                confidential and for all activity performed under your handle.
              </li>
              <li>
                <strong className="text-white">Handles &amp; Impersonation:</strong> Handles are claimed on a
                first-come, first-served basis. Do not register handles to squat, sell, or impersonate another person,
                brand, or Teramee staff. We reserve the right to reclaim or rename handles that violate these rules.
              </li>
            </ul>
          </div>
        </section>

        {/* 2. Your Content & Ownership */}
        <section className="p-6 sm:p-7 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
              <Copyright className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white">2. User Content &amp; License</h2>
          </div>

          <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
            <p>
              You retain ownership of the original text, custom CSS, bios, guestbook comments, and creative content you
              post on Teramee.
            </p>
            <p>
              By publishing content on Teramee, you grant us a non-exclusive, worldwide, royalty-free license to host,
              store, sanitize, format, and display that content solely to operate, promote, and provide the platform
              (including generating link preview cards for public profiles). You represent that you have the rights to
              any images, audio, or other media you embed or link to from your profile.
            </p>
          </div>
        </section>

        {/* 3. Custom CSS, HTML & Security Boundaries */}
        <section className="p-6 sm:p-7 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400">
              <Code2 className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white">3. Custom CSS, HTML &amp; Sandbox Integrity</h2>
          </div>

          <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
            <p>
              Teramee celebrates raw CSS customization inside a strict security sandbox. To keep the community safe, you
              agree <strong className="text-white">not</strong> to:
            </p>
            <ul className="space-y-2 list-disc pl-5">
              <li>
                Attempt to bypass, probe, or defeat our CSS AST sanitizer, HTML sanitizer, iframe sandbox, or Shadow DOM
                isolation boundaries.
              </li>
              <li>
                Inject scripts, clickjacking overlays, counterfeit login forms, or styles designed to obscure or mimic
                Teramee&apos;s platform navigation bar or security controls.
              </li>
              <li>
                Use custom CSS, external resources, or widgets to track visitors covertly, exfiltrate credentials, or
                overload our APIs, database, or Studio AI Assistant.
              </li>
            </ul>
          </div>
        </section>

        {/* 4. Acceptable Use & Community Conduct */}
        <section className="p-6 sm:p-7 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white">4. Community Guidelines &amp; Prohibited Conduct</h2>
          </div>

          <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
            <p>Be a good neighbor in the expressive web. You may not use Teramee to post or distribute:</p>
            <ul className="space-y-2 list-disc pl-5">
              <li>Harassment, hate speech, threats of violence, or doxxing (publishing others&apos; private information).</li>
              <li>Illegal content, sexually explicit exploitation material, or content that harms minors.</li>
              <li>Spam, automated bot flooding, phishing links, malware, or deceptive scams.</li>
              <li>Content that infringes copyrights, trademarks, or other intellectual property rights.</li>
            </ul>
          </div>
        </section>

        {/* 5. Third-Party Media & Links */}
        <section className="p-6 sm:p-7 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
              <Globe className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white">5. Third-Party Links, Media &amp; AI Features</h2>
          </div>

          <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
            <p>
              Member profiles may include links, images, fonts, or audio hosted on third-party services. Teramee does
              not control or endorse third-party websites or media, and you access them at your own risk.
            </p>
            <p>
              Optional AI-assisted styling and widget features are provided for creative convenience; please review any
              generated CSS or layout changes before publishing them to your profile.
            </p>
          </div>
        </section>

        {/* 6. Moderation, Disclaimers & Liability */}
        <section className="p-6 sm:p-7 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400">
              <Scale className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white">6. Moderation, Disclaimers &amp; Liability</h2>
          </div>

          <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
            <p>
              <strong className="text-white">Moderation &amp; Termination:</strong> We may remove content, edit or
              remove guestbook or feed entries, or suspend or terminate accounts that violate these Terms or threaten
              platform security or community safety. You may stop using Teramee or request account deletion at any time.
            </p>
            <p>
              <strong className="text-white">Service Provided &ldquo;As Is&rdquo;:</strong> Teramee is provided free of
              charge on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind,
              whether express or implied, including uninterrupted uptime or permanent data retention. We recommend
              keeping local backups of custom CSS or writing you care deeply about.
            </p>
            <p>
              <strong className="text-white">Limitation of Liability:</strong> To the maximum extent permitted by law,
              Teramee and its operators will not be liable for any indirect, incidental, special, consequential, or
              punitive damages, or any loss of data or profits arising from your use of the platform.
            </p>
          </div>
        </section>

        {/* 7. Changes & Contact */}
        <section className="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-pink-950/30 via-slate-900 to-indigo-950/50 border border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
              <Mail className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white">7. Updates to Terms &amp; Contact</h2>
          </div>

          <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
            <p>
              We may revise these Terms from time to time. Continued use of Teramee after updated Terms are posted
              constitutes acceptance of the changes.
            </p>
            <p>
              For legal notices, copyright/DMCA takedown requests, or questions about these Terms, contact{' '}
              <a
                href="mailto:terms@teramee.com"
                className="text-cyan-400 hover:text-cyan-300 font-semibold underline"
              >
                terms@teramee.com
              </a>{' '}
              or reach out to{' '}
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
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-white font-semibold">
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
