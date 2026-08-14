'use client';

import { Exercise } from '@/lib/supabase';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { getExerciseImage } from '@/lib/exerciseImages';

interface ExerciseCardProps {
  exercise: Exercise;
  onClick: () => void;
}

const difficultyBgColors = {
  beginner: 'bg-green-600',
  intermediate: 'bg-yellow-600',
  advanced: 'bg-red-600',
};

export function ExerciseCard({ exercise, onClick }: ExerciseCardProps) {
  const [imageUrl, setImageUrl] = useState<string>('');

  useEffect(() => {
    const mappedImage = getExerciseImage(exercise.name, exercise.muscle_group);
    setImageUrl(mappedImage);
  }, [exercise.name, exercise.muscle_group]);

  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer hover:translate-y-[-4px] duration-200 border border-gray-200 dark:border-gray-800"
    >
      {/* Exercise Image - SVG with muscle group color */}
      <div className="relative w-full h-48 bg-gray-200 dark:bg-gray-800 overflow-hidden flex items-center justify-center">
        {imageUrl && (
          <img
            src={imageUrl}
            alt={exercise.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        )}
        {/* Difficulty Badge */}
        <div className="absolute top-3 right-3">
          <span
            className={`px-3 py-1 rounded-full text-sm font-500 text-white ${
              difficultyBgColors[exercise.difficulty]
            }`}
          >
            {exercise.difficulty.charAt(0).toUpperCase() +
              exercise.difficulty.slice(1)}
          </span>
        </div>
      </div>

      {/* Exercise Info */}
      <div className="p-4">
        <h3 className="text-lg font-600 text-gray-900 dark:text-white mb-2 line-clamp-2">
          {exercise.name}
        </h3>

        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
          {exercise.equipment}
        </p>

        {/* Sets, Reps, Rest Grid */}
        <div className="grid grid-cols-3 gap-2 text-center mb-4">
          <div className="bg-gray-50 dark:bg-gray-800 p-2 rounded">
            <div className="text-xs text-gray-600 dark:text-gray-400 font-500">
              Sets
            </div>
            <div className="text-sm font-600 text-gray-900 dark:text-white">
              {exercise.sets}
            </div>
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 p-2 rounded">
            <div className="text-xs text-gray-600 dark:text-gray-400 font-500">
              Reps
            </div>
            <div className="text-sm font-600 text-gray-900 dark:text-white">
              {exercise.reps}
            </div>
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 p-2 rounded">
            <div className="text-xs text-gray-600 dark:text-gray-400 font-500">
              Rest
            </div>
            <div className="text-sm font-600 text-gray-900 dark:text-white">
              {exercise.rest_time}s
            </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Click for details →
          </p>
          <Link
            href="/workouts"
            className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-500"
            onClick={(e) => e.stopPropagation()}
          >
            View workout →
          </Link>
        </div>
      </div>
    </div>
  );
}