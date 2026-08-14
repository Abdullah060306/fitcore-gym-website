import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Exercise {
  id: number;
  name: string;
  muscle_group: 'chest' | 'shoulders' | 'biceps' | 'triceps' | 'back' | 'legs';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  equipment: string;
  sets: number;
  reps: string;
  rest_time: number;
  instructions: string;
  pro_tips: string[];
  exercisedb_id: string;
  image_url: string;
  gif_url: string;
}

export interface WorkoutLog {
  id: number;
  user_id: string;
  exercise_id: number;
  date: string;
  sets: number;
  reps: number;
  weight_kg: number;
  notes: string;
}

export interface SavedPlan {
  id: number;
  user_id: string;
  name: string;
  goal: 'muscle_building' | 'fat_loss' | 'strength';
  days_per_week: number;
  equipment: string;
  exercises: any;
}