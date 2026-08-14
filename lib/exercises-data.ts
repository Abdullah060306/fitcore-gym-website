export interface Exercise {
  id: string
  name: string
  muscleGroup: 'Chest' | 'Shoulders' | 'Biceps' | 'Triceps' | 'Back' | 'Legs'
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  equipment: string
  sets: number
  reps: string
  restTime: number // in seconds
  instructions: string[]
  proTips: string[]
  primaryImage?: string
  difficulty_color: string
}

export const exercises: Exercise[] = [
  // CHEST - BEGINNER
  {
    id: 'chest-1',
    name: 'Push-Up Knee',
    muscleGroup: 'Chest',
    difficulty: 'beginner',
    equipment: 'Bodyweight',
    sets: 3,
    reps: '8-12',
    restTime: 60,
    instructions: [
      'Start on your knees with hands shoulder-width apart',
      'Lower your body until chest nearly touches the floor',
      'Push back to starting position',
      'Keep core tight throughout'
    ],
    proTips: [
      'Keep elbows at 45 degrees from body',
      'Maintain straight line from knees to shoulders',
      'Control the descent, don\'t let yourself drop',
      'Progress to regular push-ups when ready'
    ],
    difficulty_color: 'bg-green-500'
  },
  {
    id: 'chest-2',
    name: 'Wall Push-Up',
    muscleGroup: 'Chest',
    difficulty: 'beginner',
    equipment: 'Bodyweight',
    sets: 3,
    reps: '12-15',
    restTime: 45,
    instructions: [
      'Stand facing wall, arms length away',
      'Place hands on wall at shoulder height',
      'Lean body forward, bending elbows',
      'Push back to starting position'
    ],
    proTips: [
      'Perfect for building foundational strength',
      'Can progress by stepping further from wall',
      'Maintain rigid body position',
      'Great warm-up exercise'
    ],
    difficulty_color: 'bg-green-500'
  },
  {
    id: 'chest-3',
    name: 'Dumbbell Floor Press',
    muscleGroup: 'Chest',
    difficulty: 'beginner',
    equipment: 'Dumbbells',
    sets: 3,
    reps: '10-12',
    restTime: 60,
    instructions: [
      'Lie on back with dumbbells at chest level',
      'Press dumbbells upward until arms extended',
      'Lower dumbbells back to chest',
      'Keep core engaged'
    ],
    proTips: [
      'Reduces range of motion which is safer',
      'Great transition to barbell bench',
      'Elbows should stay at 45 degrees',
      'Control the weight, don\'t jerk it'
    ],
    difficulty_color: 'bg-green-500'
  },
  {
    id: 'chest-4',
    name: 'Incline Push-Up',
    muscleGroup: 'Chest',
    difficulty: 'beginner',
    equipment: 'Bench',
    sets: 3,
    reps: '10-12',
    restTime: 60,
    instructions: [
      'Place hands on bench or elevated surface',
      'Body in plank position with incline',
      'Lower body until chest touches bench',
      'Push back to starting position'
    ],
    proTips: [
      'Easier than regular push-ups',
      'Focus on chest contraction',
      'Keeps core tight throughout',
      'Progress by lowering the incline'
    ],
    difficulty_color: 'bg-green-500'
  },

  // CHEST - INTERMEDIATE
  {
    id: 'chest-5',
    name: 'Barbell Bench Press',
    muscleGroup: 'Chest',
    difficulty: 'intermediate',
    equipment: 'Barbell',
    sets: 4,
    reps: '8-10',
    restTime: 90,
    instructions: [
      'Lie on bench with feet flat on floor',
      'Grip bar slightly wider than shoulders',
      'Lower bar to mid-chest',
      'Press bar up to starting position',
      'Keep shoulders back on bench'
    ],
    proTips: [
      'Classic chest building exercise',
      'Keep bar path straight',
      'Full range of motion is key',
      'Engage chest, not just arms'
    ],
    difficulty_color: 'bg-yellow-500'
  },
  {
    id: 'chest-6',
    name: 'Dumbbell Incline Press',
    muscleGroup: 'Chest',
    difficulty: 'intermediate',
    equipment: 'Dumbbells, Bench',
    sets: 4,
    reps: '8-12',
    restTime: 75,
    instructions: [
      'Set bench to 30-45 degree incline',
      'Hold dumbbells at shoulder level',
      'Press up and slightly inward',
      'Lower dumbbells back to start'
    ],
    proTips: [
      'Targets upper chest',
      'Dumbbells allow greater range of motion',
      'Control the weight through full range',
      'Squeeze chest at top of movement'
    ],
    difficulty_color: 'bg-yellow-500'
  },
  {
    id: 'chest-7',
    name: 'Cable Chest Fly',
    muscleGroup: 'Chest',
    difficulty: 'intermediate',
    equipment: 'Cable Machine',
    sets: 3,
    reps: '12-15',
    restTime: 60,
    instructions: [
      'Stand in middle of cable machine',
      'Grab handles with arms extended',
      'Bring hands together in arcing motion',
      'Control return to starting position'
    ],
    proTips: [
      'Pure isolation exercise for chest',
      'Constant tension throughout',
      'Don\'t lock out at top',
      'Slight bend in elbows throughout'
    ],
    difficulty_color: 'bg-yellow-500'
  },
  {
    id: 'chest-8',
    name: 'Dips Assisted',
    muscleGroup: 'Chest',
    difficulty: 'intermediate',
    equipment: 'Dip Machine',
    sets: 3,
    reps: '8-10',
    restTime: 75,
    instructions: [
      'Use assisted dip machine',
      'Place knees or feet on assistance pad',
      'Lower body until elbows at 90 degrees',
      'Push back up to starting position'
    ],
    proTips: [
      'Gradually reduce assistance over time',
      'Lean forward slightly to emphasize chest',
      'Full range of motion is important',
      'One of best chest exercises when mastered'
    ],
    difficulty_color: 'bg-yellow-500'
  },

  // CHEST - ADVANCED
  {
    id: 'chest-9',
    name: 'Incline Barbell Press',
    muscleGroup: 'Chest',
    difficulty: 'advanced',
    equipment: 'Barbell',
    sets: 4,
    reps: '6-8',
    restTime: 120,
    instructions: [
      'Set bench to 30-45 degree incline',
      'Position bar at collarbone level',
      'Press bar up and slightly forward',
      'Lower with control to chest'
    ],
    proTips: [
      'Heavy upper chest builder',
      'Requires significant strength',
      'Maintain scapular retraction',
      'Great for aesthetic chest development'
    ],
    difficulty_color: 'bg-red-500'
  },
  {
    id: 'chest-10',
    name: 'Weighted Dips',
    muscleGroup: 'Chest',
    difficulty: 'advanced',
    equipment: 'Dip Bar, Weight Belt',
    sets: 4,
    reps: '6-10',
    restTime: 90,
    instructions: [
      'Attach weight belt with desired weight',
      'Grip dip bars with straight arms',
      'Lower body until elbows at 90 degrees',
      'Press back up to starting position'
    ],
    proTips: [
      'Lean forward 30-45 degrees for chest',
      'Go full range of motion',
      'Start with 5-10 lbs and progress gradually',
      'Excellent chest and tricep builder'
    ],
    difficulty_color: 'bg-red-500'
  },
  {
    id: 'chest-11',
    name: 'Dumbbell Pullover',
    muscleGroup: 'Chest',
    difficulty: 'advanced',
    equipment: 'Dumbbell',
    sets: 3,
    reps: '10-12',
    restTime: 75,
    instructions: [
      'Lie perpendicular on bench',
      'Hold dumbbell above chest',
      'Lower dumbbell over and behind head',
      'Pull back to starting position'
    ],
    proTips: [
      'Unique chest and shoulder stretch',
      'Full range of motion is critical',
      'Use controlled tempo',
      'Hits chest and serratus anterior'
    ],
    difficulty_color: 'bg-red-500'
  },
  {
    id: 'chest-12',
    name: 'Deficit Push-Up',
    muscleGroup: 'Chest',
    difficulty: 'advanced',
    equipment: 'Parallettes',
    sets: 4,
    reps: '10-15',
    restTime: 60,
    instructions: [
      'Place hands on parallettes or plates',
      'Body in plank position',
      'Lower chest below hand level',
      'Push back to starting position'
    ],
    proTips: [
      'Increased range of motion = more growth',
      'Advanced bodyweight variation',
      'Requires significant strength',
      'Builds impressive chest strength'
    ],
    difficulty_color: 'bg-red-500'
  },

  // SHOULDERS - BEGINNER
  {
    id: 'shoulder-1',
    name: 'Dumbbell Overhead Press',
    muscleGroup: 'Shoulders',
    difficulty: 'beginner',
    equipment: 'Dumbbells',
    sets: 3,
    reps: '10-12',
    restTime: 60,
    instructions: [
      'Stand with feet shoulder-width apart',
      'Hold dumbbells at shoulder level',
      'Press dumbbells overhead',
      'Lower back to shoulder level'
    ],
    proTips: [
      'Core foundation shoulder exercise',
      'Keep dumbbells at shoulder height start',
      'Don\'t let dumbbells drift forward',
      'Engage core throughout'
    ],
    difficulty_color: 'bg-green-500'
  },
  {
    id: 'shoulder-2',
    name: 'Lateral Raise',
    muscleGroup: 'Shoulders',
    difficulty: 'beginner',
    equipment: 'Dumbbells',
    sets: 3,
    reps: '12-15',
    restTime: 45,
    instructions: [
      'Stand with dumbbells at sides',
      'Raise dumbbells out to sides to shoulder height',
      'Lower back to sides with control',
      'Keep slight bend in elbows'
    ],
    proTips: [
      'Isolation exercise for side delts',
      'Use lighter weight and control',
      'Don\'t swing the weight',
      'Peak contraction at top is important'
    ],
    difficulty_color: 'bg-green-500'
  },
  {
    id: 'shoulder-3',
    name: 'Front Raise',
    muscleGroup: 'Shoulders',
    difficulty: 'beginner',
    equipment: 'Dumbbells',
    sets: 3,
    reps: '12-15',
    restTime: 45,
    instructions: [
      'Stand with dumbbells in front of thighs',
      'Raise dumbbells to eye level',
      'Lower with control back to start',
      'Keep arms slightly bent'
    ],
    proTips: [
      'Front delt isolation',
      'Don\'t use momentum',
      'Squeeze delts at top',
      'Great shoulder finisher'
    ],
    difficulty_color: 'bg-green-500'
  },
  {
    id: 'shoulder-4',
    name: 'Pike Push-Up',
    muscleGroup: 'Shoulders',
    difficulty: 'beginner',
    equipment: 'Bodyweight',
    sets: 3,
    reps: '8-10',
    restTime: 60,
    instructions: [
      'Start in downward dog yoga position',
      'Lower head toward ground between hands',
      'Push back to starting position',
      'Keep hips high'
    ],
    proTips: [
      'Bodyweight shoulder exercise',
      'Targets anterior delts',
      'Requires core stability',
      'Good progression to handstand work'
    ],
    difficulty_color: 'bg-green-500'
  },

  // SHOULDERS - INTERMEDIATE
  {
    id: 'shoulder-5',
    name: 'Barbell Overhead Press',
    muscleGroup: 'Shoulders',
    difficulty: 'intermediate',
    equipment: 'Barbell',
    sets: 4,
    reps: '6-10',
    restTime: 90,
    instructions: [
      'Stand with feet shoulder-width apart',
      'Hold bar at shoulder level',
      'Press bar overhead until arms extended',
      'Lower bar back to shoulders'
    ],
    proTips: [
      'King of shoulder exercises',
      'Brace core for stability',
      'Slight forward lean acceptable',
      'Full body engagement'
    ],
    difficulty_color: 'bg-yellow-500'
  },
  {
    id: 'shoulder-6',
    name: 'Arnold Press',
    muscleGroup: 'Shoulders',
    difficulty: 'intermediate',
    equipment: 'Dumbbells',
    sets: 3,
    reps: '10-12',
    restTime: 75,
    instructions: [
      'Hold dumbbells at shoulder level, palms facing body',
      'Press up while rotating palms outward',
      'At top, palms face away',
      'Lower while rotating palms back inward'
    ],
    proTips: [
      'Full shoulder range of motion',
      'Hits all three deltoid heads',
      'Smooth rotation is key',
      'Builds rounded shoulders'
    ],
    difficulty_color: 'bg-yellow-500'
  },
  {
    id: 'shoulder-7',
    name: 'Cable Lateral Raise',
    muscleGroup: 'Shoulders',
    difficulty: 'intermediate',
    equipment: 'Cable Machine',
    sets: 3,
    reps: '12-15',
    restTime: 60,
    instructions: [
      'Stand in middle of cable machine',
      'Grab handles with both hands',
      'Raise arms out to sides to shoulder height',
      'Lower with control'
    ],
    proTips: [
      'Constant tension throughout',
      'Adjust cables for optimal angle',
      'Perfect isolation for side delts',
      'Squeeze at top of movement'
    ],
    difficulty_color: 'bg-yellow-500'
  },
  {
    id: 'shoulder-8',
    name: 'Face Pull',
    muscleGroup: 'Shoulders',
    difficulty: 'intermediate',
    equipment: 'Cable Rope',
    sets: 3,
    reps: '15-20',
    restTime: 45,
    instructions: [
      'Attach rope to cable at face height',
      'Pull rope toward face, elbows high',
      'Spread rope apart at end of movement',
      'Control return to starting position'
    ],
    proTips: [
      'Great for rear delts and posture',
      'Lighter weight, higher reps',
      'Spread rope at end of pull',
      'Essential exercise for shoulder health'
    ],
    difficulty_color: 'bg-yellow-500'
  },

  // SHOULDERS - ADVANCED
  {
    id: 'shoulder-9',
    name: 'Push Press',
    muscleGroup: 'Shoulders',
    difficulty: 'advanced',
    equipment: 'Barbell',
    sets: 4,
    reps: '5-8',
    restTime: 120,
    instructions: [
      'Hold bar at shoulder level',
      'Dip legs slightly',
      'Explosively extend legs and press',
      'Lower with control'
    ],
    proTips: [
      'Explosive power builder',
      'Leg drive is essential',
      'Heavier weights possible',
      'Great for athletic development'
    ],
    difficulty_color: 'bg-red-500'
  },
  {
    id: 'shoulder-10',
    name: 'Handstand Push-Up',
    muscleGroup: 'Shoulders',
    difficulty: 'advanced',
    equipment: 'Bodyweight',
    sets: 4,
    reps: '5-10',
    restTime: 90,
    instructions: [
      'Kick up into handstand against wall',
      'Lower head toward ground',
      'Push back to starting position',
      'Maintain handstand balance'
    ],
    proTips: [
      'Ultimate bodyweight shoulder exercise',
      'Builds incredible pressing strength',
      'Start with wall support',
      'Progress to free-standing'
    ],
    difficulty_color: 'bg-red-500'
  },
  {
    id: 'shoulder-11',
    name: 'Behind-the-Neck Press',
    muscleGroup: 'Shoulders',
    difficulty: 'advanced',
    equipment: 'Barbell',
    sets: 3,
    reps: '8-10',
    restTime: 90,
    instructions: [
      'Hold bar behind neck at shoulder level',
      'Press bar overhead',
      'Lower bar back behind neck',
      'Keep elbows high'
    ],
    proTips: [
      'Advanced shoulder builder',
      'Requires shoulder mobility',
      'Hits rear and side delts',
      'Use controlled movements'
    ],
    difficulty_color: 'bg-red-500'
  },
  {
    id: 'shoulder-12',
    name: 'Cable Y-Raise',
    muscleGroup: 'Shoulders',
    difficulty: 'advanced',
    equipment: 'Cable Machine',
    sets: 3,
    reps: '12-15',
    restTime: 60,
    instructions: [
      'Stand facing cable machine',
      'Hold handles in front',
      'Raise arms overhead in Y position',
      'Lower with control'
    ],
    proTips: [
      'Rear delt and shoulder stability',
      'Form Y shape with arms',
      'Control is more important than weight',
      'Great for shoulder integrity'
    ],
    difficulty_color: 'bg-red-500'
  },

  // BICEPS - BEGINNER
  {
    id: 'bicep-1',
    name: 'Dumbbell Curl',
    muscleGroup: 'Biceps',
    difficulty: 'beginner',
    equipment: 'Dumbbells',
    sets: 3,
    reps: '10-12',
    restTime: 45,
    instructions: [
      'Stand with dumbbells at sides, palms facing forward',
      'Curl dumbbells toward shoulders',
      'Lower back to starting position',
      'Keep elbows at sides throughout'
    ],
    proTips: [
      'Foundation bicep exercise',
      'Avoid swinging the weight',
      'Full range of motion is key',
      'Squeeze at top of contraction'
    ],
    difficulty_color: 'bg-green-500'
  },
  {
    id: 'bicep-2',
    name: 'Hammer Curl',
    muscleGroup: 'Biceps',
    difficulty: 'beginner',
    equipment: 'Dumbbells',
    sets: 3,
    reps: '10-12',
    restTime: 45,
    instructions: [
      'Hold dumbbells with neutral grip (hammer position)',
      'Curl dumbbells toward shoulders',
      'Lower with control',
      'Keep elbows stationary'
    ],
    proTips: [
      'Neutral grip hits brachialis',
      'Builds thicker, fuller arms',
      'Less elbow stress',
      'Great complementary exercise'
    ],
    difficulty_color: 'bg-green-500'
  },
  {
    id: 'bicep-3',
    name: 'Resistance Band Curl',
    muscleGroup: 'Biceps',
    difficulty: 'beginner',
    equipment: 'Resistance Band',
    sets: 3,
    reps: '15-20',
    restTime: 30,
    instructions: [
      'Stand on resistance band',
      'Hold handles with palms up',
      'Curl band toward shoulders',
      'Lower with control'
    ],
    proTips: [
      'Portable bicep training',
      'Progressive resistance throughout',
      'Great warm-up tool',
      'Accommodating resistance pattern'
    ],
    difficulty_color: 'bg-green-500'
  },
  {
    id: 'bicep-4',
    name: 'Waiter Curl',
    muscleGroup: 'Biceps',
    difficulty: 'beginner',
    equipment: 'Dumbbell',
    sets: 3,
    reps: '10-12',
    restTime: 45,
    instructions: [
      'Hold single dumbbell vertically at shoulder',
      'Keep palm under dumbbell',
      'Lower dumbbell behind head',
      'Curl back to starting position'
    ],
    proTips: [
      'Unique bicep variation',
      'Builds mind-muscle connection',
      'Full range of motion',
      'Great finisher exercise'
    ],
    difficulty_color: 'bg-green-500'
  },

  // BICEPS - INTERMEDIATE
  {
    id: 'bicep-5',
    name: 'Barbell Curl',
    muscleGroup: 'Biceps',
    difficulty: 'intermediate',
    equipment: 'Barbell',
    sets: 4,
    reps: '8-10',
    restTime: 60,
    instructions: [
      'Stand with barbell at thigh level, palms up',
      'Curl bar toward shoulders',
      'Lower with control to starting position',
      'Keep elbows tucked at sides'
    ],
    proTips: [
      'Strength builder for biceps',
      'Use full range of motion',
      'Don\'t lean back excessively',
      'Squeeze at top of movement'
    ],
    difficulty_color: 'bg-yellow-500'
  },
  {
    id: 'bicep-6',
    name: 'Incline Dumbbell Curl',
    muscleGroup: 'Biceps',
    difficulty: 'intermediate',
    equipment: 'Dumbbells, Bench',
    sets: 3,
    reps: '10-12',
    restTime: 60,
    instructions: [
      'Sit on inclined bench',
      'Let dumbbells hang at sides',
      'Curl dumbbells toward shoulders',
      'Lower with full range of motion'
    ],
    proTips: [
      'Increased range of motion',
      'Stretches biceps at bottom',
      'Prevents momentum cheating',
      'Builds long head of biceps'
    ],
    difficulty_color: 'bg-yellow-500'
  },
  {
    id: 'bicep-7',
    name: 'Cable Curl',
    muscleGroup: 'Biceps',
    difficulty: 'intermediate',
    equipment: 'Cable Machine',
    sets: 3,
    reps: '12-15',
    restTime: 45,
    instructions: [
      'Stand with cable machine',
      'Grab handles with underhand grip',
      'Curl handles toward shoulders',
      'Lower with constant tension'
    ],
    proTips: [
      'Constant tension throughout',
      'Excellent isolation exercise',
      'Less momentum possible',
      'Great for pump and endurance'
    ],
    difficulty_color: 'bg-yellow-500'
  },
  {
    id: 'bicep-8',
    name: 'Concentration Curl',
    muscleGroup: 'Biceps',
    difficulty: 'intermediate',
    equipment: 'Dumbbell',
    sets: 3,
    reps: '10-12',
    restTime: 45,
    instructions: [
      'Sit on bench, elbow on inner thigh',
      'Hold dumbbell and curl toward shoulder',
      'Lower dumbbell with control',
      'Focus on bicep contraction'
    ],
    proTips: [
      'Maximum isolation',
      'Prevents momentum',
      'Perfect mind-muscle connection',
      'Great finishing exercise'
    ],
    difficulty_color: 'bg-yellow-500'
  },

  // BICEPS - ADVANCED
  {
    id: 'bicep-9',
    name: 'Drag Curl',
    muscleGroup: 'Biceps',
    difficulty: 'advanced',
    equipment: 'Barbell',
    sets: 4,
    reps: '8-10',
    restTime: 75,
    instructions: [
      'Hold barbell at thigh level',
      'Drag bar up along torso',
      'Keep elbows back and high',
      'Lower bar back down along body'
    ],
    proTips: [
      'Peak contraction builder',
      'Loads the top portion',
      'Builds impressive bicep peak',
      'Requires strict form'
    ],
    difficulty_color: 'bg-red-500'
  },
  {
    id: 'bicep-10',
    name: 'Spider Curl',
    muscleGroup: 'Biceps',
    difficulty: 'advanced',
    equipment: 'Dumbbells, Bench',
    sets: 3,
    reps: '10-12',
    restTime: 60,
    instructions: [
      'Lie face down on inclined bench',
      'Let arms hang with dumbbells',
      'Curl dumbbells toward shoulders',
      'Lower with full stretch'
    ],
    proTips: [
      'Extreme range of motion',
      'No momentum possible',
      'Intense bicep stretch',
      'Advanced isolation'
    ],
    difficulty_color: 'bg-red-500'
  },
  {
    id: 'bicep-11',
    name: '21s Curl',
    muscleGroup: 'Biceps',
    difficulty: 'advanced',
    equipment: 'Barbell',
    sets: 3,
    reps: '21 total reps',
    restTime: 60,
    instructions: [
      '7 reps from bottom to midpoint',
      '7 reps from midpoint to top',
      '7 full range of motion reps',
      '21 total reps per set'
    ],
    proTips: [
      'Extreme time under tension',
      'Fantastic pump and growth',
      'Use lighter weight',
      'Great metabolic exercise'
    ],
    difficulty_color: 'bg-red-500'
  },
  {
    id: 'bicep-12',
    name: 'Zottman Curl',
    muscleGroup: 'Biceps',
    difficulty: 'advanced',
    equipment: 'Dumbbells',
    sets: 3,
    reps: '10-12',
    restTime: 60,
    instructions: [
      'Curl dumbbells with palms up',
      'At top, rotate palms down',
      'Lower with palms facing down',
      'Rotate back to palms up at bottom'
    ],
    proTips: [
      'Hits biceps and forearms',
      'Unique grip rotation',
      'Builds complete arm',
      'Great for arm development'
    ],
    difficulty_color: 'bg-red-500'
  },

  // TRICEPS - BEGINNER
  {
    id: 'tricep-1',
    name: 'Tricep Dip Bench',
    muscleGroup: 'Triceps',
    difficulty: 'beginner',
    equipment: 'Bench',
    sets: 3,
    reps: '10-12',
    restTime: 45,
    instructions: [
      'Place hands on bench behind you',
      'Feet on ground, legs extended',
      'Lower body by bending elbows',
      'Push back to starting position'
    ],
    proTips: [
      'Bodyweight tricep exercise',
      'Adjust difficulty by leg position',
      'Keep elbows tucked',
      'Full range of motion important'
    ],
    difficulty_color: 'bg-green-500'
  },
  {
    id: 'tricep-2',
    name: 'Overhead Dumbbell Extension',
    muscleGroup: 'Triceps',
    difficulty: 'beginner',
    equipment: 'Dumbbell',
    sets: 3,
    reps: '12-15',
    restTime: 45,
    instructions: [
      'Hold dumbbell overhead with both hands',
      'Lower dumbbell behind head',
      'Extend arms back to starting position',
      'Keep elbows stationary'
    ],
    proTips: [
      'Full tricep stretch',
      'Control the weight',
      'Elbows should stay still',
      'Great tricep isolator'
    ],
    difficulty_color: 'bg-green-500'
  },
  {
    id: 'tricep-3',
    name: 'Close-Grip Push-Up',
    muscleGroup: 'Triceps',
    difficulty: 'beginner',
    equipment: 'Bodyweight',
    sets: 3,
    reps: '8-12',
    restTime: 60,
    instructions: [
      'Push-up position with hands close together',
      'Hands closer than shoulder width',
      'Lower body until chest near floor',
      'Push back to starting position'
    ],
    proTips: [
      'Shifts emphasis to triceps',
      'Build pressing strength',
      'Can do on knees if needed',
      'Requires body control'
    ],
    difficulty_color: 'bg-green-500'
  },
  {
    id: 'tricep-4',
    name: 'Cable Tricep Pushdown',
    muscleGroup: 'Triceps',
    difficulty: 'beginner',
    equipment: 'Cable Machine',
    sets: 3,
    reps: '12-15',
    restTime: 45,
    instructions: [
      'Attach bar to high cable',
      'Grip bar at chest level',
      'Push bar down until arms extended',
      'Control return to chest'
    ],
    proTips: [
      'Perfect isolation exercise',
      'Constant tension throughout',
      'Don\'t swing weight',
      'Great pump builder'
    ],
    difficulty_color: 'bg-green-500'
  },

  // TRICEPS - INTERMEDIATE
  {
    id: 'tricep-5',
    name: 'Skull Crusher',
    muscleGroup: 'Triceps',
    difficulty: 'intermediate',
    equipment: 'Barbell EZ-Bar',
    sets: 4,
    reps: '8-12',
    restTime: 75,
    instructions: [
      'Lie on bench with bar held overhead',
      'Lower bar toward forehead/behind head',
      'Extend arms back to starting position',
      'Keep elbows stationary'
    ],
    proTips: [
      'Intense tricep builder',
      'EZ-bar reduces wrist stress',
      'Full range of motion critical',
      'Be careful with heavy weight'
    ],
    difficulty_color: 'bg-yellow-500'
  },
  {
    id: 'tricep-6',
    name: 'Tricep Rope Pushdown',
    muscleGroup: 'Triceps',
    difficulty: 'intermediate',
    equipment: 'Cable Rope',
    sets: 3,
    reps: '12-15',
    restTime: 60,
    instructions: [
      'Attach rope to high cable',
      'Hold rope with both hands',
      'Push rope down, spreading ends',
      'Control return to starting position'
    ],
    proTips: [
      'Better range than straight bar',
      'Spreads rope at bottom',
      'Excellent isolation',
      'Great finisher'
    ],
    difficulty_color: 'bg-yellow-500'
  },
  {
    id: 'tricep-7',
    name: 'Dumbbell Kickback',
    muscleGroup: 'Triceps',
    difficulty: 'intermediate',
    equipment: 'Dumbbells',
    sets: 3,
    reps: '12-15',
    restTime: 45,
    instructions: [
      'Bend forward, dumbbell in one hand',
      'Upper arm parallel to ground',
      'Extend arm backward fully',
      'Control return to starting position'
    ],
    proTips: [
      'Pure tricep isolation',
      'Single arm allows focus',
      'Squeeze at full extension',
      'Control is key'
    ],
    difficulty_color: 'bg-yellow-500'
  },
  {
    id: 'tricep-8',
    name: 'Dip Machine',
    muscleGroup: 'Triceps',
    difficulty: 'intermediate',
    equipment: 'Dip Machine',
    sets: 3,
    reps: '10-12',
    restTime: 60,
    instructions: [
      'Sit on machine with handles',
      'Press handles down fully',
      'Control return to starting position',
      'Keep torso upright'
    ],
    proTips: [
      'Controlled tricep movement',
      'Can load more weight',
      'Reduced shoulder stress',
      'Good for tricep growth'
    ],
    difficulty_color: 'bg-yellow-500'
  },

  // TRICEPS - ADVANCED
  {
    id: 'tricep-9',
    name: 'Weighted Dip',
    muscleGroup: 'Triceps',
    difficulty: 'advanced',
    equipment: 'Dip Bar, Weight Belt',
    sets: 4,
    reps: '6-10',
    restTime: 90,
    instructions: [
      'Attach weight belt to body',
      'Grip dip bars with straight arms',
      'Lower body until elbows 90 degrees',
      'Push back to starting position'
    ],
    proTips: [
      'Elite tricep and chest builder',
      'Progress weight gradually',
      'Full range of motion required',
      'One of best pressing exercises'
    ],
    difficulty_color: 'bg-red-500'
  },
  {
    id: 'tricep-10',
    name: 'JM Press',
    muscleGroup: 'Triceps',
    difficulty: 'advanced',
    equipment: 'Barbell',
    sets: 4,
    reps: '6-8',
    restTime: 90,
    instructions: [
      'Hold barbell at neck level',
      'Press up and forward',
      'Lower bar back to neck',
      'Keep elbows slightly forward'
    ],
    proTips: [
      'Hybrid bench press and close-grip press',
      'Fantastic tricep builder',
      'Great lockout strength',
      'Unique movement pattern'
    ],
    difficulty_color: 'bg-red-500'
  },
  {
    id: 'tricep-11',
    name: 'Cable Overhead Extension',
    muscleGroup: 'Triceps',
    difficulty: 'advanced',
    equipment: 'Cable Machine',
    sets: 3,
    reps: '12-15',
    restTime: 60,
    instructions: [
      'Face away from cable machine',
      'Hold rope overhead',
      'Lower rope in front of head',
      'Extend back to starting position'
    ],
    proTips: [
      'Constant tension overhead',
      'Great stretch at bottom',
      'Single arm variations possible',
      'Advanced isolation'
    ],
    difficulty_color: 'bg-red-500'
  },
  {
    id: 'tricep-12',
    name: 'Tate Press',
    muscleGroup: 'Triceps',
    difficulty: 'advanced',
    equipment: 'Dumbbells',
    sets: 3,
    reps: '10-12',
    restTime: 60,
    instructions: [
      'Lie on bench holding dumbbells',
      'Dumbbells at chest with neutral grip',
      'Lower dumbbells beside chest',
      'Press back to starting position'
    ],
    proTips: [
      'Unique pressing angle',
      'Tricep and chest combination',
      'Requires shoulder stability',
      'Advanced dumbbell exercise'
    ],
    difficulty_color: 'bg-red-500'
  },

  // BACK - BEGINNER
  {
    id: 'back-1',
    name: 'Lat Pulldown',
    muscleGroup: 'Back',
    difficulty: 'beginner',
    equipment: 'Cable Machine',
    sets: 3,
    reps: '10-12',
    restTime: 60,
    instructions: [
      'Sit at lat pulldown machine',
      'Grip bar slightly wider than shoulders',
      'Pull bar down to chest',
      'Control return to starting position'
    ],
    proTips: [
      'Foundation back exercise',
      'Don\'t lean too far back',
      'Squeeze shoulder blades together',
      'Precursor to pull-ups'
    ],
    difficulty_color: 'bg-green-500'
  },
  {
    id: 'back-2',
    name: 'Seated Cable Row',
    muscleGroup: 'Back',
    difficulty: 'beginner',
    equipment: 'Cable Machine',
    sets: 3,
    reps: '10-12',
    restTime: 60,
    instructions: [
      'Sit at cable row machine',
      'Grip handle with both hands',
      'Row handle toward chest',
      'Control return to starting position'
    ],
    proTips: [
      'Great horizontal pulling',
      'Hits middle back',
      'Control the eccentric',
      'Posture improver'
    ],
    difficulty_color: 'bg-green-500'
  },
  {
    id: 'back-3',
    name: 'Dumbbell Row',
    muscleGroup: 'Back',
    difficulty: 'beginner',
    equipment: 'Dumbbell, Bench',
    sets: 3,
    reps: '10-12',
    restTime: 60,
    instructions: [
      'Kneel on bench with dumbbell',
      'Row dumbbell to hip',
      'Lower dumbbell back down',
      'Keep core tight'
    ],
    proTips: [
      'Single arm allows balance work',
      'Great stabilizer activation',
      'Full range of motion',
      'Builds unilateral strength'
    ],
    difficulty_color: 'bg-green-500'
  },
  {
    id: 'back-4',
    name: 'Superman',
    muscleGroup: 'Back',
    difficulty: 'beginner',
    equipment: 'Bodyweight',
    sets: 3,
    reps: '12-15',
    restTime: 45,
    instructions: [
      'Lie face down on ground',
      'Lift arms and legs simultaneously',
      'Squeeze back muscles',
      'Lower back to ground'
    ],
    proTips: [
      'Bodyweight back exercise',
      'Builds posterior chain',
      'Improves spinal extension',
      'Great for posture'
    ],
    difficulty_color: 'bg-green-500'
  },

  // BACK - INTERMEDIATE
  {
    id: 'back-5',
    name: 'Barbell Bent-Over Row',
    muscleGroup: 'Back',
    difficulty: 'intermediate',
    equipment: 'Barbell',
    sets: 4,
    reps: '8-10',
    restTime: 90,
    instructions: [
      'Deadlift bar off ground',
      'Bend at hips to 45 degrees',
      'Row bar to lower chest',
      'Lower bar back down'
    ],
    proTips: [
      'King of back exercises',
      'Builds thick back',
      'Requires stability',
      'Full body engagement'
    ],
    difficulty_color: 'bg-yellow-500'
  },
  {
    id: 'back-6',
    name: 'Pull-Up Assisted',
    muscleGroup: 'Back',
    difficulty: 'intermediate',
    equipment: 'Pull-Up Bar, Assistance Machine',
    sets: 4,
    reps: '6-10',
    restTime: 90,
    instructions: [
      'Use assistance machine',
      'Place knees on pad',
      'Pull body up to bar',
      'Lower with control'
    ],
    proTips: [
      'Gradually reduce assistance',
      'Full range of motion is key',
      'Builds pulling strength',
      'Precursor to full pull-ups'
    ],
    difficulty_color: 'bg-yellow-500'
  },
  {
    id: 'back-7',
    name: 'T-Bar Row',
    muscleGroup: 'Back',
    difficulty: 'intermediate',
    equipment: 'T-Bar Machine',
    sets: 3,
    reps: '8-12',
    restTime: 75,
    instructions: [
      'Position chest on machine',
      'Grip handles with neutral position',
      'Row bar toward chest',
      'Lower bar back down'
    ],
    proTips: [
      'Fantastic back builder',
      'Mid-back emphasis',
      'Great range of motion',
      'Builds thickness'
    ],
    difficulty_color: 'bg-yellow-500'
  },
  {
    id: 'back-8',
    name: 'Single-Arm Cable Row',
    muscleGroup: 'Back',
    difficulty: 'intermediate',
    equipment: 'Cable Machine',
    sets: 3,
    reps: '10-12',
    restTime: 60,
    instructions: [
      'Stand facing cable machine',
      'Row single handle to hip',
      'Control return to start',
      'Repeat other side'
    ],
    proTips: [
      'Unilateral strength building',
      'Corrects imbalances',
      'Great for stability',
      'Core engagement'
    ],
    difficulty_color: 'bg-yellow-500'
  },

  // BACK - ADVANCED
  {
    id: 'back-9',
    name: 'Weighted Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'advanced',
    equipment: 'Pull-Up Bar, Weight Belt',
    sets: 4,
    reps: '5-8',
    restTime: 120,
    instructions: [
      'Attach weight to belt',
      'Grip pull-up bar',
      'Pull body to bar',
      'Lower with control'
    ],
    proTips: [
      'Ultimate back builder',
      'Builds lat width',
      'Progress weight gradually',
      'Full range of motion critical'
    ],
    difficulty_color: 'bg-red-500'
  },
  {
    id: 'back-10',
    name: 'Pendlay Row',
    muscleGroup: 'Back',
    difficulty: 'advanced',
    equipment: 'Barbell',
    sets: 4,
    reps: '5-8',
    restTime: 120,
    instructions: [
      'Deadlift bar off ground',
      'Chest nearly parallel to ground',
      'Row bar to lower chest',
      'Lower bar back to ground'
    ],
    proTips: [
      'Strict form bent-over row',
      'Maximal back activation',
      'Heavy weight possible',
      'Builds incredible thickness'
    ],
    difficulty_color: 'bg-red-500'
  },
  {
    id: 'back-11',
    name: 'Chest-Supported Row',
    muscleGroup: 'Back',
    difficulty: 'advanced',
    equipment: 'Machine or Bench',
    sets: 4,
    reps: '8-10',
    restTime: 75,
    instructions: [
      'Chest supported on machine',
      'Grip handles',
      'Row toward chest',
      'Lower bar back down'
    ],
    proTips: [
      'No leg drive needed',
      'Pure back focus',
      'Can lift heavier',
      'Advanced back exercise'
    ],
    difficulty_color: 'bg-red-500'
  },
  {
    id: 'back-12',
    name: 'Deadlift',
    muscleGroup: 'Back',
    difficulty: 'advanced',
    equipment: 'Barbell',
    sets: 3,
    reps: '5-6',
    restTime: 150,
    instructions: [
      'Stand with feet hip-width apart',
      'Grip bar at shoulder width',
      'Drive through legs to stand',
      'Lower bar back to ground'
    ],
    proTips: [
      'King of all exercises',
      'Engages entire body',
      'Builds posterior chain',
      'Start light, progress slowly'
    ],
    difficulty_color: 'bg-red-500'
  },

  // LEGS - BEGINNER
  {
    id: 'leg-1',
    name: 'Bodyweight Squat',
    muscleGroup: 'Legs',
    difficulty: 'beginner',
    equipment: 'Bodyweight',
    sets: 3,
    reps: '12-15',
    restTime: 60,
    instructions: [
      'Stand with feet shoulder-width apart',
      'Squat down until thighs parallel to ground',
      'Keep chest up',
      'Stand back up'
    ],
    proTips: [
      'Foundation leg exercise',
      'Avoid knee valgus (knees caving in)',
      'Full depth is important',
      'Learn proper form before adding weight'
    ],
    difficulty_color: 'bg-green-500'
  },
  {
    id: 'leg-2',
    name: 'Lunge',
    muscleGroup: 'Legs',
    difficulty: 'beginner',
    equipment: 'Bodyweight',
    sets: 3,
    reps: '10 each',
    restTime: 60,
    instructions: [
      'Step forward with one leg',
      'Lower back knee toward ground',
      'Push back to starting position',
      'Repeat opposite leg'
    ],
    proTips: [
      'Unilateral leg development',
      'Improves balance',
      'Front knee stays over ankle',
      'Great for beginners'
    ],
    difficulty_color: 'bg-green-500'
  },
  {
    id: 'leg-3',
    name: 'Leg Press',
    muscleGroup: 'Legs',
    difficulty: 'beginner',
    equipment: 'Leg Press Machine',
    sets: 3,
    reps: '12-15',
    restTime: 60,
    instructions: [
      'Sit in leg press machine',
      'Place feet on platform',
      'Push platform away until legs extended',
      'Lower platform back with control'
    ],
    proTips: [
      'Controlled leg exercise',
      'Great quad builder',
      'Full range of motion',
      'Good for learning leg patterns'
    ],
    difficulty_color: 'bg-green-500'
  },
  {
    id: 'leg-4',
    name: 'Calf Raise',
    muscleGroup: 'Legs',
    difficulty: 'beginner',
    equipment: 'Bodyweight',
    sets: 3,
    reps: '15-20',
    restTime: 45,
    instructions: [
      'Stand with feet hip-width apart',
      'Rise up onto toes',
      'Lower back to starting position',
      'Keep legs straight'
    ],
    proTips: [
      'Isolates calf muscles',
      'High reps work well',
      'Can add weight when ready',
      'Pause at top for intensity'
    ],
    difficulty_color: 'bg-green-500'
  },

  // LEGS - INTERMEDIATE
  {
    id: 'leg-5',
    name: 'Barbell Back Squat',
    muscleGroup: 'Legs',
    difficulty: 'intermediate',
    equipment: 'Barbell',
    sets: 4,
    reps: '6-10',
    restTime: 120,
    instructions: [
      'Position bar on back',
      'Stand with feet shoulder-width apart',
      'Squat until thighs parallel',
      'Drive through heels to stand'
    ],
    proTips: [
      'King of leg exercises',
      'Builds massive legs',
      'Core engagement required',
      'Learn proper form carefully'
    ],
    difficulty_color: 'bg-yellow-500'
  },
  {
    id: 'leg-6',
    name: 'Romanian Deadlift',
    muscleGroup: 'Legs',
    difficulty: 'intermediate',
    equipment: 'Barbell or Dumbbells',
    sets: 4,
    reps: '8-10',
    restTime: 90,
    instructions: [
      'Hold bar at thigh level',
      'Hinge at hips with slight knee bend',
      'Lower bar down legs',
      'Drive hips forward to return'
    ],
    proTips: [
      'Hamstring and glute focus',
      'Feel the stretch',
      'Full range of motion',
      'Great posterior chain builder'
    ],
    difficulty_color: 'bg-yellow-500'
  },
  {
    id: 'leg-7',
    name: 'Bulgarian Split Squat',
    muscleGroup: 'Legs',
    difficulty: 'intermediate',
    equipment: 'Dumbbells, Bench',
    sets: 3,
    reps: '8-10 each',
    restTime: 75,
    instructions: [
      'Back foot elevated on bench',
      'Hold dumbbells at sides',
      'Lower front knee toward ground',
      'Push back to starting position'
    ],
    proTips: [
      'Unilateral leg development',
      'Increases stability',
      'Greater range of motion',
      'Balances leg strength'
    ],
    difficulty_color: 'bg-yellow-500'
  },
  {
    id: 'leg-8',
    name: 'Leg Curl',
    muscleGroup: 'Legs',
    difficulty: 'intermediate',
    equipment: 'Leg Curl Machine',
    sets: 3,
    reps: '10-12',
    restTime: 60,
    instructions: [
      'Lie on leg curl machine',
      'Grip handles for stability',
      'Curl legs toward glutes',
      'Lower legs back down'
    ],
    proTips: [
      'Isolated hamstring work',
      'Full contraction important',
      'Can vary foot position',
      'Great hamstring finisher'
    ],
    difficulty_color: 'bg-yellow-500'
  },

  // LEGS - ADVANCED
  {
    id: 'leg-9',
    name: 'Front Squat',
    muscleGroup: 'Legs',
    difficulty: 'advanced',
    equipment: 'Barbell',
    sets: 4,
    reps: '5-8',
    restTime: 120,
    instructions: [
      'Position bar in front on shoulders',
      'Stand with feet shoulder-width apart',
      'Squat until thighs parallel',
      'Drive through heels to stand'
    ],
    proTips: [
      'Quad dominant squat',
      'Requires shoulder mobility',
      'Upright torso position',
      'Advanced leg exercise'
    ],
    difficulty_color: 'bg-red-500'
  },
  {
    id: 'leg-10',
    name: 'Barbell Hip Thrust',
    muscleGroup: 'Legs',
    difficulty: 'advanced',
    equipment: 'Barbell, Bench',
    sets: 4,
    reps: '8-10',
    restTime: 90,
    instructions: [
      'Upper back on bench',
      'Bar positioned on hips',
      'Drive through heels to lift hips',
      'Squeeze glutes at top'
    ],
    proTips: [
      'Ultimate glute builder',
      'Pause at top for squeeze',
      'Drive through heels',
      'Builds posterior chain strength'
    ],
    difficulty_color: 'bg-red-500'
  },
  {
    id: 'leg-11',
    name: 'Pistol Squat',
    muscleGroup: 'Legs',
    difficulty: 'advanced',
    equipment: 'Bodyweight',
    sets: 3,
    reps: '5-8 each',
    restTime: 90,
    instructions: [
      'Stand on one leg',
      'Other leg extended forward',
      'Squat down on single leg',
      'Maintain balance throughout'
    ],
    proTips: [
      'Elite bodyweight leg exercise',
      'Requires significant strength',
      'Build towards using bench',
      'Incredible balance challenge'
    ],
    difficulty_color: 'bg-red-500'
  },
  {
    id: 'leg-12',
    name: 'Hack Squat',
    muscleGroup: 'Legs',
    difficulty: 'advanced',
    equipment: 'Hack Squat Machine',
    sets: 4,
    reps: '8-10',
    restTime: 90,
    instructions: [
      'Position back on hack squat machine',
      'Feet shoulder-width apart',
      'Lower machine down until legs bent 90 degrees',
      'Drive through heels to stand'
    ],
    proTips: [
      'Intense quad builder',
      'Stable movement pattern',
      'Can lift heavy',
      'Great quad development'
    ],
    difficulty_color: 'bg-red-500'
  }
]