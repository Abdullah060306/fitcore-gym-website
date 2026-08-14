const EXERCISEDB_API_KEY = process.env.NEXT_PUBLIC_EXERCISEDB_API_KEY;
const EXERCISEDB_HOST = 'exercises-by-api-ninjas.p.rapidapi.com';

export interface ExerciseDBData {
  name: string;
  type: string;
  muscle: string;
  equipment: string;
  difficulty: string;
  instructions: string;
  image: string;
}

export async function searchExerciseInDB(name: string): Promise<ExerciseDBData | null> {
  try {
    const response = await fetch(
      `https://exercises-by-api-ninjas.p.rapidapi.com/v1/exercises?name=${encodeURIComponent(name)}`,
      {
        method: 'GET',
        headers: {
          'x-rapidapi-key': EXERCISEDB_API_KEY!,
          'x-rapidapi-host': EXERCISEDB_HOST,
        },
      }
    );

    if (!response.ok) {
      console.error('ExerciseDB API error:', response.status);
      return null;
    }

    const data = await response.json();
    return data[0] || null;
  } catch (error) {
    console.error('Error fetching from ExerciseDB:', error);
    return null;
  }
}

export async function getExercisesByMuscle(muscle: string): Promise<ExerciseDBData[]> {
  try {
    const response = await fetch(
      `https://exercises-by-api-ninjas.p.rapidapi.com/v1/exercises?muscle=${encodeURIComponent(muscle)}`,
      {
        method: 'GET',
        headers: {
          'x-rapidapi-key': EXERCISEDB_API_KEY!,
          'x-rapidapi-host': EXERCISEDB_HOST,
        },
      }
    );

    if (!response.ok) {
      console.error('ExerciseDB API error:', response.status);
      return [];
    }

    const data = await response.json();
    return data || [];
  } catch (error) {
    console.error('Error fetching from ExerciseDB:', error);
    return [];
  }
}