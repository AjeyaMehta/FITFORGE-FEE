export const exerciseData = {
  Chest: [
    {
      name: 'Barbell Bench Press',
      tip: 'Keep shoulder blades pinned back throughout.',
      sets: { beginner: '3x10', moderate: '4x8', high: '5x5' },
    },
    {
      name: 'Incline Dumbbell Press',
      tip: '45° bench targets upper chest fibers.',
      sets: { beginner: '2x12', moderate: '3x10', high: '4x8' },
    },
    {
      name: 'Cable Flys',
      tip: 'Slight elbow bend, squeeze at the center.',
      sets: { beginner: '2x15', moderate: '3x12', high: '4x10' },
    },
    {
      name: 'Push-Ups',
      tip: 'Great finisher for chest and core stability.',
      sets: { beginner: '3x8', moderate: '3xFailure', high: '4xFailure' },
    },
  ],
  Back: [
    {
      name: 'Deadlift',
      tip: 'Brace your core hard before every pull.',
      sets: { beginner: '3x6', moderate: '4x5', high: '5x3' },
    },
    {
      name: 'Pull-Ups',
      tip: 'Full dead hang at the bottom of each rep.',
      sets: { beginner: '3x5 (assisted OK)', moderate: '4x8', high: '5x10' },
    },
    {
      name: 'Barbell Rows',
      tip: 'Pull to the lower ribs, not the neck.',
      sets: { beginner: '3x10', moderate: '4x10', high: '4x6' },
    },
    {
      name: 'Lat Pulldown',
      tip: 'Lead with the elbows, not the hands.',
      sets: { beginner: '2x12', moderate: '3x12', high: '4x10' },
    },
  ],
  Legs: [
    {
      name: 'Back Squat',
      tip: 'Drive knees out in line with your toes.',
      sets: { beginner: '3x8', moderate: '4x6', high: '5x4' },
    },
    {
      name: 'Romanian Deadlift',
      tip: 'Hinge at the hips, keep the bar close.',
      sets: { beginner: '2x12', moderate: '3x10', high: '4x8' },
    },
    {
      name: 'Walking Lunges',
      tip: 'Control the descent.',
      sets: { beginner: '2x10/leg', moderate: '3x12/leg', high: '4x12/leg' },
    },
    {
      name: 'Leg Press',
      tip: 'Do not lock knees at the top.',
      sets: { beginner: '2x15', moderate: '3x12', high: '4x10' },
    },
  ],
  Shoulders: [
    {
      name: 'Overhead Press',
      tip: 'Squeeze glutes to keep ribs down.',
      sets: { beginner: '3x8', moderate: '4x6', high: '5x4' },
    },
    {
      name: 'Lateral Raises',
      tip: 'Lead with elbows.',
      sets: { beginner: '2x12', moderate: '3x15', high: '4x12' },
    },
    {
      name: 'Face Pulls',
      tip: 'Pull to the forehead.',
      sets: { beginner: '2x12', moderate: '3x15', high: '4x15' },
    },
    {
      name: 'Rear Delt Fly',
      tip: 'Control the eccentric.',
      sets: { beginner: '2x12', moderate: '3x12', high: '4x10' },
    },
  ],
  Arms: [
    {
      name: 'Barbell Curl',
      tip: 'No swinging — isolate the biceps.',
      sets: { beginner: '2x12', moderate: '3x10', high: '4x8' },
    },
    {
      name: 'Skull Crushers',
      tip: 'Keep elbows fixed.',
      sets: { beginner: '2x12', moderate: '3x10', high: '4x8' },
    },
    {
      name: 'Hammer Curl',
      tip: 'Targets arm thickness.',
      sets: { beginner: '2x12', moderate: '3x12', high: '4x10' },
    },
    {
      name: 'Tricep Rope Pushdown',
      tip: 'Split rope at full extension.',
      sets: { beginner: '2x15', moderate: '3x15', high: '4x12' },
    },
  ],
  Abs: [
    {
      name: 'Hanging Leg Raise',
      tip: 'Avoid swinging.',
      sets: { beginner: '2x8', moderate: '3x12', high: '4x15' },
    },
    {
      name: 'Cable Crunch',
      tip: 'Round the spine.',
      sets: { beginner: '2x12', moderate: '3x15', high: '4x15' },
    },
    {
      name: 'Plank',
      tip: 'Keep hips level.',
      sets: { beginner: '3x20s', moderate: '3x45s', high: '4x60s' },
    },
    {
      name: 'Russian Twist',
      tip: 'Rotate from the torso.',
      sets: { beginner: '2x16', moderate: '3x20', high: '4x24' },
    },
  ],
  Cardio: [
    {
      name: 'Incline Treadmill Walk',
      tip: '12% incline, steady heart rate.',
      sets: { beginner: '15min', moderate: '20min', high: '30min' },
    },
    {
      name: 'Rowing Machine Intervals',
      tip: 'Legs-back-arms drive.',
      sets: { beginner: '5x200m', moderate: '8x250m', high: '10x300m' },
    },
    {
      name: 'Jump Rope',
      tip: 'Stay on balls of your feet.',
      sets: { beginner: '3x1min', moderate: '5x2min', high: '8x2min' },
    },
    {
      name: 'Assault Bike Sprints',
      tip: 'All-out effort.',
      sets: { beginner: '6x15s', moderate: '10x20s', high: '12x30s' },
    },
  ],
}

export const exerciseCount = Object.values(exerciseData).reduce(
  (total, group) => total + group.length,
  0
)

const recoveryActivities = [
  {
    name: 'Light Incline Walk',
    tip: 'Start on a flat surface. Add a gentle incline and keep a pace that lets you talk comfortably.',
    sets: { beginner: '5 min', moderate: '8 min', high: '10 min' },
  },
  {
    name: 'Foam Rolling',
    tip: 'Roll slowly over your calves and thighs with light pressure. Avoid joints and painful spots.',
    sets: { beginner: '2 min', moderate: '3 min', high: '4 min' },
  },
  {
    name: 'Mobility Flow',
    tip: 'Alternate shoulder circles, gentle hip circles and ankle rolls. Move slowly in both directions.',
    sets: { beginner: '3 min', moderate: '4 min', high: '5 min' },
  },
  {
    name: 'Stretching Circuit',
    tip: 'Stretch your calves, thighs and shoulders on both sides. Breathe steadily and keep each stretch gentle.',
    sets: { beginner: '3 min', moderate: '4 min', high: '5 min' },
  },
]

export const routine = {
  Monday: {
    focus: 'Chest & Triceps',
    exercises: ['Barbell Bench Press', 'Incline Dumbbell Press', 'Cable Flys', 'Skull Crushers', 'Tricep Rope Pushdown'],
  },
  Tuesday: {
    focus: 'Back & Biceps',
    exercises: ['Deadlift', 'Pull-Ups', 'Barbell Rows', 'Barbell Curl', 'Hammer Curl'],
  },
  Wednesday: {
    focus: 'Leg Day',
    exercises: ['Back Squat', 'Romanian Deadlift', 'Walking Lunges', 'Leg Press'],
  },
  Thursday: {
    focus: 'Shoulders & Abs',
    exercises: ['Overhead Press', 'Lateral Raises', 'Face Pulls', 'Hanging Leg Raise', 'Plank'],
  },
  Friday: {
    focus: 'Full Body + Cardio',
    exercises: ['Deadlift', 'Push-Ups', 'Walking Lunges', 'Assault Bike Sprints'],
  },
  Saturday: {
    focus: 'Active Recovery',
    exercises: recoveryActivities.map((activity) => activity.name),
  },
  Sunday: {
    focus: 'Rest Day',
    exercises: ['Full rest — hydrate, sleep 8hrs, eat at maintenance.'],
  },
}

export const exercisesByName = {}
for (const group of [...Object.values(exerciseData), recoveryActivities]) {
  for (const exercise of group) {
    exercisesByName[exercise.name] = exercise
  }
}
