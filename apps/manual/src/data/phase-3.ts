import type { Workout } from "./training-types";

export const phase3Workouts: Workout[] = [
    /*
     * ==========================================================================
     * WEEK 1 — CALIBRATE
     *
     * Workloads are derived from the recorded Phase 2 assessment. New movements
     * are introduced at low volume.
     * ==========================================================================
     */

    {
        slug: "phase-3-week-1-day-1",
        phase: 3,
        week: 1,
        day: 1,

        title: "Strength-Endurance I",
        mission:
            "Establish the Phase 3 full-body workload at a level derived from your Phase 2 assessment, and introduce the hip hinge at low volume.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Air Squat", reps: 10 },
            { name: "Standing Hip Hinge", reps: 8 },
            { name: "Bird Dog", reps: 6, note: "Three per side." }
        ],

        blocks: [
            {
                name: "Full Body Strength-Endurance",
                rounds: 3,
                restBetweenRounds: 60,
                exercises: [
                    {
                        exercise: "push-up",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 30,
                        note: "Stop before technical failure.",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            exercise: "push-up",
                            percent: 40,
                            min: 3
                        }
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 30,
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            exercise: "air-squat",
                            percent: 25,
                            min: 8
                        }
                    },
                    {
                        exercise: "hip-hinge",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        rest: 30,
                        note: "New movement. Prioritise a flat back over depth."
                    },
                    {
                        exercise: "inverted-row",
                        type: "fixed",
                        sets: 1,
                        target: 3,
                        unit: "reps",
                        rest: 30,
                        note: "Use only a stable load-bearing support.",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            exercise: "inverted-row",
                            percent: 40,
                            min: 3
                        }
                    },
                    {
                        exercise: "plank",
                        type: "fixed",
                        sets: 1,
                        target: 25,
                        unit: "seconds",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            exercise: "plank",
                            percent: 35,
                            min: 20,
                            round: 5
                        }
                    }
                ],
                note:
                    "These targets are calculated from your recorded Phase 2 assessment. Establish a repeatable pace; the final round should remain technically sound."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 2,
                unit: "minutes",
                note: "Allow breathing and effort to settle gradually."
            }
        ],

        supplemental: {
            name: "Hip Hinge Technique",
            duration: 10,
            description:
                "Optional low-fatigue technique practice for the new hinge pattern. Accumulate clean repetitions without approaching failure.",
            exercises: [
                {
                    exercise: "hip-hinge",
                    type: "optional",
                    sets: 3,
                    target: 8,
                    unit: "reps",
                    rest: 45,
                    note: "Move the hips, not the waist. Stop if the lower back rounds."
                }
            ]
        },

        coachTips: [
            "Your targets are scaled from your Phase 2 assessment, so they start where you actually are.",
            "The hip hinge is new. Learn the pattern this week rather than chasing repetitions.",
            "Keep transitions deliberate so the circuit does not become an uncontrolled conditioning test."
        ],

        notes:
            "This session establishes the Phase 3 strength-endurance baseline and introduces the hinge pattern."
    },

    {
        slug: "phase-3-week-1-day-2",
        phase: 3,
        week: 1,
        day: 2,

        title: "Lower Body + Durability I",
        mission:
            "Build lower-body capacity and begin the durability work — unilateral strength, lower leg, and sustained isometric holds — that supports rising weekly volume.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Air Squat", reps: 10 },
            { name: "Standing Hip Hinge", reps: 8 },
            { name: "Glute Bridge", reps: 10 },
            { name: "Calf Raise", reps: 10 }
        ],

        blocks: [
            {
                name: "Lower Body + Durability",
                rounds: 3,
                restBetweenRounds: 60,
                exercises: [
                    {
                        exercise: "hip-hinge",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        rest: 30
                    },
                    {
                        exercise: "split-squat",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 30,
                        note: "Five per leg. Complete one side before changing."
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 30,
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            exercise: "air-squat",
                            percent: 25,
                            min: 8
                        }
                    },
                    {
                        exercise: "calf-raise",
                        type: "fixed",
                        sets: 1,
                        target: 12,
                        unit: "reps",
                        rest: 30,
                        note: "Control the lowering phase."
                    },
                    {
                        exercise: "wall-sit",
                        type: "fixed",
                        sets: 1,
                        target: 20,
                        unit: "seconds",
                        note: "End the hold when position begins to slide."
                    }
                ],
                note:
                    "Three new movements appear here. Establish the patterns before the volume rises in later weeks."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 2,
                unit: "minutes"
            }
        ],

        supplemental: {
            name: "Lower Leg Durability",
            duration: 10,
            description:
                "Optional low-fatigue work for the ankles and calves. This is the tissue most affected by rising training volume.",
            exercises: [
                {
                    exercise: "calf-raise",
                    type: "optional",
                    sets: 3,
                    target: 12,
                    unit: "reps",
                    rest: 45,
                    note: "Slow and even. Do not bounce."
                }
            ]
        },

        coachTips: [
            "Split squats will expose a stronger and a weaker side. Train both to the weaker side's quality.",
            "The wall sit is measured by position, not by the clock.",
            "Calf work looks trivial and is the main defence against volume-related complaints later in the phase."
        ],

        notes:
            "This session introduces the unilateral, lower-leg, and sustained isometric durability work that runs through Phase 3."
    },

    {
        slug: "phase-3-week-1-day-3",
        phase: 3,
        week: 1,
        day: 3,

        title: "Recovery & Mobility I",
        mission:
            "Recover from the opening Phase 3 workload while maintaining easy movement and controlled trunk mobility.",

        type: "recovery",
        duration: 30,

        warmup: [
            { name: "Easy Walking", duration: 5, unit: "minutes" }
        ],

        blocks: [
            {
                name: "Easy Movement",
                rounds: 2,
                restBetweenRounds: 30,
                exercises: [
                    {
                        exercise: "bird-dog",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        note: "Three per side. Move slowly."
                    },
                    {
                        exercise: "dead-bug",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        note: "Three per side. Stop before fatigue changes control."
                    },
                    {
                        exercise: "hip-hinge",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        note: "Easy repetitions for pattern practice, not training effect."
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps"
                    }
                ],
                note:
                    "Keep this session easy. Recovery is the training objective today."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 10, unit: "minutes" },
            { name: "Controlled Breathing", duration: 3, unit: "minutes" }
        ],

        supplemental: {
            name: "Recovery Walk",
            duration: 10,
            description:
                "Optional easy walking at a conversational pace. Do not turn this into conditioning work.",
            exercises: []
        },

        coachTips: [
            "You should finish this session feeling better, not more fatigued.",
            "Use the easy hinge repetitions to reinforce the pattern while you are fresh.",
            "If fatigue is unusually high, walk and recover instead of completing the movement circuit."
        ]
    },

    {
        slug: "phase-3-week-1-day-4",
        phase: 3,
        week: 1,
        day: 4,

        title: "Upper Body + Trunk Durability I",
        mission:
            "Develop upper-body pushing and pulling capacity alongside direct shoulder and trunk durability work.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Incline Push-Up", reps: 6 },
            { name: "Bird Dog", reps: 6, note: "Three per side." },
            { name: "Dead Bug", reps: 6, note: "Three per side." }
        ],

        blocks: [
            {
                name: "Upper Body + Trunk Durability",
                rounds: 3,
                restBetweenRounds: 60,
                exercises: [
                    {
                        exercise: "push-up",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 30,
                        note: "Use incline push-ups if technique deteriorates.",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            exercise: "push-up",
                            percent: 40,
                            min: 3
                        }
                    },
                    {
                        exercise: "inverted-row",
                        type: "fixed",
                        sets: 1,
                        target: 3,
                        unit: "reps",
                        rest: 30,
                        note: "Use only a stable load-bearing support.",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            exercise: "inverted-row",
                            percent: 40,
                            min: 3
                        }
                    },
                    {
                        exercise: "scapular-pull",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        rest: 30,
                        note: "New movement. Keep the arms straight throughout."
                    },
                    {
                        exercise: "plank",
                        type: "fixed",
                        sets: 1,
                        target: 25,
                        unit: "seconds",
                        rest: 30,
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            exercise: "plank",
                            percent: 35,
                            min: 20,
                            round: 5
                        }
                    },
                    {
                        exercise: "side-plank",
                        type: "fixed",
                        sets: 1,
                        target: 20,
                        unit: "seconds",
                        note: "Twenty seconds per side."
                    }
                ],
                note:
                    "Pushing and pulling targets are calculated from your Phase 2 assessment. The scapular pull is new and deliberately short-range."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 2,
                unit: "minutes"
            }
        ],

        supplemental: {
            name: "Shoulder Durability",
            duration: 10,
            description:
                "Optional low-fatigue shoulder work. Short range, controlled, and well short of failure.",
            exercises: [
                {
                    exercise: "scapular-pull",
                    type: "optional",
                    sets: 3,
                    target: 6,
                    unit: "reps",
                    rest: 45,
                    note: "Use only a stable load-bearing support. Do not improvise with unstable furniture."
                }
            ]
        },

        coachTips: [
            "The scapular pull is a short movement. If your elbows bend, it has become a row.",
            "Shoulder durability work is what allows pulling volume to rise safely later in the phase.",
            "Switch to incline push-ups before technique breaks down, not after."
        ],

        notes:
            "This session pairs scaled pushing and pulling work with direct scapular and trunk durability training."
    },

    {
        slug: "phase-3-week-1-day-5",
        phase: 3,
        week: 1,
        day: 5,

        title: "Work Capacity I",
        mission:
            "Begin the Phase 3 work-capacity progression with a six-minute continuous circuit, establishing a sustainable pace.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 3, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Air Squat", reps: 10 },
            { name: "Incline Push-Up", reps: 6 },
            { name: "Mountain Climber", reps: 10, note: "Five per side." }
        ],

        blocks: [
            {
                name: "Work Capacity",
                duration: 6,
                exercises: [
                    {
                        exercise: "push-up",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 0
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 0
                    },
                    {
                        exercise: "squat-thrust",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        rest: 0,
                        note: "New movement. Step the feet rather than hopping if needed."
                    },
                    {
                        exercise: "mountain-climber",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 0,
                        note: "Five per side. Maintain controlled hip position."
                    }
                ],
                note:
                    "For six minutes, repeat 5 push-ups, 10 air squats, 6 squat thrusts, and 10 mountain climbers. Pace sustainable quality work rather than sprinting. This circuit grows to twelve minutes by the Phase 3 assessment."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 5, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 3,
                unit: "minutes",
                note: "Allow effort and breathing to settle gradually."
            }
        ],

        coachTips: [
            "Find a pace you could hold for twelve minutes, then hold it for six.",
            "Record how many rounds you complete so later sessions have something to compare against.",
            "Movement quality decides when to slow down, not breathing rate alone."
        ],

        notes:
            "Work-capacity sessions progress 6, 7, 9, and 10 minutes across Phase 3, building toward the 12-minute assessment circuit."
    },

    /*
     * ==========================================================================
     * WEEK 2 — ACCUMULATE
     *
     * Weekly percentages increase and volume continues to build on the
     * patterns already established in week one.
     * ==========================================================================
     */

    {
        slug: "phase-3-week-2-day-1",
        phase: 3,
        week: 2,
        day: 1,

        title: "Strength-Endurance II",
        mission:
            "Increase the Phase 3 full-body workload against a higher share of your Phase 2 assessment, while continuing to build the hip hinge pattern.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Air Squat", reps: 10 },
            { name: "Standing Hip Hinge", reps: 8 },
            { name: "Bird Dog", reps: 6, note: "Three per side." }
        ],

        blocks: [
            {
                name: "Full Body Strength-Endurance",
                rounds: 3,
                restBetweenRounds: 60,
                exercises: [
                    {
                        exercise: "push-up",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 30,
                        note: "Stop before technical failure.",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            exercise: "push-up",
                            percent: 44,
                            min: 3
                        }
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 30,
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            exercise: "air-squat",
                            percent: 28,
                            min: 8
                        }
                    },
                    {
                        exercise: "hip-hinge",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 30,
                        note: "Maintain a flat back through the full range."
                    },
                    {
                        exercise: "inverted-row",
                        type: "fixed",
                        sets: 1,
                        target: 3,
                        unit: "reps",
                        rest: 30,
                        note: "Use only a stable load-bearing support.",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            exercise: "inverted-row",
                            percent: 44,
                            min: 3
                        }
                    },
                    {
                        exercise: "plank",
                        type: "fixed",
                        sets: 1,
                        target: 25,
                        unit: "seconds",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            exercise: "plank",
                            percent: 40,
                            min: 20,
                            round: 5
                        }
                    }
                ],
                note:
                    "These targets are calculated from your recorded Phase 2 assessment, now at a higher share than week one. Hold the same repeatable pace across all three rounds."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 2,
                unit: "minutes",
                note: "Allow breathing and effort to settle gradually."
            }
        ],

        supplemental: {
            name: "Hip Hinge Technique",
            duration: 10,
            description:
                "Optional low-fatigue technique practice for the hinge pattern. Accumulate clean repetitions without approaching failure.",
            exercises: [
                {
                    exercise: "hip-hinge",
                    type: "optional",
                    sets: 3,
                    target: 10,
                    unit: "reps",
                    rest: 45,
                    note: "Move the hips, not the waist. Stop if the lower back rounds."
                }
            ]
        },

        coachTips: [
            "Your targets continue to scale from your Phase 2 assessment, now at a higher percentage than week one.",
            "The hip hinge pattern should feel familiar; focus on bracing and depth as the load rises.",
            "Keep transitions deliberate so the circuit does not become an uncontrolled conditioning test."
        ],

        notes:
            "This session increases the Phase 3 strength-endurance workload while continuing to build the hinge pattern."
    },

    {
        slug: "phase-3-week-2-day-2",
        phase: 3,
        week: 2,
        day: 2,

        title: "Lower Body + Durability II",
        mission:
            "Continue building lower-body capacity and the durability work — unilateral strength, lower leg, and sustained isometric holds — that supports rising weekly volume.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Air Squat", reps: 10 },
            { name: "Standing Hip Hinge", reps: 8 },
            { name: "Glute Bridge", reps: 10 },
            { name: "Calf Raise", reps: 10 }
        ],

        blocks: [
            {
                name: "Lower Body + Durability",
                rounds: 3,
                restBetweenRounds: 60,
                exercises: [
                    {
                        exercise: "hip-hinge",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 30
                    },
                    {
                        exercise: "split-squat",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        rest: 30,
                        note: "Six per leg. Complete one side before changing."
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 30,
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            exercise: "air-squat",
                            percent: 28,
                            min: 8
                        }
                    },
                    {
                        exercise: "calf-raise",
                        type: "fixed",
                        sets: 1,
                        target: 15,
                        unit: "reps",
                        rest: 30,
                        note: "Control the lowering phase."
                    },
                    {
                        exercise: "wall-sit",
                        type: "fixed",
                        sets: 1,
                        target: 25,
                        unit: "seconds",
                        note: "End the hold when position begins to slide."
                    }
                ],
                note:
                    "Volume increases on the patterns established in week one. Hold form as the hinge, split squat, and wall sit all carry more work."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 2,
                unit: "minutes"
            }
        ],

        supplemental: {
            name: "Lower Leg Durability",
            duration: 10,
            description:
                "Optional low-fatigue work for the ankles and calves. This is the tissue most affected by rising training volume.",
            exercises: [
                {
                    exercise: "calf-raise",
                    type: "optional",
                    sets: 3,
                    target: 15,
                    unit: "reps",
                    rest: 45,
                    note: "Slow and even. Do not bounce."
                }
            ]
        },

        coachTips: [
            "Split squats continue to expose a stronger and a weaker side. Keep training both to the weaker side's quality.",
            "The wall sit is measured by position, not by the clock.",
            "Calf work remains the main defence against volume-related complaints as the phase progresses."
        ],

        notes:
            "This session increases the unilateral, lower-leg, and sustained isometric durability work introduced in week one."
    },

    {
        slug: "phase-3-week-2-day-3",
        phase: 3,
        week: 2,
        day: 3,

        title: "Recovery & Mobility II",
        mission:
            "Recover from this week's Phase 3 workload while maintaining easy movement and controlled trunk mobility.",

        type: "recovery",
        duration: 30,

        warmup: [
            { name: "Easy Walking", duration: 5, unit: "minutes" }
        ],

        blocks: [
            {
                name: "Easy Movement",
                rounds: 2,
                restBetweenRounds: 30,
                exercises: [
                    {
                        exercise: "bird-dog",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        note: "Three per side. Move slowly."
                    },
                    {
                        exercise: "dead-bug",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        note: "Three per side. Stop before fatigue changes control."
                    },
                    {
                        exercise: "hip-hinge",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        note: "Easy repetitions for pattern practice, not training effect."
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps"
                    }
                ],
                note:
                    "Keep this session easy. Recovery is the training objective today."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 10, unit: "minutes" },
            { name: "Controlled Breathing", duration: 3, unit: "minutes" }
        ],

        supplemental: {
            name: "Recovery Walk",
            duration: 10,
            description:
                "Optional easy walking at a conversational pace. Do not turn this into conditioning work.",
            exercises: []
        },

        coachTips: [
            "You should finish this session feeling better, not more fatigued.",
            "Use the easy hinge repetitions to reinforce the pattern while you are fresh.",
            "If fatigue is unusually high, walk and recover instead of completing the movement circuit."
        ]
    },

    {
        slug: "phase-3-week-2-day-4",
        phase: 3,
        week: 2,
        day: 4,

        title: "Upper Body + Trunk Durability II",
        mission:
            "Continue developing upper-body pushing and pulling capacity alongside direct shoulder and trunk durability work.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Incline Push-Up", reps: 6 },
            { name: "Bird Dog", reps: 6, note: "Three per side." },
            { name: "Dead Bug", reps: 6, note: "Three per side." }
        ],

        blocks: [
            {
                name: "Upper Body + Trunk Durability",
                rounds: 3,
                restBetweenRounds: 60,
                exercises: [
                    {
                        exercise: "push-up",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 30,
                        note: "Use incline push-ups if technique deteriorates.",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            exercise: "push-up",
                            percent: 44,
                            min: 3
                        }
                    },
                    {
                        exercise: "inverted-row",
                        type: "fixed",
                        sets: 1,
                        target: 3,
                        unit: "reps",
                        rest: 30,
                        note: "Use only a stable load-bearing support.",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            exercise: "inverted-row",
                            percent: 44,
                            min: 3
                        }
                    },
                    {
                        exercise: "scapular-pull",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        rest: 30,
                        note: "Keep the arms straight throughout."
                    },
                    {
                        exercise: "plank",
                        type: "fixed",
                        sets: 1,
                        target: 25,
                        unit: "seconds",
                        rest: 30,
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            exercise: "plank",
                            percent: 40,
                            min: 20,
                            round: 5
                        }
                    },
                    {
                        exercise: "side-plank",
                        type: "fixed",
                        sets: 1,
                        target: 20,
                        unit: "seconds",
                        note: "Twenty seconds per side."
                    }
                ],
                note:
                    "Pushing and pulling targets are calculated from your Phase 2 assessment, now at a higher share than week one."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 2,
                unit: "minutes"
            }
        ],

        supplemental: {
            name: "Shoulder Durability",
            duration: 10,
            description:
                "Optional low-fatigue shoulder work. Short range, controlled, and well short of failure.",
            exercises: [
                {
                    exercise: "scapular-pull",
                    type: "optional",
                    sets: 3,
                    target: 8,
                    unit: "reps",
                    rest: 45,
                    note: "Use only a stable load-bearing support. Do not improvise with unstable furniture."
                }
            ]
        },

        coachTips: [
            "The scapular pull should now feel familiar. If your elbows bend, it has become a row.",
            "Shoulder durability work is what allows pulling volume to rise safely later in the phase.",
            "Switch to incline push-ups before technique breaks down, not after."
        ],

        notes:
            "This session increases scaled pushing and pulling work alongside direct scapular and trunk durability training."
    },

    {
        slug: "phase-3-week-2-day-5",
        phase: 3,
        week: 2,
        day: 5,

        title: "Work Capacity II",
        mission:
            "Continue the Phase 3 work-capacity progression with a seven-minute continuous circuit, extending the pace established in week one.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 3, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Air Squat", reps: 10 },
            { name: "Incline Push-Up", reps: 6 },
            { name: "Mountain Climber", reps: 10, note: "Five per side." }
        ],

        blocks: [
            {
                name: "Work Capacity",
                duration: 7,
                exercises: [
                    {
                        exercise: "push-up",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 0
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 0
                    },
                    {
                        exercise: "squat-thrust",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        rest: 0,
                        note: "Step the feet rather than hopping if needed."
                    },
                    {
                        exercise: "mountain-climber",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 0,
                        note: "Five per side. Maintain controlled hip position."
                    }
                ],
                note:
                    "For seven minutes, repeat 5 push-ups, 10 air squats, 8 squat thrusts, and 10 mountain climbers. Pace sustainable quality work rather than sprinting. This circuit grows to twelve minutes by the Phase 3 assessment."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 5, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 3,
                unit: "minutes",
                note: "Allow effort and breathing to settle gradually."
            }
        ],

        coachTips: [
            "Find a pace you could hold for twelve minutes, then hold it for seven.",
            "Record how many rounds you complete so later sessions have something to compare against.",
            "Movement quality decides when to slow down, not breathing rate alone."
        ],

        notes:
            "Work-capacity sessions progress 6, 7, 9, and 10 minutes across Phase 3, building toward the 12-minute assessment circuit."
    },

    /*
     * ==========================================================================
     * WEEK 3 — CHECKPOINT
     *
     * Volume dips slightly below week two so the mid-phase checkpoint is
     * measured on fresh legs. Day 5 is a measurement session, not training.
     * ==========================================================================
     */

    {
        slug: "phase-3-week-3-day-1",
        phase: 3,
        week: 3,
        day: 1,

        title: "Strength-Endurance III",
        mission:
            "Hold the Phase 3 full-body workload at a level derived from your Phase 2 assessment, easing slightly ahead of this week's checkpoint.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Air Squat", reps: 10 },
            { name: "Standing Hip Hinge", reps: 8 },
            { name: "Bird Dog", reps: 6, note: "Three per side." }
        ],

        blocks: [
            {
                name: "Full Body Strength-Endurance",
                rounds: 3,
                restBetweenRounds: 60,
                exercises: [
                    {
                        exercise: "push-up",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 30,
                        note: "Stop before technical failure.",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            exercise: "push-up",
                            percent: 42,
                            min: 3
                        }
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 30,
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            exercise: "air-squat",
                            percent: 26,
                            min: 8
                        }
                    },
                    {
                        exercise: "hip-hinge",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 30,
                        note: "Maintain a flat back through the full range."
                    },
                    {
                        exercise: "inverted-row",
                        type: "fixed",
                        sets: 1,
                        target: 3,
                        unit: "reps",
                        rest: 30,
                        note: "Use only a stable load-bearing support.",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            exercise: "inverted-row",
                            percent: 42,
                            min: 3
                        }
                    },
                    {
                        exercise: "plank",
                        type: "fixed",
                        sets: 1,
                        target: 25,
                        unit: "seconds",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            exercise: "plank",
                            percent: 38,
                            min: 20,
                            round: 5
                        }
                    }
                ],
                note:
                    "These targets are calculated from your recorded Phase 2 assessment, held just below last week's share so Friday's checkpoint is measured on fresh legs."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 2,
                unit: "minutes",
                note: "Allow breathing and effort to settle gradually."
            }
        ],

        supplemental: {
            name: "Hip Hinge Technique",
            duration: 10,
            description:
                "Optional low-fatigue technique practice for the hinge pattern. Accumulate clean repetitions without approaching failure.",
            exercises: [
                {
                    exercise: "hip-hinge",
                    type: "optional",
                    sets: 3,
                    target: 10,
                    unit: "reps",
                    rest: 45,
                    note: "Move the hips, not the waist. Stop if the lower back rounds."
                }
            ]
        },

        coachTips: [
            "Targets ease slightly this week so Friday's checkpoint reflects fresh capability, not accumulated fatigue.",
            "The hip hinge pattern should feel familiar; keep bracing and depth consistent.",
            "Keep transitions deliberate so the circuit does not become an uncontrolled conditioning test."
        ],

        notes:
            "This session holds the Phase 3 strength-endurance workload just below week two's level ahead of the mid-phase checkpoint."
    },

    {
        slug: "phase-3-week-3-day-2",
        phase: 3,
        week: 3,
        day: 2,

        title: "Lower Body + Durability III",
        mission:
            "Hold lower-body capacity and durability work steady, easing slightly ahead of this week's checkpoint.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Air Squat", reps: 10 },
            { name: "Standing Hip Hinge", reps: 8 },
            { name: "Glute Bridge", reps: 10 },
            { name: "Calf Raise", reps: 10 }
        ],

        blocks: [
            {
                name: "Lower Body + Durability",
                rounds: 3,
                restBetweenRounds: 60,
                exercises: [
                    {
                        exercise: "hip-hinge",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 30
                    },
                    {
                        exercise: "split-squat",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        rest: 30,
                        note: "Six per leg. Complete one side before changing."
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 30,
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            exercise: "air-squat",
                            percent: 26,
                            min: 8
                        }
                    },
                    {
                        exercise: "calf-raise",
                        type: "fixed",
                        sets: 1,
                        target: 15,
                        unit: "reps",
                        rest: 30,
                        note: "Control the lowering phase."
                    },
                    {
                        exercise: "wall-sit",
                        type: "fixed",
                        sets: 1,
                        target: 25,
                        unit: "seconds",
                        note: "End the hold when position begins to slide."
                    }
                ],
                note:
                    "Volume holds steady from week two so the hinge, split squat, and wall sit stay sharp ahead of the checkpoint."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 2,
                unit: "minutes"
            }
        ],

        supplemental: {
            name: "Lower Leg Durability",
            duration: 10,
            description:
                "Optional low-fatigue work for the ankles and calves. This is the tissue most affected by rising training volume.",
            exercises: [
                {
                    exercise: "calf-raise",
                    type: "optional",
                    sets: 3,
                    target: 15,
                    unit: "reps",
                    rest: 45,
                    note: "Slow and even. Do not bounce."
                }
            ]
        },

        coachTips: [
            "Split squats continue to expose a stronger and a weaker side. Keep training both to the weaker side's quality.",
            "The wall sit is measured by position, not by the clock.",
            "Calf work remains the main defence against volume-related complaints as the phase progresses."
        ],

        notes:
            "This session holds the unilateral, lower-leg, and sustained isometric durability work steady ahead of the mid-phase checkpoint."
    },

    {
        slug: "phase-3-week-3-day-3",
        phase: 3,
        week: 3,
        day: 3,

        title: "Recovery & Mobility III",
        mission:
            "Recover from this week's Phase 3 workload while maintaining easy movement and controlled trunk mobility ahead of Friday's checkpoint.",

        type: "recovery",
        duration: 30,

        warmup: [
            { name: "Easy Walking", duration: 5, unit: "minutes" }
        ],

        blocks: [
            {
                name: "Easy Movement",
                rounds: 2,
                restBetweenRounds: 30,
                exercises: [
                    {
                        exercise: "bird-dog",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        note: "Three per side. Move slowly."
                    },
                    {
                        exercise: "dead-bug",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        note: "Three per side. Stop before fatigue changes control."
                    },
                    {
                        exercise: "hip-hinge",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        note: "Easy repetitions for pattern practice, not training effect."
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps"
                    }
                ],
                note:
                    "Keep this session easy. Recovery is the training objective today."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 10, unit: "minutes" },
            { name: "Controlled Breathing", duration: 3, unit: "minutes" }
        ],

        supplemental: {
            name: "Recovery Walk",
            duration: 10,
            description:
                "Optional easy walking at a conversational pace. Do not turn this into conditioning work.",
            exercises: []
        },

        coachTips: [
            "You should finish this session feeling better, not more fatigued.",
            "Use the easy hinge repetitions to reinforce the pattern while you are fresh.",
            "If fatigue is unusually high, walk and recover instead of completing the movement circuit."
        ]
    },

    {
        slug: "phase-3-week-3-day-4",
        phase: 3,
        week: 3,
        day: 4,

        title: "Upper Body + Trunk Durability III",
        mission:
            "Hold upper-body pushing and pulling capacity steady alongside direct shoulder and trunk durability work, easing slightly ahead of this week's checkpoint.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Incline Push-Up", reps: 6 },
            { name: "Bird Dog", reps: 6, note: "Three per side." },
            { name: "Dead Bug", reps: 6, note: "Three per side." }
        ],

        blocks: [
            {
                name: "Upper Body + Trunk Durability",
                rounds: 3,
                restBetweenRounds: 60,
                exercises: [
                    {
                        exercise: "push-up",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 30,
                        note: "Use incline push-ups if technique deteriorates.",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            exercise: "push-up",
                            percent: 42,
                            min: 3
                        }
                    },
                    {
                        exercise: "inverted-row",
                        type: "fixed",
                        sets: 1,
                        target: 3,
                        unit: "reps",
                        rest: 30,
                        note: "Use only a stable load-bearing support.",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            exercise: "inverted-row",
                            percent: 42,
                            min: 3
                        }
                    },
                    {
                        exercise: "scapular-pull",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        rest: 30,
                        note: "Keep the arms straight throughout."
                    },
                    {
                        exercise: "plank",
                        type: "fixed",
                        sets: 1,
                        target: 25,
                        unit: "seconds",
                        rest: 30,
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            exercise: "plank",
                            percent: 38,
                            min: 20,
                            round: 5
                        }
                    },
                    {
                        exercise: "side-plank",
                        type: "fixed",
                        sets: 1,
                        target: 20,
                        unit: "seconds",
                        note: "Twenty seconds per side."
                    }
                ],
                note:
                    "Pushing and pulling targets are calculated from your Phase 2 assessment, held just below last week's share so Friday's checkpoint is measured on fresh legs."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 2,
                unit: "minutes"
            }
        ],

        supplemental: {
            name: "Shoulder Durability",
            duration: 10,
            description:
                "Optional low-fatigue shoulder work. Short range, controlled, and well short of failure.",
            exercises: [
                {
                    exercise: "scapular-pull",
                    type: "optional",
                    sets: 3,
                    target: 8,
                    unit: "reps",
                    rest: 45,
                    note: "Use only a stable load-bearing support. Do not improvise with unstable furniture."
                }
            ]
        },

        coachTips: [
            "The scapular pull should now feel familiar. If your elbows bend, it has become a row.",
            "Shoulder durability work is what allows pulling volume to rise safely later in the phase.",
            "Switch to incline push-ups before technique breaks down, not after."
        ],

        notes:
            "This session holds scaled pushing and pulling work steady alongside direct scapular and trunk durability training ahead of the mid-phase checkpoint."
    },

    {
        slug: "phase-3-week-3-day-5",
        phase: 3,
        week: 3,
        day: 5,

        title: "Phase 3 Checkpoint",
        mission:
            "Measure the capabilities developed so far in Phase 3 and establish fresh performance information to rebase the second half of the phase.",

        type: "assessment",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 3, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Air Squat", reps: 8 },
            { name: "Incline Push-Up", reps: 5 },
            { name: "Bird Dog", reps: 4, note: "Two per side." }
        ],

        blocks: [
            {
                name: "Push-Up Checkpoint",
                rounds: 1,
                exercises: [
                    {
                        exercise: "push-up",
                        type: "maximum",
                        instruction: "Maximum clean repetitions",
                        rest: 120,
                        note:
                            "Stop when another technically sound repetition is no longer available."
                    }
                ]
            },
            {
                name: "Air Squat Checkpoint",
                duration: 2,
                rounds: 1,
                exercises: [
                    {
                        exercise: "air-squat",
                        type: "maximum",
                        rest: 120,
                        instruction: "Maximum clean repetitions in 2 minutes",
                        note:
                            "Use a controlled, repeatable depth. Brief pauses are allowed. Stop if movement quality breaks down."
                    }
                ]
            },
            {
                name: "Plank Checkpoint",
                rounds: 1,
                exercises: [
                    {
                        exercise: "plank",
                        type: "maximum",
                        instruction: "Maximum clean hold",
                        rest: 120,
                        note:
                            "End the hold when body alignment can no longer be maintained."
                    }
                ]
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 5, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 3,
                unit: "minutes",
                note: "Allow effort and breathing to settle gradually."
            }
        ],

        coachTips: [
            "This is a re-calibration measurement, not a work-capacity session — treat it as a measurement, not a competition.",
            "Recording this checkpoint rebases your weeks 4 through 6 prescriptions on current performance.",
            "Skipping it is allowed; weeks 4 through 6 will simply continue to base prescriptions on your Phase 2 assessment.",
            "Use the same movement standards practiced throughout Phase 3."
        ],

        notes:
            "The Phase 3 checkpoint measures upper-body pushing, lower-body endurance, and trunk endurance at the midpoint of the phase. Only technically sound performance should be recorded."
    },

    /*
     * ==========================================================================
     * WEEK 4 — REBASE
     *
     * The first week that rebases prescriptions off the Phase 3 checkpoint.
     * Every basis now prefers the checkpoint record and falls back to the
     * Phase 2 assessment when the checkpoint was not recorded.
     * ==========================================================================
     */

    {
        slug: "phase-3-week-4-day-1",
        phase: 3,
        week: 4,
        day: 1,

        title: "Strength-Endurance IV",
        mission:
            "Rebase the Phase 3 full-body workload against your checkpoint results, continuing to build the hip hinge pattern.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Air Squat", reps: 10 },
            { name: "Standing Hip Hinge", reps: 8 },
            { name: "Bird Dog", reps: 6, note: "Three per side." }
        ],

        blocks: [
            {
                name: "Full Body Strength-Endurance",
                rounds: 4,
                restBetweenRounds: 50,
                exercises: [
                    {
                        exercise: "push-up",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 30,
                        note: "Stop before technical failure.",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            preferAssessmentId: "phase-3-checkpoint",
                            exercise: "push-up",
                            percent: 50,
                            min: 3
                        }
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 30,
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            preferAssessmentId: "phase-3-checkpoint",
                            exercise: "air-squat",
                            percent: 32,
                            min: 8
                        }
                    },
                    {
                        exercise: "hip-hinge",
                        type: "fixed",
                        sets: 1,
                        target: 12,
                        unit: "reps",
                        rest: 30,
                        note: "Maintain a flat back through the full range."
                    },
                    {
                        exercise: "inverted-row",
                        type: "fixed",
                        sets: 1,
                        target: 3,
                        unit: "reps",
                        rest: 30,
                        note: "Use only a stable load-bearing support.",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            preferAssessmentId: "phase-3-checkpoint",
                            exercise: "inverted-row",
                            percent: 50,
                            min: 3
                        }
                    },
                    {
                        exercise: "plank",
                        type: "fixed",
                        sets: 1,
                        target: 25,
                        unit: "seconds",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            preferAssessmentId: "phase-3-checkpoint",
                            exercise: "plank",
                            percent: 45,
                            min: 20,
                            round: 5
                        }
                    }
                ],
                note:
                    "These targets are rebased against your Phase 3 checkpoint, or your Phase 2 assessment if the checkpoint was not recorded. Hold the same repeatable pace across all four rounds."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 2,
                unit: "minutes",
                note: "Allow breathing and effort to settle gradually."
            }
        ],

        supplemental: {
            name: "Hip Hinge Technique",
            duration: 10,
            description:
                "Optional low-fatigue technique practice for the hinge pattern. Accumulate clean repetitions without approaching failure.",
            exercises: [
                {
                    exercise: "hip-hinge",
                    type: "optional",
                    sets: 3,
                    target: 12,
                    unit: "reps",
                    rest: 45,
                    note: "Move the hips, not the waist. Stop if the lower back rounds."
                }
            ]
        },

        coachTips: [
            "Your targets now scale from your Phase 3 checkpoint, if you recorded one, rather than your Phase 2 assessment.",
            "The hip hinge pattern should feel familiar; focus on bracing and depth as the load rises.",
            "Keep transitions deliberate so the circuit does not become an uncontrolled conditioning test."
        ],

        notes:
            "This session rebases the Phase 3 strength-endurance workload against your checkpoint and continues building the hinge pattern."
    },

    {
        slug: "phase-3-week-4-day-2",
        phase: 3,
        week: 4,
        day: 2,

        title: "Lower Body + Durability IV",
        mission:
            "Continue building lower-body capacity and durability work — unilateral strength, lower leg, and sustained isometric holds — now rebased against your checkpoint results.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Air Squat", reps: 10 },
            { name: "Standing Hip Hinge", reps: 8 },
            { name: "Glute Bridge", reps: 10 },
            { name: "Calf Raise", reps: 10 }
        ],

        blocks: [
            {
                name: "Lower Body + Durability",
                rounds: 4,
                restBetweenRounds: 50,
                exercises: [
                    {
                        exercise: "hip-hinge",
                        type: "fixed",
                        sets: 1,
                        target: 12,
                        unit: "reps",
                        rest: 30
                    },
                    {
                        exercise: "split-squat",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        rest: 30,
                        note: "Eight per leg. Complete one side before changing."
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 30,
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            preferAssessmentId: "phase-3-checkpoint",
                            exercise: "air-squat",
                            percent: 32,
                            min: 8
                        }
                    },
                    {
                        exercise: "calf-raise",
                        type: "fixed",
                        sets: 1,
                        target: 18,
                        unit: "reps",
                        rest: 30,
                        note: "Control the lowering phase."
                    },
                    {
                        exercise: "wall-sit",
                        type: "fixed",
                        sets: 1,
                        target: 35,
                        unit: "seconds",
                        note: "End the hold when position begins to slide."
                    }
                ],
                note:
                    "Volume rises again now that the hinge, split squat, and wall sit are rebased against your checkpoint."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 2,
                unit: "minutes"
            }
        ],

        supplemental: {
            name: "Lower Leg Durability",
            duration: 10,
            description:
                "Optional low-fatigue work for the ankles and calves. This is the tissue most affected by rising training volume.",
            exercises: [
                {
                    exercise: "calf-raise",
                    type: "optional",
                    sets: 3,
                    target: 18,
                    unit: "reps",
                    rest: 45,
                    note: "Slow and even. Do not bounce."
                }
            ]
        },

        coachTips: [
            "Split squats continue to expose a stronger and a weaker side. Keep training both to the weaker side's quality.",
            "The wall sit is measured by position, not by the clock.",
            "Calf work remains the main defence against volume-related complaints as the phase progresses."
        ],

        notes:
            "This session rebases the unilateral, lower-leg, and sustained isometric durability work against your checkpoint."
    },

    {
        slug: "phase-3-week-4-day-3",
        phase: 3,
        week: 4,
        day: 3,

        title: "Recovery & Mobility IV",
        mission:
            "Recover from this week's Phase 3 workload while maintaining easy movement and controlled trunk mobility.",

        type: "recovery",
        duration: 30,

        warmup: [
            { name: "Easy Walking", duration: 5, unit: "minutes" }
        ],

        blocks: [
            {
                name: "Easy Movement",
                rounds: 2,
                restBetweenRounds: 30,
                exercises: [
                    {
                        exercise: "bird-dog",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        note: "Three per side. Move slowly."
                    },
                    {
                        exercise: "dead-bug",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        note: "Three per side. Stop before fatigue changes control."
                    },
                    {
                        exercise: "hip-hinge",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        note: "Easy repetitions for pattern practice, not training effect."
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps"
                    }
                ],
                note:
                    "Keep this session easy. Recovery is the training objective today."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 10, unit: "minutes" },
            { name: "Controlled Breathing", duration: 3, unit: "minutes" }
        ],

        supplemental: {
            name: "Recovery Walk",
            duration: 10,
            description:
                "Optional easy walking at a conversational pace. Do not turn this into conditioning work.",
            exercises: []
        },

        coachTips: [
            "You should finish this session feeling better, not more fatigued.",
            "Use the easy hinge repetitions to reinforce the pattern while you are fresh.",
            "If fatigue is unusually high, walk and recover instead of completing the movement circuit."
        ]
    },

    {
        slug: "phase-3-week-4-day-4",
        phase: 3,
        week: 4,
        day: 4,

        title: "Upper Body + Trunk Durability IV",
        mission:
            "Continue developing upper-body pushing and pulling capacity alongside direct shoulder and trunk durability work, now rebased against your checkpoint results.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Incline Push-Up", reps: 6 },
            { name: "Bird Dog", reps: 6, note: "Three per side." },
            { name: "Dead Bug", reps: 6, note: "Three per side." }
        ],

        blocks: [
            {
                name: "Upper Body + Trunk Durability",
                rounds: 4,
                restBetweenRounds: 50,
                exercises: [
                    {
                        exercise: "push-up",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 30,
                        note: "Use incline push-ups if technique deteriorates.",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            preferAssessmentId: "phase-3-checkpoint",
                            exercise: "push-up",
                            percent: 50,
                            min: 3
                        }
                    },
                    {
                        exercise: "inverted-row",
                        type: "fixed",
                        sets: 1,
                        target: 3,
                        unit: "reps",
                        rest: 30,
                        note: "Use only a stable load-bearing support.",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            preferAssessmentId: "phase-3-checkpoint",
                            exercise: "inverted-row",
                            percent: 50,
                            min: 3
                        }
                    },
                    {
                        exercise: "scapular-pull",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 30,
                        note: "Keep the arms straight throughout."
                    },
                    {
                        exercise: "plank",
                        type: "fixed",
                        sets: 1,
                        target: 25,
                        unit: "seconds",
                        rest: 30,
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            preferAssessmentId: "phase-3-checkpoint",
                            exercise: "plank",
                            percent: 45,
                            min: 20,
                            round: 5
                        }
                    },
                    {
                        exercise: "side-plank",
                        type: "fixed",
                        sets: 1,
                        target: 20,
                        unit: "seconds",
                        note: "Twenty seconds per side."
                    }
                ],
                note:
                    "Pushing and pulling targets are rebased against your checkpoint, or your Phase 2 assessment if the checkpoint was not recorded."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 2,
                unit: "minutes"
            }
        ],

        supplemental: {
            name: "Shoulder Durability",
            duration: 10,
            description:
                "Optional low-fatigue shoulder work. Short range, controlled, and well short of failure.",
            exercises: [
                {
                    exercise: "scapular-pull",
                    type: "optional",
                    sets: 3,
                    target: 10,
                    unit: "reps",
                    rest: 45,
                    note: "Use only a stable load-bearing support. Do not improvise with unstable furniture."
                }
            ]
        },

        coachTips: [
            "The scapular pull should now feel familiar. If your elbows bend, it has become a row.",
            "Shoulder durability work is what allows pulling volume to rise safely later in the phase.",
            "Switch to incline push-ups before technique breaks down, not after."
        ],

        notes:
            "This session rebases scaled pushing and pulling work against your checkpoint alongside direct scapular and trunk durability training."
    },

    {
        slug: "phase-3-week-4-day-5",
        phase: 3,
        week: 4,
        day: 5,

        title: "Work Capacity III",
        mission:
            "Continue the Phase 3 work-capacity progression with a nine-minute continuous circuit, extending the pace established in weeks one and two.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 3, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Air Squat", reps: 10 },
            { name: "Incline Push-Up", reps: 6 },
            { name: "Mountain Climber", reps: 10, note: "Five per side." }
        ],

        blocks: [
            {
                name: "Work Capacity",
                duration: 9,
                exercises: [
                    {
                        exercise: "push-up",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 0
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 0
                    },
                    {
                        exercise: "squat-thrust",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 0,
                        note: "Step the feet rather than hopping if needed."
                    },
                    {
                        exercise: "mountain-climber",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 0,
                        note: "Five per side. Maintain controlled hip position."
                    }
                ],
                note:
                    "For nine minutes, repeat 5 push-ups, 10 air squats, 10 squat thrusts, and 10 mountain climbers. Pace sustainable quality work rather than sprinting. This circuit grows to twelve minutes by the Phase 3 assessment."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 5, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 3,
                unit: "minutes",
                note: "Allow effort and breathing to settle gradually."
            }
        ],

        coachTips: [
            "Find a pace you could hold for twelve minutes, then hold it for nine.",
            "Record how many rounds you complete so later sessions have something to compare against.",
            "Movement quality decides when to slow down, not breathing rate alone."
        ],

        notes:
            "Work-capacity sessions progress 6, 7, 9, and 10 minutes across Phase 3, building toward the 12-minute assessment circuit."
    },

    /*
     * ==========================================================================
     * WEEK 5 — DENSITY
     *
     * Rest periods compress and added load becomes a better progression lever
     * than added repetitions. Every basis prefers the Phase 3 checkpoint and
     * falls back to the Phase 2 assessment when the checkpoint was not recorded.
     * ==========================================================================
     */

    {
        slug: "phase-3-week-5-day-1",
        phase: 3,
        week: 5,
        day: 1,

        title: "Strength-Endurance V",
        mission:
            "Advance the Phase 3 full-body workload against your checkpoint results as the week's density rises and rest periods compress, continuing to build the hip hinge pattern.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Air Squat", reps: 10 },
            { name: "Standing Hip Hinge", reps: 8 },
            { name: "Bird Dog", reps: 6, note: "Three per side." }
        ],

        blocks: [
            {
                name: "Full Body Strength-Endurance",
                rounds: 4,
                restBetweenRounds: 40,
                exercises: [
                    {
                        exercise: "push-up",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 30,
                        note: "Stop before technical failure.",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            preferAssessmentId: "phase-3-checkpoint",
                            exercise: "push-up",
                            percent: 55,
                            min: 3
                        }
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 30,
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            preferAssessmentId: "phase-3-checkpoint",
                            exercise: "air-squat",
                            percent: 36,
                            min: 8
                        }
                    },
                    {
                        exercise: "hip-hinge",
                        type: "fixed",
                        sets: 1,
                        target: 14,
                        unit: "reps",
                        rest: 30,
                        note: "Maintain a flat back through the full range."
                    },
                    {
                        exercise: "inverted-row",
                        type: "fixed",
                        sets: 1,
                        target: 3,
                        unit: "reps",
                        rest: 30,
                        note: "Use only a stable load-bearing support.",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            preferAssessmentId: "phase-3-checkpoint",
                            exercise: "inverted-row",
                            percent: 55,
                            min: 3
                        }
                    },
                    {
                        exercise: "plank",
                        type: "fixed",
                        sets: 1,
                        target: 25,
                        unit: "seconds",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            preferAssessmentId: "phase-3-checkpoint",
                            exercise: "plank",
                            percent: 50,
                            min: 20,
                            round: 5
                        }
                    }
                ],
                note:
                    "These targets are rebased against your Phase 3 checkpoint, or your Phase 2 assessment if the checkpoint was not recorded. Rest periods compress to 40 seconds between rounds this week; hold the same repeatable pace across all four rounds."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 2,
                unit: "minutes",
                note: "Allow breathing and effort to settle gradually."
            }
        ],

        supplemental: {
            name: "Hip Hinge Technique",
            duration: 10,
            description:
                "Optional low-fatigue technique practice for the hinge pattern. Accumulate clean repetitions without approaching failure.",
            exercises: [
                {
                    exercise: "hip-hinge",
                    type: "optional",
                    sets: 3,
                    target: 14,
                    unit: "reps",
                    rest: 45,
                    note: "Move the hips, not the waist. Stop if the lower back rounds."
                }
            ]
        },

        coachTips: [
            "Your targets continue to rebase from your Phase 3 checkpoint, if you recorded one, rather than your Phase 2 assessment.",
            "The hip hinge pattern should feel familiar; focus on bracing and depth as the load rises.",
            "Rest periods are shorter this week. Keep transitions deliberate so the circuit does not become an uncontrolled conditioning test.",
            "Repetitions are high enough now that added load progresses better than added volume. See the loaded variants documented on each exercise page."
        ],

        notes:
            "This session rebases the Phase 3 strength-endurance workload against your checkpoint as rest periods compress, continuing to build the hinge pattern."
    },

    {
        slug: "phase-3-week-5-day-2",
        phase: 3,
        week: 5,
        day: 2,

        title: "Lower Body + Durability V",
        mission:
            "Advance lower-body capacity and durability work — unilateral strength, lower leg, and sustained isometric holds — as rest periods compress and added load becomes the better progression lever.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Air Squat", reps: 10 },
            { name: "Standing Hip Hinge", reps: 8 },
            { name: "Glute Bridge", reps: 10 },
            { name: "Calf Raise", reps: 10 }
        ],

        blocks: [
            {
                name: "Lower Body + Durability",
                rounds: 4,
                restBetweenRounds: 40,
                exercises: [
                    {
                        exercise: "hip-hinge",
                        type: "fixed",
                        sets: 1,
                        target: 14,
                        unit: "reps",
                        rest: 30
                    },
                    {
                        exercise: "split-squat",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 30,
                        note: "Ten per leg. Complete one side before changing."
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 30,
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            preferAssessmentId: "phase-3-checkpoint",
                            exercise: "air-squat",
                            percent: 36,
                            min: 8
                        }
                    },
                    {
                        exercise: "calf-raise",
                        type: "fixed",
                        sets: 1,
                        target: 22,
                        unit: "reps",
                        rest: 30,
                        note: "Control the lowering phase."
                    },
                    {
                        exercise: "wall-sit",
                        type: "fixed",
                        sets: 1,
                        target: 45,
                        unit: "seconds",
                        note: "End the hold when position begins to slide."
                    }
                ],
                note:
                    "Volume rises again as the hinge, split squat, and wall sit carry the week's heaviest load, and rest periods between rounds compress to 40 seconds."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 2,
                unit: "minutes"
            }
        ],

        supplemental: {
            name: "Lower Leg Durability",
            duration: 10,
            description:
                "Optional low-fatigue work for the ankles and calves. This is the tissue most affected by rising training volume.",
            exercises: [
                {
                    exercise: "calf-raise",
                    type: "optional",
                    sets: 3,
                    target: 22,
                    unit: "reps",
                    rest: 45,
                    note: "Slow and even. Do not bounce."
                }
            ]
        },

        coachTips: [
            "Split squats continue to expose a stronger and a weaker side. Keep training both to the weaker side's quality.",
            "The wall sit is measured by position, not by the clock.",
            "Calf work remains the main defence against volume-related complaints as the phase progresses.",
            "Added load progresses better than added volume at this rep range. See the loaded variants documented on each exercise page before adding more repetitions."
        ],

        notes:
            "This session rebases the unilateral, lower-leg, and sustained isometric durability work against your checkpoint as rest periods compress."
    },

    {
        slug: "phase-3-week-5-day-3",
        phase: 3,
        week: 5,
        day: 3,

        title: "Recovery & Mobility V",
        mission:
            "Recover from this week's Phase 3 workload while maintaining easy movement and controlled trunk mobility.",

        type: "recovery",
        duration: 30,

        warmup: [
            { name: "Easy Walking", duration: 5, unit: "minutes" }
        ],

        blocks: [
            {
                name: "Easy Movement",
                rounds: 2,
                restBetweenRounds: 30,
                exercises: [
                    {
                        exercise: "bird-dog",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        note: "Three per side. Move slowly."
                    },
                    {
                        exercise: "dead-bug",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        note: "Three per side. Stop before fatigue changes control."
                    },
                    {
                        exercise: "hip-hinge",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        note: "Easy repetitions for pattern practice, not training effect."
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps"
                    }
                ],
                note:
                    "Keep this session easy. Recovery is the training objective today."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 10, unit: "minutes" },
            { name: "Controlled Breathing", duration: 3, unit: "minutes" }
        ],

        supplemental: {
            name: "Recovery Walk",
            duration: 10,
            description:
                "Optional easy walking at a conversational pace. Do not turn this into conditioning work.",
            exercises: []
        },

        coachTips: [
            "You should finish this session feeling better, not more fatigued.",
            "Use the easy hinge repetitions to reinforce the pattern while you are fresh.",
            "If fatigue is unusually high, walk and recover instead of completing the movement circuit."
        ]
    },

    {
        slug: "phase-3-week-5-day-4",
        phase: 3,
        week: 5,
        day: 4,

        title: "Upper Body + Trunk Durability V",
        mission:
            "Advance upper-body pushing and pulling capacity alongside direct shoulder and trunk durability work, now rebased against your checkpoint results as rest periods compress.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Incline Push-Up", reps: 6 },
            { name: "Bird Dog", reps: 6, note: "Three per side." },
            { name: "Dead Bug", reps: 6, note: "Three per side." }
        ],

        blocks: [
            {
                name: "Upper Body + Trunk Durability",
                rounds: 4,
                restBetweenRounds: 40,
                exercises: [
                    {
                        exercise: "push-up",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 30,
                        note: "Use incline push-ups if technique deteriorates.",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            preferAssessmentId: "phase-3-checkpoint",
                            exercise: "push-up",
                            percent: 55,
                            min: 3
                        }
                    },
                    {
                        exercise: "inverted-row",
                        type: "fixed",
                        sets: 1,
                        target: 3,
                        unit: "reps",
                        rest: 30,
                        note: "Use only a stable load-bearing support.",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            preferAssessmentId: "phase-3-checkpoint",
                            exercise: "inverted-row",
                            percent: 55,
                            min: 3
                        }
                    },
                    {
                        exercise: "scapular-pull",
                        type: "fixed",
                        sets: 1,
                        target: 12,
                        unit: "reps",
                        rest: 30,
                        note: "Keep the arms straight throughout."
                    },
                    {
                        exercise: "plank",
                        type: "fixed",
                        sets: 1,
                        target: 25,
                        unit: "seconds",
                        rest: 30,
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            preferAssessmentId: "phase-3-checkpoint",
                            exercise: "plank",
                            percent: 50,
                            min: 20,
                            round: 5
                        }
                    },
                    {
                        exercise: "side-plank",
                        type: "fixed",
                        sets: 1,
                        target: 20,
                        unit: "seconds",
                        note: "Twenty seconds per side."
                    }
                ],
                note:
                    "Pushing and pulling targets are rebased against your checkpoint, or your Phase 2 assessment if the checkpoint was not recorded. Rest periods compress to 40 seconds between rounds this week."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 2,
                unit: "minutes"
            }
        ],

        supplemental: {
            name: "Shoulder Durability",
            duration: 10,
            description:
                "Optional low-fatigue shoulder work. Short range, controlled, and well short of failure.",
            exercises: [
                {
                    exercise: "scapular-pull",
                    type: "optional",
                    sets: 3,
                    target: 12,
                    unit: "reps",
                    rest: 45,
                    note: "Use only a stable load-bearing support. Do not improvise with unstable furniture."
                }
            ]
        },

        coachTips: [
            "The scapular pull should now feel familiar. If your elbows bend, it has become a row.",
            "Shoulder durability work is what allows pulling volume to rise safely later in the phase.",
            "Switch to incline push-ups before technique breaks down, not after.",
            "Added load is now the better lever than added volume once repetitions run this high. Check the loaded variants documented on each exercise page."
        ],

        notes:
            "This session rebases scaled pushing and pulling work against your checkpoint alongside direct scapular and trunk durability training as rest periods compress."
    },

    {
        slug: "phase-3-week-5-day-5",
        phase: 3,
        week: 5,
        day: 5,

        title: "Work Capacity IV",
        mission:
            "Extend the Phase 3 work-capacity progression with a ten-minute continuous circuit, extending the pace established in weeks one, two, and four.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 3, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Air Squat", reps: 10 },
            { name: "Incline Push-Up", reps: 6 },
            { name: "Mountain Climber", reps: 10, note: "Five per side." }
        ],

        blocks: [
            {
                name: "Work Capacity",
                duration: 10,
                exercises: [
                    {
                        exercise: "push-up",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 0
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 0
                    },
                    {
                        exercise: "squat-thrust",
                        type: "fixed",
                        sets: 1,
                        target: 12,
                        unit: "reps",
                        rest: 0,
                        note: "Step the feet rather than hopping if needed."
                    },
                    {
                        exercise: "mountain-climber",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 0,
                        note: "Five per side. Maintain controlled hip position."
                    }
                ],
                note:
                    "For ten minutes, repeat 5 push-ups, 10 air squats, 12 squat thrusts, and 10 mountain climbers. Pace sustainable quality work rather than sprinting. This circuit grows to twelve minutes by the Phase 3 assessment."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 5, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 3,
                unit: "minutes",
                note: "Allow effort and breathing to settle gradually."
            }
        ],

        coachTips: [
            "Find a pace you could hold for twelve minutes, then hold it for ten.",
            "Record how many rounds you complete so later sessions have something to compare against.",
            "Movement quality decides when to slow down, not breathing rate alone.",
            "Added load progresses better than added volume at this circuit's rep range. See the loaded variants documented on each exercise page."
        ],

        notes:
            "Work-capacity sessions progress 6, 7, 9, and 10 minutes across Phase 3, building toward the 12-minute assessment circuit."
    },

    /*
     * ==========================================================================
     * WEEK 6 — TAPER AND ASSESS
     *
     * Volume drops well below training levels on days one and two so the
     * phase's two measurement sessions are not run on accumulated fatigue.
     * Day 4 is the strength assessment and day 5 is the capacity assessment;
     * neither carries a basis — they are the measurement itself.
     * ==========================================================================
     */

    {
        slug: "phase-3-week-6-day-1",
        phase: 3,
        week: 6,
        day: 1,

        title: "Strength-Endurance VI",
        mission:
            "Taper the Phase 3 full-body workload well below training levels so this week's two assessments measure your actual capability, not accumulated fatigue.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Air Squat", reps: 10 },
            { name: "Standing Hip Hinge", reps: 8 },
            { name: "Bird Dog", reps: 6, note: "Three per side." }
        ],

        blocks: [
            {
                name: "Full Body Strength-Endurance",
                rounds: 2,
                restBetweenRounds: 60,
                exercises: [
                    {
                        exercise: "push-up",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 30,
                        note: "Stop before technical failure.",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            preferAssessmentId: "phase-3-checkpoint",
                            exercise: "push-up",
                            percent: 30,
                            min: 3
                        }
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 30,
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            preferAssessmentId: "phase-3-checkpoint",
                            exercise: "air-squat",
                            percent: 20,
                            min: 8
                        }
                    },
                    {
                        exercise: "hip-hinge",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        rest: 30,
                        note: "Maintain a flat back through the full range."
                    },
                    {
                        exercise: "inverted-row",
                        type: "fixed",
                        sets: 1,
                        target: 3,
                        unit: "reps",
                        rest: 30,
                        note: "Use only a stable load-bearing support.",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            preferAssessmentId: "phase-3-checkpoint",
                            exercise: "inverted-row",
                            percent: 30,
                            min: 3
                        }
                    },
                    {
                        exercise: "scapular-pull",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        rest: 30,
                        note: "Keep the arms straight throughout."
                    },
                    {
                        exercise: "plank",
                        type: "fixed",
                        sets: 1,
                        target: 25,
                        unit: "seconds",
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            preferAssessmentId: "phase-3-checkpoint",
                            exercise: "plank",
                            percent: 28,
                            min: 20,
                            round: 5
                        }
                    }
                ],
                note:
                    "These targets are deliberately reduced ahead of this week's two assessments, resolved from your Phase 3 checkpoint, or your Phase 2 assessment if the checkpoint was not recorded. The scapular pull keeps direct shoulder durability work in the session since day four is now the strength assessment. Two easy rounds are enough; this session is not the training stimulus for the week."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 2,
                unit: "minutes",
                note: "Allow breathing and effort to settle gradually."
            }
        ],

        supplemental: {
            name: "Hip Hinge Technique",
            duration: 10,
            description:
                "Optional low-fatigue technique practice for the hinge pattern. Accumulate clean repetitions without approaching failure.",
            exercises: [
                {
                    exercise: "hip-hinge",
                    type: "optional",
                    sets: 3,
                    target: 8,
                    unit: "reps",
                    rest: 45,
                    note: "Move the hips, not the waist. Stop if the lower back rounds."
                }
            ]
        },

        coachTips: [
            "This session is deliberately reduced so your strength and capacity assessments later this week are not run on accumulated fatigue.",
            "Your targets still scale from your Phase 3 checkpoint, if you recorded one, rather than your Phase 2 assessment.",
            "The scapular pull moves here this week; day four is now the strength assessment, not a training day. If your elbows bend, it has become a row.",
            "Two rounds is the full prescription this week. Do not add a third."
        ],

        notes:
            "This session tapers the Phase 3 strength-endurance workload well below training levels, and carries the week's shoulder durability work, ahead of this week's two assessments."
    },

    {
        slug: "phase-3-week-6-day-2",
        phase: 3,
        week: 6,
        day: 2,

        title: "Lower Body + Durability VI",
        mission:
            "Taper lower-body and durability work well below training levels, holding the patterns steady ahead of this week's two assessments.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Air Squat", reps: 10 },
            { name: "Standing Hip Hinge", reps: 8 },
            { name: "Glute Bridge", reps: 10 },
            { name: "Calf Raise", reps: 10 }
        ],

        blocks: [
            {
                name: "Lower Body + Durability",
                rounds: 2,
                restBetweenRounds: 60,
                exercises: [
                    {
                        exercise: "hip-hinge",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        rest: 30
                    },
                    {
                        exercise: "split-squat",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 30,
                        note: "Five per leg. Complete one side before changing."
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 30,
                        basis: {
                            source: "assessment",
                            assessmentId: "phase-2-assessment",
                            preferAssessmentId: "phase-3-checkpoint",
                            exercise: "air-squat",
                            percent: 20,
                            min: 8
                        }
                    },
                    {
                        exercise: "calf-raise",
                        type: "fixed",
                        sets: 1,
                        target: 12,
                        unit: "reps",
                        rest: 30,
                        note: "Control the lowering phase."
                    },
                    {
                        exercise: "wall-sit",
                        type: "fixed",
                        sets: 1,
                        target: 20,
                        unit: "seconds",
                        note: "End the hold when position begins to slide."
                    }
                ],
                note:
                    "Volume tapers well below training levels so the hinge, split squat, and wall sit stay sharp but rested ahead of this week's two assessments."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 2,
                unit: "minutes"
            }
        ],

        supplemental: {
            name: "Lower Leg Durability",
            duration: 10,
            description:
                "Optional low-fatigue work for the ankles and calves. This is the tissue most affected by rising training volume.",
            exercises: [
                {
                    exercise: "calf-raise",
                    type: "optional",
                    sets: 3,
                    target: 12,
                    unit: "reps",
                    rest: 45,
                    note: "Slow and even. Do not bounce."
                }
            ]
        },

        coachTips: [
            "This session is deliberately reduced so your strength and capacity assessments later this week are not run on accumulated fatigue.",
            "The wall sit is measured by position, not by the clock.",
            "Two rounds is the full prescription this week. Do not add a third."
        ],

        notes:
            "This session tapers the unilateral, lower-leg, and sustained isometric durability work well below training levels ahead of this week's two assessments."
    },

    {
        slug: "phase-3-week-6-day-3",
        phase: 3,
        week: 6,
        day: 3,

        title: "Recovery & Mobility VI",
        mission:
            "Recover from this week's taper while maintaining easy movement and controlled trunk mobility ahead of this week's two assessments.",

        type: "recovery",
        duration: 30,

        warmup: [
            { name: "Easy Walking", duration: 5, unit: "minutes" }
        ],

        blocks: [
            {
                name: "Easy Movement",
                rounds: 2,
                restBetweenRounds: 30,
                exercises: [
                    {
                        exercise: "bird-dog",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        note: "Three per side. Move slowly."
                    },
                    {
                        exercise: "dead-bug",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        note: "Three per side. Stop before fatigue changes control."
                    },
                    {
                        exercise: "hip-hinge",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        note: "Easy repetitions for pattern practice, not training effect."
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps"
                    }
                ],
                note:
                    "Keep this session easy. Recovery is the training objective today."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 10, unit: "minutes" },
            { name: "Controlled Breathing", duration: 3, unit: "minutes" }
        ],

        supplemental: {
            name: "Recovery Walk",
            duration: 10,
            description:
                "Optional easy walking at a conversational pace. Do not turn this into conditioning work.",
            exercises: []
        },

        coachTips: [
            "You should finish this session feeling better, not more fatigued.",
            "Use the easy hinge repetitions to reinforce the pattern while you are fresh.",
            "If fatigue is unusually high, walk and recover instead of completing the movement circuit."
        ]
    },

    {
        slug: "phase-3-week-6-day-4",
        phase: 3,
        week: 6,
        day: 4,

        title: "Phase 3 Assessment — Strength",
        mission:
            "Measure the strength capabilities developed across Phase 3 — upper-body pushing, upper-body pulling, lower-body endurance, and trunk endurance.",

        type: "assessment",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 3, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Air Squat", reps: 8 },
            { name: "Incline Push-Up", reps: 5 },
            { name: "Bird Dog", reps: 4, note: "Two per side." }
        ],

        blocks: [
            {
                name: "Push-Up Assessment",
                rounds: 1,
                exercises: [
                    {
                        exercise: "push-up",
                        type: "maximum",
                        instruction: "Maximum clean repetitions",
                        rest: 120,
                        note:
                            "Stop when another technically sound repetition is no longer available."
                    }
                ]
            },
            {
                name: "Inverted Row Assessment",
                rounds: 1,
                exercises: [
                    {
                        exercise: "inverted-row",
                        type: "maximum",
                        instruction: "Maximum clean repetitions",
                        rest: 120,
                        note:
                            "Use only a stable load-bearing support. Record the body position used. Stop when pulling control or body alignment breaks down."
                    }
                ]
            },
            {
                name: "Air Squat Assessment",
                duration: 2,
                rounds: 1,
                exercises: [
                    {
                        exercise: "air-squat",
                        type: "maximum",
                        rest: 120,
                        instruction: "Maximum clean repetitions in 2 minutes",
                        note:
                            "Use a controlled, repeatable depth. Brief pauses are allowed. Stop if movement quality breaks down."
                    }
                ]
            },
            {
                name: "Plank Assessment",
                rounds: 1,
                exercises: [
                    {
                        exercise: "plank",
                        type: "maximum",
                        instruction: "Maximum clean hold",
                        rest: 120,
                        note:
                            "End the hold when body alignment can no longer be maintained."
                    }
                ]
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 5, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 3,
                unit: "minutes",
                note: "Allow effort and breathing to settle gradually."
            }
        ],

        coachTips: [
            "This is the first of two measurement days this week — treat it as a measurement, not a competition.",
            "Use the same movement standards practiced throughout Phase 3.",
            "Record results and useful observations; tomorrow's capacity assessment completes this week's measurement."
        ],

        notes:
            "This is the first of Phase 3's two closing assessments, measuring upper-body pushing, upper-body pulling, lower-body endurance, and trunk endurance. Only technically sound performance should be recorded."
    },

    {
        slug: "phase-3-week-6-day-5",
        phase: 3,
        week: 6,
        day: 5,

        title: "Phase 3 Assessment — Capacity",
        mission:
            "Measure the work capacity and lower-body isometric endurance developed across Phase 3, completing this week's two measurement sessions.",

        type: "assessment",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 3, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Air Squat", reps: 8 },
            { name: "Incline Push-Up", reps: 5 },
            { name: "Bird Dog", reps: 4, note: "Two per side." }
        ],

        blocks: [
            {
                name: "Work-Capacity Assessment",
                duration: 12,
                exercises: [
                    {
                        exercise: "push-up",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 0
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 0
                    },
                    {
                        exercise: "squat-thrust",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 0,
                        note: "Step the feet rather than hopping if needed."
                    },
                    {
                        exercise: "mountain-climber",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 0,
                        note: "Five per side. Maintain controlled hip position."
                    }
                ],
                note:
                    "For twelve minutes, repeat 5 push-ups, 10 air squats, 5 squat thrusts, and 10 mountain climbers. Pace sustainable quality work rather than sprinting."
            },
            {
                name: "Wall Sit Assessment",
                rounds: 1,
                exercises: [
                    {
                        exercise: "wall-sit",
                        type: "maximum",
                        instruction: "Maximum clean hold",
                        rest: 120,
                        note:
                            "End the hold when position begins to slide."
                    }
                ]
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 5, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 3,
                unit: "minutes",
                note: "Allow effort and breathing to settle gradually."
            }
        ],

        coachTips: [
            "This is the second of two measurement days this week — treat it as a measurement, not a competition.",
            "For the work-capacity circuit, preserve movement quality even as fatigue rises.",
            "The wall sit is measured by position, not by the clock.",
            "Record results; together with yesterday's strength assessment, they feed the next phase's prescriptions."
        ],

        notes:
            "This is the second of Phase 3's two closing assessments, measuring twelve-minute work capacity and lower-body isometric endurance. Only technically sound performance should be recorded."
    }
];

export function getPhase3Workout(
    slug: string
): Workout | undefined {
    return phase3Workouts.find(
        (workout) => workout.slug === slug
    );
}
