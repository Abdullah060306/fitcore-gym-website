import { create } from 'zustand';
import { Exercise } from './supabase';

interface WorkoutItem extends Exercise {
  addedAt: string;
}

interface WorkoutStore {
  workoutExercises: WorkoutItem[];
  addExercise: (exercise: Exercise) => void;
  removeExercise: (id: number) => void;
  clearWorkout: () => void;
}

export const useWorkoutStore = create<WorkoutStore>((set) => ({
  workoutExercises: [],
  
  addExercise: (exercise: Exercise) => {
    set((state) => ({
      workoutExercises: [
        ...state.workoutExercises,
        {
          ...exercise,
          addedAt: new Date().toISOString(),
        },
      ],
    }));
  },

  removeExercise: (id: number) => {
    set((state) => ({
      workoutExercises: state.workoutExercises.filter((ex) => ex.id !== id),
    }));
  },

  clearWorkout: () => {
    set({ workoutExercises: [] });
  },
}));