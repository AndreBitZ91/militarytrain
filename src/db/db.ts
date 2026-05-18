import Dexie, { Table } from 'dexie';

export interface Client {
  id?: number;
  name: string;
  age: number;
  gender: string;
  contact: string;
  militaryRank: string;
  goals: string;
  injuryHistory: string;
  createdAt: string;
}

export interface Evaluation {
  id?: number;
  clientId: number;
  date: string;

  // Physical Tests
  pushups: number;
  pullups: number;
  airSquats: number;
  plank: number; // in seconds
  burpees: number;
  run: number; // in seconds

  // Body Composition
  weight: number;
  height: number;
  bodyFat: number;
  skeletalMuscle: number;
  visceralFat: number;
  waterPercent: number;
  metabolism: number;

  // Results
  calculatedRank: string;
  weakPoints: string;
  recommendedPlan: string;
}

export interface Exercise {
  id?: number;
  name: string;
  description: string;
  targetMuscleGroup: string;
  category: 'UPPER BODY PUSH' | 'UPPER BODY PULL' | 'LOWER BODY' | 'CORE' | 'CARDIO' | 'FULL BODY';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  videoUrl?: string;
}

export interface WorkoutTemplate {
  id?: number;
  name: string;
  type: string; // AMRAP, EMOM, Full Body Circuit
  estimatedDuration: number;
}

export interface WorkoutExercise {
  id?: number;
  workoutId: number;
  exerciseId: number;
  sets: number;
  reps: number;
  restSeconds: number;
  load: number;
  order: number;
}

export interface ClientWorkout {
  id?: number;
  clientId: number;
  workoutTemplateId: number;
  assignedDate: string;
  completedDate?: string;
  completionRate?: number;
}

export class MilitaryFitnessDB extends Dexie {
  clients!: Table<Client, number>;
  evaluations!: Table<Evaluation, number>;
  exercises!: Table<Exercise, number>;
  workoutTemplates!: Table<WorkoutTemplate, number>;
  workoutExercises!: Table<WorkoutExercise, number>;
  clientWorkouts!: Table<ClientWorkout, number>;

  constructor() {
    super('MilitaryFitnessDB');
    this.version(2).stores({
      clients: '++id, name, militaryRank, createdAt', // Added createdAt to the index
      evaluations: '++id, clientId, date',
      exercises: '++id, name, category',
      workoutTemplates: '++id, name, type',
      workoutExercises: '++id, workoutId, exerciseId',
      clientWorkouts: '++id, clientId, workoutTemplateId, assignedDate'
    });
  }
}

export const db = new MilitaryFitnessDB();

// Seed initial exercises if DB is empty
export async function seedExercises() {
  if (process.env.NODE_ENV === 'test') return;
  try {
    const count = await db.exercises.count();
    if (count === 0) {
      await db.exercises.bulkAdd([
        { name: 'Push-ups', description: 'Standard military push-up', targetMuscleGroup: 'Chest/Triceps', category: 'UPPER BODY PUSH', difficulty: 'Beginner' },
        { name: 'Pull-ups', description: 'Dead hang pull-up', targetMuscleGroup: 'Back/Biceps', category: 'UPPER BODY PULL', difficulty: 'Intermediate' },
        { name: 'Air Squats', description: 'Below parallel bodyweight squat', targetMuscleGroup: 'Legs', category: 'LOWER BODY', difficulty: 'Beginner' },
        { name: 'Plank', description: 'Forearm plank, tight core', targetMuscleGroup: 'Abs', category: 'CORE', difficulty: 'Beginner' },
        { name: 'Burpees', description: 'Chest to deck burpee', targetMuscleGroup: 'Full Body', category: 'FULL BODY', difficulty: 'Intermediate' },
        { name: 'Ruck March', description: 'Weighted march', targetMuscleGroup: 'Legs/Back', category: 'CARDIO', difficulty: 'Advanced' },
      ]);
    }
  } catch (e) {
    console.error("Failed to seed db:", e);
  }
}
