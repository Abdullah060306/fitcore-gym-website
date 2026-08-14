'use client';

import { useEffect, useState } from 'react';
import { supabase, Exercise } from '@/lib/supabase';
import { ExerciseCard } from '@/components/ExerciseCard';
import { ExerciseModal } from '@/components/ExerciseModal';

type MuscleGroup = 'chest' | 'shoulders' | 'biceps' | 'triceps' | 'back' | 'legs';
type Difficulty = 'beginner' | 'intermediate' | 'advanced';

const MUSCLE_GROUPS: MuscleGroup[] = ['chest', 'shoulders', 'biceps', 'triceps', 'back', 'legs'];
const DIFFICULTIES: Difficulty[] = ['beginner', 'intermediate', 'advanced'];

export default function ExercisesPage() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleGroup>('chest');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('beginner');
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchExercises() {
      try {
        console.log('Fetching exercises for:', selectedMuscle, selectedDifficulty);
        
        const { data, error: fetchError } = await supabase
          .from('exercises')
          .select('*')
          .eq('muscle_group', selectedMuscle)
          .eq('difficulty', selectedDifficulty)
          .order('name');

        if (fetchError) {
          console.error('Supabase error:', fetchError);
          setError(fetchError.message);
          setExercises([]);
          return;
        }

        console.log('Fetched exercises:', data?.length || 0);
        setExercises(data || []);
        setError(null);
      } catch (err) {
        console.error('Error fetching exercises:', err);
        setError(String(err));
        setExercises([]);
      } finally {
        setLoading(false);
      }
    }

    setLoading(true);
    fetchExercises();
  }, [selectedMuscle, selectedDifficulty]);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <div className="bg-black dark:bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-500 mb-4">Exercise Library</h1>
          <p className="text-gray-400 text-lg">
            Research-backed exercises organized by muscle group and difficulty
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8 overflow-x-auto pb-2">
          <div className="flex gap-3 min-w-max md:min-w-full">
            {MUSCLE_GROUPS.map((muscle) => (
              <button
                key={muscle}
                onClick={() => {
                  setSelectedMuscle(muscle);
                  setSelectedDifficulty('beginner');
                }}
                className={`px-6 py-3 rounded-lg font-500 whitespace-nowrap transition-all ${
                  selectedMuscle === muscle
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-700'
                }`}
              >
                {muscle.charAt(0).toUpperCase() + muscle.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-sm font-500 text-gray-600 dark:text-gray-400 mb-4 uppercase tracking-wide">
            Difficulty Level
          </h2>
          <div className="flex gap-3 flex-wrap">
            {DIFFICULTIES.map((difficulty) => (
              <button
                key={difficulty}
                onClick={() => setSelectedDifficulty(difficulty)}
                className={`px-6 py-2 rounded-full font-500 transition-all ${
                  selectedDifficulty === difficulty
                    ? difficulty === 'beginner'
                      ? 'bg-green-600 text-white'
                      : difficulty === 'intermediate'
                      ? 'bg-yellow-600 text-white'
                      : 'bg-red-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-700'
                }`}
              >
                {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Debug Info */}
        {error && (
          <div className="mb-4 p-4 bg-red-100 dark:bg-red-900 text-red-900 dark:text-red-100 rounded">
            <p className="font-500">Error: {error}</p>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="bg-gray-200 dark:bg-gray-800 rounded-lg h-96 animate-pulse"
              />
            ))}
          </div>
        ) : exercises.length > 0 ? (
          <div>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Found {exercises.length} exercises
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {exercises.map((exercise) => (
                <ExerciseCard
                  key={exercise.id}
                  exercise={exercise}
                  onClick={() => setSelectedExercise(exercise)}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              No exercises found for this combination
            </p>
            <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">
              Muscle: {selectedMuscle} | Difficulty: {selectedDifficulty}
            </p>
          </div>
        )}
      </div>

      <ExerciseModal
        exercise={selectedExercise}
        onClose={() => setSelectedExercise(null)}
      />
    </div>
  );
}