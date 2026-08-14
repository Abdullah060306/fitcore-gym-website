'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function HomePage() {
  const [email, setEmail] = useState('');

  return (
    <div className="bg-gradient-to-b from-gray-900 via-gray-950 to-black text-white">
      
      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* LEFT SIDE - TEXT */}
          <div>
            <h1 className="text-5xl md:text-6xl font-900 leading-tight mb-6">
              Transform Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">Fitness</span> Journey
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Access 72 research-backed exercises, create personalized workout plans, and track your progress with FitCore. Everything you need for strength training success.
            </p>
            
            {/* CTA BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/exercises"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-600 rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition text-center"
              >
                Explore Exercises
              </Link>
              <Link
                href="/workout-generator"
                className="px-8 py-4 border-2 border-blue-600 text-blue-400 font-600 rounded-lg hover:bg-blue-600 hover:text-white transition text-center"
              >
                Generate Plan
              </Link>
            </div>

            {/* STATS */}
            <div className="flex gap-8 mt-12 pt-8 border-t border-gray-800">
              <div>
                <div className="text-3xl font-900 text-blue-400">72</div>
                <div className="text-gray-400">Exercises</div>
              </div>
              <div>
                <div className="text-3xl font-900 text-blue-400">6</div>
                <div className="text-gray-400">Muscle Groups</div>
              </div>
              <div>
                <div className="text-3xl font-900 text-blue-400">3</div>
                <div className="text-gray-400">Difficulty Levels</div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - IMAGE */}
          <div className="relative hidden md:block">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur-3xl opacity-20"></div>
            <div className="relative bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 aspect-square flex items-center justify-center">
              <div className="text-9xl">💪</div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-900 mb-4">Why Choose FitCore?</h2>
          <p className="text-xl text-gray-400">Everything you need to succeed in your fitness journey</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Feature 1 */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 hover:border-blue-600 transition">
            <div className="text-5xl mb-4">📚</div>
            <h3 className="text-2xl font-700 mb-3">72+ Exercises</h3>
            <p className="text-gray-400">
              Comprehensive exercise library with detailed instructions, pro tips, and proper form guidance for all levels.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 hover:border-blue-600 transition">
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-2xl font-700 mb-3">Smart Workouts</h3>
            <p className="text-gray-400">
              Create personalized workout plans based on your goals, equipment, and available time. AI-powered recommendations.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 hover:border-blue-600 transition">
            <div className="text-5xl mb-4">📊</div>
            <h3 className="text-2xl font-700 mb-3">Progress Tracking</h3>
            <p className="text-gray-400">
              Log every workout, track personal records, and visualize your progress with detailed analytics and charts.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 hover:border-blue-600 transition">
            <div className="text-5xl mb-4">🏋️</div>
            <h3 className="text-2xl font-700 mb-3">Muscle Groups</h3>
            <p className="text-gray-400">
              Target specific muscles: Chest, Shoulders, Biceps, Triceps, Back, and Legs with specialized exercises.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 hover:border-blue-600 transition">
            <div className="text-5xl mb-4">🎓</div>
            <h3 className="text-2xl font-700 mb-3">Learning Resources</h3>
            <p className="text-gray-400">
              Learn proper exercise form, safety tips, and advanced techniques from fitness experts and research.
            </p>
          </div>

          {/* Feature 6 */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 hover:border-blue-600 transition">
            <div className="text-5xl mb-4">🔒</div>
            <h3 className="text-2xl font-700 mb-3">Secure & Private</h3>
            <p className="text-gray-400">
              Your fitness data is encrypted and secure. Complete privacy with no ads or third-party tracking.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-900 mb-4">How It Works</h2>
          <p className="text-xl text-gray-400">Get started in 3 simple steps</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Step 1 */}
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-900">
              1
            </div>
            <h3 className="text-2xl font-700 mb-3">Browse Exercises</h3>
            <p className="text-gray-400">
              Explore our library of 72 exercises organized by muscle group and difficulty level.
            </p>
          </div>

          {/* Step 2 */}
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-900">
              2
            </div>
            <h3 className="text-2xl font-700 mb-3">Create Workouts</h3>
            <p className="text-gray-400">
              Build your perfect workout by selecting exercises that match your goals and fitness level.
            </p>
          </div>

          {/* Step 3 */}
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-900">
              3
            </div>
            <h3 className="text-2xl font-700 mb-3">Track Progress</h3>
            <p className="text-gray-400">
              Log your workouts, track your progress, and watch yourself improve over time with detailed analytics.
            </p>
          </div>
        </div>
      </section>

      {/* PRICING PREVIEW SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-900 mb-4">Simple Pricing</h2>
          <p className="text-xl text-gray-400">Choose the plan that works for you</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Free Plan */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
            <h3 className="text-2xl font-700 mb-2">Day Pass</h3>
            <div className="text-4xl font-900 mb-2">
              $15<span className="text-lg text-gray-400">/day</span>
            </div>
            <p className="text-gray-400 mb-8">Perfect for trying FitCore</p>
            <ul className="space-y-3 mb-8">
              <li className="flex gap-3">
                <span className="text-green-400">✓</span>
                <span>Access all 72 exercises</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400">✓</span>
                <span>Create workouts</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400">✓</span>
                <span>24 hours access</span>
              </li>
            </ul>
            <button className="w-full py-3 border-2 border-blue-600 text-blue-400 font-600 rounded-lg hover:bg-blue-600 hover:text-white transition">
              Get Started
            </button>
          </div>

          {/* Monthly Plan */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-8 border-2 border-blue-500 transform scale-105">
            <div className="bg-blue-500 text-white text-sm font-600 px-3 py-1 rounded-full w-fit mb-4">
              MOST POPULAR
            </div>
            <h3 className="text-2xl font-700 mb-2">Monthly</h3>
            <div className="text-4xl font-900 mb-2">
              $49<span className="text-lg opacity-80">/month</span>
            </div>
            <p className="opacity-90 mb-8">Best for serious training</p>
            <ul className="space-y-3 mb-8">
              <li className="flex gap-3">
                <span>✓</span>
                <span>Everything in Day Pass</span>
              </li>
              <li className="flex gap-3">
                <span>✓</span>
                <span>Unlimited workouts</span>
              </li>
              <li className="flex gap-3">
                <span>✓</span>
                <span>Progress tracking</span>
              </li>
              <li className="flex gap-3">
                <span>✓</span>
                <span>Priority support</span>
              </li>
            </ul>
            <button className="w-full py-3 bg-white text-blue-600 font-600 rounded-lg hover:bg-gray-100 transition">
              Start Free Trial
            </button>
          </div>

          {/* Annual Plan */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
            <h3 className="text-2xl font-700 mb-2">Annual</h3>
            <div className="text-4xl font-900 mb-2">
              $399<span className="text-lg text-gray-400">/year</span>
            </div>
            <p className="text-gray-400 mb-8">
              Save $189 vs monthly
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex gap-3">
                <span className="text-green-400">✓</span>
                <span>Everything in Monthly</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400">✓</span>
                <span>Lifetime access</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400">✓</span>
                <span>Exclusive community</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400">✓</span>
                <span>Free updates</span>
              </li>
            </ul>
            <button className="w-full py-3 border-2 border-blue-600 text-blue-400 font-600 rounded-lg hover:bg-blue-600 hover:text-white transition">
              Get Started
            </button>
          </div>
        </div>
      </section>

      {/* CTA SECTION - UPDATED */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-12 md:p-20 text-center">
          <h2 className="text-4xl md:text-5xl font-900 mb-6">Ready to Transform?</h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of fitness enthusiasts building stronger bodies and healthier lifestyles with FitCore.
          </p>
          <Link
            href="/workout-generator"
            className="inline-block px-8 py-4 bg-white text-blue-600 font-600 rounded-lg hover:bg-gray-100 transition"
          >
            Generate Your Plan Today
          </Link>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-900 mb-4">What Users Say</h2>
          <p className="text-xl text-gray-400">Join our growing community</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Testimonial 1 */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400">⭐</span>
              ))}
            </div>
            <p className="text-gray-300 mb-4">
              "FitCore transformed my training routine. The exercise library is comprehensive and the progress tracking keeps me motivated!"
            </p>
            <div className="font-600">- Sarah M.</div>
            <div className="text-gray-400 text-sm">Fitness Enthusiast</div>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400">⭐</span>
              ))}
            </div>
            <p className="text-gray-300 mb-4">
              "As a beginner, I was intimidated by the gym. FitCore's detailed instructions and proper form guidance gave me confidence."
            </p>
            <div className="font-600">- James R.</div>
            <div className="text-gray-400 text-sm">Gym Beginner</div>
          </div>

          {/* Testimonial 3 */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400">⭐</span>
              ))}
            </div>
            <p className="text-gray-300 mb-4">
              "I've tried many fitness apps, but FitCore stands out with its clean interface and powerful tracking features. Highly recommend!"
            </p>
            <div className="font-600">- Alex K.</div>
            <div className="text-gray-400 text-sm">Personal Trainer</div>
          </div>
        </div>
      </section>

      {/* FOOTER SPACE */}
      <div className="h-20"></div>
    </div>
  );
}