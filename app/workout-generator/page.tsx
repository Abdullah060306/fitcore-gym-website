'use client';

import Link from 'next/link';
import { useState } from 'react';

interface WorkoutPlan {
  week: number;
  day: number;
  dayName: string;
  exercises: {
    name: string;
    sets: number;
    reps: string;
    rest: number;
  }[];
}

export default function WorkoutGeneratorPage() {
  const [step, setStep] = useState<'form' | 'plan'>('form');
  const [goal, setGoal] = useState('muscle-building');
  const [daysPerWeek, setDaysPerWeek] = useState(4);
  const [equipment, setEquipment] = useState<string[]>(['dumbbells', 'barbell']);
  const [generatedPlan, setGeneratedPlan] = useState<WorkoutPlan[]>([]);

  const equipmentOptions = [
    { id: 'dumbbells', label: 'Dumbbells' },
    { id: 'barbell', label: 'Barbell' },
    { id: 'cables', label: 'Cables' },
    { id: 'machines', label: 'Machines' },
    { id: 'bodyweight', label: 'Bodyweight' },
    { id: 'resistance-bands', label: 'Resistance Bands' },
  ];

  const toggleEquipment = (id: string) => {
    setEquipment((prev) =>
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
    );
  };

  const generatePlan = () => {
    // Exercise database for plan generation
    const exerciseDatabase: Record<string, Record<string, any[]>> = {
      'muscle-building': {
        chest: [
          { name: 'Barbell Bench Press', sets: 4, reps: '8-10', rest: 90 },
          { name: 'Dumbbell Incline Press', sets: 3, reps: '8-12', rest: 75 },
          { name: 'Cable Chest Fly', sets: 3, reps: '12-15', rest: 60 },
        ],
        back: [
          { name: 'Barbell Bent-Over Row', sets: 4, reps: '8-10', rest: 90 },
          { name: 'Lat Pulldown', sets: 3, reps: '8-12', rest: 75 },
          { name: 'Dumbbell Row', sets: 3, reps: '10-12', rest: 60 },
        ],
        shoulders: [
          { name: 'Barbell Overhead Press', sets: 4, reps: '8-10', rest: 90 },
          { name: 'Lateral Raise', sets: 3, reps: '12-15', rest: 60 },
          { name: 'Face Pull', sets: 3, reps: '15-20', rest: 45 },
        ],
        biceps: [
          { name: 'Barbell Curl', sets: 3, reps: '8-10', rest: 75 },
          { name: 'Hammer Curl', sets: 3, reps: '10-12', rest: 60 },
          { name: 'Cable Curl', sets: 2, reps: '12-15', rest: 45 },
        ],
        triceps: [
          { name: 'Skull Crusher', sets: 3, reps: '8-10', rest: 75 },
          { name: 'Tricep Rope Pushdown', sets: 3, reps: '12-15', rest: 60 },
          { name: 'Overhead Extension', sets: 2, reps: '12-15', rest: 45 },
        ],
        legs: [
          { name: 'Barbell Back Squat', sets: 4, reps: '8-10', rest: 90 },
          { name: 'Romanian Deadlift', sets: 3, reps: '8-10', rest: 75 },
          { name: 'Leg Curl', sets: 3, reps: '12-15', rest: 60 },
          { name: 'Leg Press', sets: 3, reps: '10-12', rest: 75 },
        ],
      },
      'fat-loss': {
        chest: [
          { name: 'Dumbbell Floor Press', sets: 3, reps: '12-15', rest: 45 },
          { name: 'Push-Up', sets: 3, reps: '15-20', rest: 40 },
          { name: 'Cable Chest Fly', sets: 3, reps: '15-20', rest: 40 },
        ],
        back: [
          { name: 'Lat Pulldown', sets: 3, reps: '12-15', rest: 45 },
          { name: 'Seated Cable Row', sets: 3, reps: '12-15', rest: 45 },
          { name: 'Dumbbell Row', sets: 3, reps: '12-15', rest: 40 },
        ],
        shoulders: [
          { name: 'Dumbbell Overhead Press', sets: 3, reps: '12-15', rest: 45 },
          { name: 'Lateral Raise', sets: 3, reps: '15-20', rest: 40 },
          { name: 'Push Press', sets: 3, reps: '12-15', rest: 45 },
        ],
        biceps: [
          { name: 'Dumbbell Curl', sets: 3, reps: '12-15', rest: 40 },
          { name: 'Resistance Band Curl', sets: 3, reps: '15-20', rest: 35 },
        ],
        triceps: [
          { name: 'Tricep Dip Bench', sets: 3, reps: '12-15', rest: 40 },
          { name: 'Cable Tricep Pushdown', sets: 3, reps: '15-20', rest: 35 },
        ],
        legs: [
          { name: 'Bodyweight Squat', sets: 3, reps: '20-25', rest: 40 },
          { name: 'Lunge', sets: 3, reps: '15-20', rest: 40 },
          { name: 'Leg Press', sets: 3, reps: '15-20', rest: 40 },
          { name: 'Calf Raise', sets: 3, reps: '20-25', rest: 35 },
        ],
      },
      strength: {
        chest: [
          { name: 'Barbell Bench Press', sets: 5, reps: '3-5', rest: 120 },
          { name: 'Dumbbell Incline Press', sets: 4, reps: '5-6', rest: 90 },
        ],
        back: [
          { name: 'Deadlift', sets: 5, reps: '3-5', rest: 120 },
          { name: 'Barbell Bent-Over Row', sets: 4, reps: '5-6', rest: 90 },
        ],
        shoulders: [
          { name: 'Barbell Overhead Press', sets: 5, reps: '3-5', rest: 120 },
          { name: 'Push Press', sets: 4, reps: '5-6', rest: 90 },
        ],
        biceps: [
          { name: 'Barbell Curl', sets: 4, reps: '5-6', rest: 90 },
          { name: 'Hammer Curl', sets: 3, reps: '6-8', rest: 75 },
        ],
        triceps: [
          { name: 'Skull Crusher', sets: 4, reps: '5-6', rest: 90 },
          { name: 'Weighted Dip', sets: 4, reps: '5-6', rest: 90 },
        ],
        legs: [
          { name: 'Barbell Back Squat', sets: 5, reps: '3-5', rest: 120 },
          { name: 'Romanian Deadlift', sets: 4, reps: '5-6', rest: 90 },
        ],
      },
    };

    const splits: Record<number, string[][]> = {
      3: [['chest', 'triceps'], ['back', 'biceps'], ['shoulders', 'legs']],
      4: [
        ['chest', 'triceps'],
        ['back', 'biceps'],
        ['shoulders'],
        ['legs'],
      ],
      5: [
        ['chest'],
        ['back'],
        ['shoulders'],
        ['biceps', 'triceps'],
        ['legs'],
      ],
      6: [
        ['chest'],
        ['back'],
        ['shoulders'],
        ['biceps'],
        ['triceps'],
        ['legs'],
      ],
    };

    const goalKey = goal as keyof typeof exerciseDatabase;
    const exercises = exerciseDatabase[goalKey];
    const split = splits[daysPerWeek];

    const plan: WorkoutPlan[] = [];

    for (let week = 1; week <= 4; week++) {
      for (let dayNum = 0; dayNum < daysPerWeek; dayNum++) {
        const muscleGroups = split[dayNum];
        const dayExercises = [];

        for (const group of muscleGroups) {
          const groupExercises = exercises[group as keyof typeof exercises] || [];
          dayExercises.push(groupExercises[0]); // Get first exercise from group
        }

        const dayNames = [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ];

        plan.push({
          week,
          day: dayNum + 1,
          dayName: dayNames[dayNum],
          exercises: dayExercises.filter(Boolean),
        });
      }
    }

    setGeneratedPlan(plan);
    setStep('plan');
  };

  return (
    <div className="bg-gradient-to-b from-gray-900 via-gray-950 to-black min-h-screen text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* HEADER */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-900 mb-4">Workout Plan Generator</h1>
          <p className="text-xl text-gray-400">
            Create a personalized 4-week workout plan tailored to your goals
          </p>
        </div>

        {step === 'form' ? (
          /* FORM SECTION */
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 md:p-12">
            
            {/* GOAL SELECTION */}
            <div className="mb-12">
              <h2 className="text-2xl font-700 mb-6">What's Your Goal?</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    id: 'muscle-building',
                    label: 'Muscle Building',
                    description: 'Build size and strength',
                    emoji: '💪',
                  },
                  {
                    id: 'fat-loss',
                    label: 'Fat Loss',
                    description: 'Burn calories efficiently',
                    emoji: '🔥',
                  },
                  {
                    id: 'strength',
                    label: 'Strength',
                    description: 'Build maximum strength',
                    emoji: '🏋️',
                  },
                ].map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setGoal(g.id)}
                    className={`p-6 rounded-lg border-2 transition text-left ${
                      goal === g.id
                        ? 'border-blue-600 bg-blue-600 bg-opacity-10'
                        : 'border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    <div className="text-4xl mb-3">{g.emoji}</div>
                    <h3 className="text-lg font-600 mb-1">{g.label}</h3>
                    <p className="text-sm text-gray-400">{g.description}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* DAYS PER WEEK SELECTION */}
            <div className="mb-12">
              <h2 className="text-2xl font-700 mb-6">How Many Days Per Week?</h2>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                {[3, 4, 5, 6].map((days) => (
                  <button
                    key={days}
                    onClick={() => setDaysPerWeek(days)}
                    className={`py-3 px-4 rounded-lg border-2 font-600 transition ${
                      daysPerWeek === days
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-gray-700 text-gray-300 hover:border-gray-600'
                    }`}
                  >
                    {days}
                  </button>
                ))}
              </div>
            </div>

            {/* EQUIPMENT SELECTION */}
            <div className="mb-12">
              <h2 className="text-2xl font-700 mb-6">What Equipment Do You Have?</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {equipmentOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => toggleEquipment(opt.id)}
                    className={`p-4 rounded-lg border-2 font-600 transition ${
                      equipment.includes(opt.id)
                        ? 'border-blue-600 bg-blue-600 bg-opacity-10 text-blue-400'
                        : 'border-gray-700 text-gray-300 hover:border-gray-600'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* GENERATE BUTTON */}
            <button
              onClick={generatePlan}
              disabled={equipment.length === 0}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-700 rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition disabled:opacity-50 disabled:cursor-not-allowed text-lg"
            >
              Generate Your 4-Week Plan
            </button>
          </div>
        ) : (
          /* PLAN DISPLAY SECTION */
          <div>
            {/* SUMMARY */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg p-6 text-center">
                <div className="text-3xl font-900 mb-2">{generatedPlan.length}</div>
                <div className="text-gray-200">Total Workouts</div>
              </div>
              <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-lg p-6 text-center">
                <div className="text-3xl font-900 mb-2">{daysPerWeek}</div>
                <div className="text-gray-200">Days Per Week</div>
              </div>
              <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-lg p-6 text-center">
                <div className="text-3xl font-900 mb-2">4</div>
                <div className="text-gray-200">Weeks</div>
              </div>
            </div>

            {/* WORKOUT PLAN BY WEEK */}
            {[1, 2, 3, 4].map((week) => (
              <div key={week} className="mb-12">
                <h2 className="text-3xl font-900 mb-6">Week {week}</h2>
                <div className="space-y-4">
                  {generatedPlan
                    .filter((w) => w.week === week)
                    .map((workout, idx) => (
                      <div
                        key={idx}
                        className="bg-gray-900 border border-gray-800 rounded-lg p-6"
                      >
                        <h3 className="text-xl font-700 mb-4">
                          Day {workout.day}: {workout.dayName}
                        </h3>
                        <div className="space-y-3">
                          {workout.exercises.map((exercise, exIdx) => (
                            <div
                              key={exIdx}
                              className="bg-gray-800 rounded-lg p-4 flex justify-between items-center"
                            >
                              <div>
                                <div className="font-600">{exercise.name}</div>
                                <div className="text-sm text-gray-400">
                                  {exercise.sets} sets × {exercise.reps} reps
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-sm font-600 text-gray-300">
                                  Rest: {exercise.rest}s
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            ))}

            {/* ACTION BUTTONS */}
            <div className="flex gap-4 mt-12">
              <button
                onClick={() => setStep('form')}
                className="flex-1 py-3 border-2 border-blue-600 text-blue-400 font-600 rounded-lg hover:bg-blue-600 hover:text-white transition"
              >
                Generate New Plan
              </button>
              <Link
                href="/workouts"
                className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-600 rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition text-center"
              >
                Go to My Workouts
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}