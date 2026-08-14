import { supabase } from '@/lib/supabase';
import { exercisesData } from '@/lib/seedExercises';

export async function GET() {
  try {
    console.log('Starting database seeding...');
    console.log('Supabase URL:', process.env.NEXT_PUBLIC_SUPABASE_URL);

    // Check if exercises already exist
    const { data: existingExercises, error: checkError } = await supabase
      .from('exercises')
      .select('id')
      .limit(1);

    if (checkError) {
      console.error('Check error:', checkError);
      return Response.json(
        { success: false, error: checkError.message },
        { status: 500 }
      );
    }

    if (existingExercises && existingExercises.length > 0) {
      return Response.json({
        success: true,
        message: 'Database already seeded - exercises found',
        count: existingExercises.length,
      });
    }

    let successCount = 0;
    let errorCount = 0;
    const failedExercises: string[] = [];

    for (const exercise of exercisesData) {
      const { error } = await supabase.from('exercises').insert({
        name: exercise.name,
        muscle_group: exercise.muscle_group,
        difficulty: exercise.difficulty,
        equipment: exercise.equipment,
        sets: exercise.sets,
        reps: exercise.reps,
        rest_time: exercise.rest_time,
        instructions: exercise.instructions,
        pro_tips: exercise.pro_tips,
        exercisedb_id: exercise.exercisedb_id,
        image_url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop',
        gif_url: `https://via.placeholder.com/400x300?text=${encodeURIComponent(
          exercise.name
        )}`,
      });

      if (error) {
        console.error(`Error seeding ${exercise.name}:`, error);
        errorCount++;
        failedExercises.push(exercise.name);
      } else {
        successCount++;
      }
    }

    return Response.json({
      success: successCount > 0,
      message: `Seeded ${successCount} exercises successfully`,
      totalErrors: errorCount,
      failedExercises: failedExercises.slice(0, 5), // Show first 5 failures
    });
  } catch (error) {
    console.error('Seeding error:', error);
    return Response.json(
      { 
        success: false, 
        error: String(error),
        message: 'Critical error during seeding'
      },
      { status: 500 }
    );
  }
}