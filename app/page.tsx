"use client";

import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-blue-700">
      <nav className="flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-white">SaaS App</h1>
      </nav>

      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-6 text-center">
        <h2 className="text-5xl font-bold text-white mb-4">
          Welcome to SaaS App
        </h2>
        <p className="text-xl text-indigo-100 mb-8 max-w-2xl">
          A modern, fully-featured SaaS application built with Next.js,
          TypeScript, and Supabase. Start managing your projects today.
        </p>

        <div className="flex gap-4">
          <Link
            href="/signup"
            className="rounded-lg bg-white px-8 py-3 font-semibold text-indigo-600 hover:bg-gray-100 transition-colors"
          >
            Get Started
          </Link>
          <Link
            href="/login"
            className="rounded-lg border-2 border-white px-8 py-3 font-semibold text-white hover:bg-white/10 transition-colors"
          >
            Sign In
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3 max-w-4xl">
          <div className="rounded-lg bg-white/10 backdrop-blur-md p-6 text-white">
            <h3 className="text-lg font-semibold mb-2">✨ Modern Stack</h3>
            <p className="text-indigo-100">
              Built with Next.js 16, React 19, and TypeScript for a solid foundation.
            </p>
          </div>

          <div className="rounded-lg bg-white/10 backdrop-blur-md p-6 text-white">
            <h3 className="text-lg font-semibold mb-2">🔒 Secure</h3>
            <p className="text-indigo-100">
              Authentication and Row Level Security powered by Supabase.
            </p>
          </div>

          <div className="rounded-lg bg-white/10 backdrop-blur-md p-6 text-white">
            <h3 className="text-lg font-semibold mb-2">🚀 Production Ready</h3>
            <p className="text-indigo-100">
              Deploy instantly to Vercel with zero configuration.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
