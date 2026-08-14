'use client';

import { Exercise } from '@/lib/supabase';
import { useEffect, useState } from 'react';
import { useWorkoutStore } from '@/lib/workoutStore';
import { getExerciseImage } from '@/lib/exerciseImages';

interface ExerciseModalProps {
  exercise: Exercise | null;
  onClose: () => void;
}

const difficultyBgColors = {
  beginner: 'bg-green-600',
  intermediate: 'bg-yellow-600',
  advanced: 'bg-red-600',
};

export function ExerciseModal({ exercise, onClose }: ExerciseModalProps) {
  const [imageUrl, setImageUrl] = useState<string>('');
  const [added, setAdded] = useState(false);
  const addExercise = useWorkoutStore((state) => state.addExercise);

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  // Set image when exercise changes
  useEffect(() => {
    if (exercise) {
      setAdded(false);
      const mappedImage = getExerciseImage(exercise.name, exercise.muscle_group);
      setImageUrl(mappedImage);
    }
  }, [exercise]);

  if (!exercise) return null;

  const handleAddToWorkout = () => {
    addExercise(exercise);
    setAdded(true);
    setTimeout(() => {
      onClose();
    }, 500);
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-900 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Exercise Image Header */}
        <div className="relative w-full h-80 bg-gray-200 dark:bg-gray-800 overflow-hidden flex items-center justify-center">
          {imageUrl && (
            <img
              src={imageUrl}
              alt={exercise.name}
              className="w-full h-full object-cover"
            />
          )}
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white dark:bg-gray-800 rounded-full p-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
          >
            ✕
          </button>
          {/* Exercise Name Overlay */}
          <div className="absolute bottom-4 left-4">
            <h1 className="text-4xl font-700 text-white drop-shadow-lg">
              {exercise.name}
            </h1>
          </div>
        </div>

        {/* Exercise Details */}
        <div className="p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-4 gap-4 mb-8">
            <div className="bg-blue-50 dark:bg-gray-800 p-4 rounded-lg border border-blue-200 dark:border-blue-700">
              <div className="text-xs text-blue-600 dark:text-blue-400 font-600 uppercase tracking-wide">
                Muscle Group
              </div>
              <div className="text-lg font-700 text-gray-900 dark:text-white capitalize mt-1">
                {exercise.muscle_group}
              </div>
            </div>
            <div className="bg-purple-50 dark:bg-gray-800 p-4 rounded-lg border border-purple-200 dark:border-purple-700">
              <div className="text-xs text-purple-600 dark:text-purple-400 font-600 uppercase tracking-wide">
                Sets
              </div>
              <div className="text-lg font-700 text-gray-900 dark:text-white mt-1">
                {exercise.sets}
              </div>
            </div>
            <div className="bg-indigo-50 dark:bg-gray-800 p-4 rounded-lg border border-indigo-200 dark:border-indigo-700">
              <div className="text-xs text-indigo-600 dark:text-indigo-400 font-600 uppercase tracking-wide">
                Reps
              </div>
              <div className="text-lg font-700 text-gray-900 dark:text-white mt-1">
                {exercise.reps}
              </div>
            </div>
            <div className="bg-cyan-50 dark:bg-gray-800 p-4 rounded-lg border border-cyan-200 dark:border-cyan-700">
              <div className="text-xs text-cyan-600 dark:text-cyan-400 font-600 uppercase tracking-wide">
                Rest Time
              </div>
              <div className="text-lg font-700 text-gray-900 dark:text-white mt-1">
                {exercise.rest_time}s
              </div>
            </div>
          </div>

          {/* Badges Section */}
          <div className="mb-8 pb-8 border-b border-gray-200 dark:border-gray-800">
            <div className="flex items-center gap-3 flex-wrap">
              <span
                className={`px-4 py-2 rounded-full text-sm font-600 text-white ${
                  difficultyBgColors[exercise.difficulty]
                }`}
              >
                {exercise.difficulty.charAt(0).toUpperCase() +
                  exercise.difficulty.slice(1)}
              </span>
              <span className="px-4 py-2 bg-gray-200 dark:bg-gray-800 rounded-full text-sm font-600 text-gray-900 dark:text-white">
                {exercise.equipment}
              </span>
            </div>
          </div>

          {/* How to Perform Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-700 mb-4 text-gray-900 dark:text-white">
              How to Perform
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base">
              {exercise.instructions}
            </p>
          </div>

          {/* Pro Tips Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-700 mb-4 text-gray-900 dark:text-white">
              Pro Tips ({exercise.pro_tips.length})
            </h2>
            <ul className="space-y-3">
              {exercise.pro_tips.map((tip, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="text-green-600 dark:text-green-400 font-bold text-xl mt-[-2px]">
                    ✓
                  </span>
                  <span className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {tip}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-8 border-t border-gray-200 dark:border-gray-800">
            <button
              onClick={handleAddToWorkout}
              className={`flex-1 px-6 py-4 rounded-lg font-600 text-white transition duration-200 ${
                added
                  ? 'bg-green-600 hover:bg-green-700'
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {added ? '✓ Added to Workout!' : 'Add to Workout'}
            </button>
            <button
              onClick={onClose}
              className="flex-1 px-6 py-4 border-2 border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg font-600 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}