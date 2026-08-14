'use client';

import Link from 'next/link';
import { useState } from 'react';

export function GlobalHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center group-hover:shadow-lg transition">
              <span className="text-white font-bold text-lg">💪</span>
            </div>
            <span className="font-700 text-xl text-gray-900 dark:text-white hidden sm:inline">
              FitCore
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-500 transition"
            >
              Home
            </Link>
            <Link
              href="/exercises"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-500 transition"
            >
              Exercises
            </Link>
            <Link
              href="/workouts"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-500 transition"
            >
              My Workouts
            </Link>
            <Link
              href="/progress"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-500 transition"
            >
              Progress
            </Link>
            <Link
              href="/pricing"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-500 transition"
            >
              Pricing
            </Link>
          </nav>

          {/* RIGHT SIDE - BUTTONS */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/login"
              className="px-4 py-2 text-gray-900 dark:text-white font-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="px-4 py-2 bg-blue-600 text-white font-500 rounded-lg hover:bg-blue-700 transition"
            >
              Sign Up
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
          >
            <svg
              className="w-6 h-6 text-gray-900 dark:text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* MOBILE NAVIGATION MENU */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200 dark:border-gray-800">
            <nav className="flex flex-col gap-2 pt-4">
              <Link
                href="/"
                className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/exercises"
                className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
                onClick={() => setIsMenuOpen(false)}
              >
                Exercises
              </Link>
              <Link
                href="/workouts"
                className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
                onClick={() => setIsMenuOpen(false)}
              >
                My Workouts
              </Link>
              <Link
                href="/progress"
                className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
                onClick={() => setIsMenuOpen(false)}
              >
                Progress
              </Link>
              <Link
                href="/pricing"
                className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
                onClick={() => setIsMenuOpen(false)}
              >
                Pricing
              </Link>
              <div className="flex gap-2 pt-2">
                <Link
                  href="/login"
                  className="flex-1 px-4 py-2 text-gray-900 dark:text-white font-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition text-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white font-500 rounded-lg hover:bg-blue-700 transition text-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sign Up
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}