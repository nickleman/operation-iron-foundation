import { phase1Workouts } from "./phase-1";
import { phase2Workouts } from "./phase-2";
import { phase3Workouts } from "./phase-3";

export interface WorkoutCatalogEntry {
    slug: string;
    title: string;
    phase: number;
    week: number;
    day: number;
}

export const workoutCatalog: WorkoutCatalogEntry[] = [
    ...phase1Workouts.map((workout) => ({
        slug: workout.slug,
        title: workout.title,
        phase: workout.phase,
        week: workout.week,
        day: workout.day,
    })),
    ...phase2Workouts.map((workout) => ({
        slug: workout.slug,
        title: workout.title,
        phase: workout.phase,
        week: workout.week,
        day: workout.day,
    })),
    ...phase3Workouts.map((workout) => ({
        slug: workout.slug,
        title: workout.title,
        phase: workout.phase,
        week: workout.week,
        day: workout.day,
    })),
];

export function getWorkoutBySlug(
    slug: string
): WorkoutCatalogEntry | undefined {
    return workoutCatalog.find(
        (workout) => workout.slug === slug
    );
}
