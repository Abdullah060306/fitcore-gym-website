'use client';

import { useWorkoutStore } from '@/lib/workoutStore';
import Link from 'next/link';
import Image from 'next/image';

const difficultyBgColors = {
  beginner: 'bg-green-600',
  intermediate: 'bg-yellow-600',
  advanced: 'bg-red-600',
};

export default function WorkoutPage() {
  const { workoutExercises, removeExercise, clearWorkout } = useWorkoutStore();

  const totalSets = workoutExercises.reduce((sum, ex) => sum + ex.sets, 0);
  const totalExercises = workoutExercises.length;

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Header */}
      <div className="bg-black dark:bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-500 mb-4">
                Your Workout
              </h1>
              <p className="text-gray-400 text-lg">
                {totalExercises === 0
                  ? 'No exercises yet. Add some from the exercise library!'
                  : `${totalExercises} exercises • ${totalSets} total sets`}
              </p>
            </div>
            <Link
              href="/exercises"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-500 transition"
            >
              Add More →
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {workoutExercises.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-600 dark:text-gray-400 text-xl mb-6">
              Your workout is empty
            </p>
            <Link
              href="/exercises"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-500 transition inline-block"
            >
              Browse Exercises
            </Link>
          </div>
        ) : (
          <div>
            {/* Workout Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-blue-50 dark:bg-gray-800 p-6 rounded-lg">
                <div className="text-gray-600 dark:text-gray-400 text-sm">
                  Exercises
                </div>
                <div className="text-4xl font-500 text-gray-900 dark:text-white">
                  {totalExercises}
                </div>
              </div>
              <div className="bg-purple-50 dark:bg-gray-800 p-6 rounded-lg">
                <div className="text-gray-600 dark:text-gray-400 text-sm">
                  Total Sets
                </div>
                <div className="text-4xl font-500 text-gray-900 dark:text-white">
                  {totalSets}
                </div>
              </div>
              <div className="bg-green-50 dark:bg-gray-800 p-6 rounded-lg">
                <div className="text-gray-600 dark:text-gray-400 text-sm">
                  Muscle Groups
                </div>
                <div className="text-4xl font-500 text-gray-900 dark:text-white">
                  {new Set(workoutExercises.map((ex) => ex.muscle_group)).size}
                </div>
              </div>
            </div>

            {/* Exercises List */}
            <div className="space-y-4">
              {workoutExercises.map((exercise, index) => (
                <div
                  key={`${exercise.id}-${index}`}
                  className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6 hover:shadow-lg transition"
                >
                  <div className="flex gap-6">
                    {/* Exercise Image */}
                    <div className="relative w-32 h-32 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={
                          exercise.image_url ||
                          'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300&h=300&fit=crop'
                        }
                        alt={exercise.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Exercise Details */}
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="text-2xl font-500 text-gray-900 dark:text-white">
                            {exercise.name}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-400 mt-1">
                            {exercise.equipment}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-500 text-white ${
                            difficultyBgColors[exercise.difficulty]
                          }`}
                        >
                          {exercise.difficulty.charAt(0).toUpperCase() +
                            exercise.difficulty.slice(1)}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            Sets
                          </div>
                          <div className="text-lg font-500 text-gray-900 dark:text-white">
                            {exercise.sets}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            Reps
                          </div>
                          <div className="text-lg font-500 text-gray-900 dark:text-white">
                            {exercise.reps}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            Rest
                          </div>
                          <div className="text-lg font-500 text-gray-900 dark:text-white">
                            {exercise.rest_time}s
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => removeExercise(exercise.id)}
                        className="px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition font-500"
                      >
                        Remove from Workout
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
              <button
                onClick={() => clearWorkout()}
                className="flex-1 px-6 py-4 border-2 border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg font-500 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
              >
                Clear Workout
              </button>
              <button className="flex-1 px-6 py-4 bg-green-600 hover:bg-green-700 text-white rounded-lg font-500 transition">
                Save & Start Workout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}