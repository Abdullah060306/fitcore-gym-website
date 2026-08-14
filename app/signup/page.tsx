'use client';

import Link from 'next/link';

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        <h1 className="text-4xl font-900 text-white mb-4">Coming Soon</h1>
        <p className="text-gray-300 mb-8">
          Authentication will be available soon. For now, explore the exercise library and build workouts!
        </p>
        <Link
          href="/exercises"
          className="inline-block px-6 py-3 bg-blue-600 text-white font-600 rounded-lg hover:bg-blue-700 transition"
        >
          Browse Exercises
        </Link>
      </div>
    </div>
  );
}