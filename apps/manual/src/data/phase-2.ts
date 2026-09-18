import type { Workout } from "./training-types";

export const phase2Workouts: Workout[] = [
    /*
     * ==========================================================================
     * WEEK 1 — ESTABLISH
     * ==========================================================================
     */

    {
        slug: "phase-2-week-1-day-1",
        phase: 2,
        week: 1,
        day: 1,

        title: "Strength-Endurance I",
        mission:
            "Establish the Phase 2 full-body workload with controlled repeated work and enough recovery to make the workload sustainable.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Air Squat", reps: 10 },
            { name: "Incline Push-Up", reps: 6 },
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
                        target: 4,
                        unit: "reps",
                        rest: 30,
                        note: "Stop before technical failure. Use incline push-ups if needed."
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 12,
                        unit: "reps",
                        rest: 30
                    },
                    {
                        exercise: "walking-lunge",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        rest: 30,
                        note: "Three per leg."
                    },
                    {
                        exercise: "glute-bridge",
                        type: "fixed",
                        sets: 1,
                        target: 12,
                        unit: "reps",
                        rest: 30
                    },
                    {
                        exercise: "plank",
                        type: "fixed",
                        sets: 1,
                        target: 25,
                        unit: "seconds"
                    }
                ],
                note:
                    "Establish a repeatable pace. The final round should remain technically sound."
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
            name: "Push-Up Technique",
            duration: 10,
            description:
                "Optional low-fatigue technique practice. Accumulate clean repetitions without approaching failure.",
            exercises: [
                {
                    exercise: "incline-push-up",
                    type: "optional",
                    sets: 3,
                    target: 5,
                    unit: "reps",
                    rest: 45,
                    note: "Use a stable elevated surface and keep every repetition controlled."
                }
            ]
        },

        coachTips: [
            "Phase 2 starts with repeatable work, not maximum effort.",
            "Use the easier push-up variation before technique deteriorates.",
            "Keep transitions deliberate so the circuit does not become an uncontrolled conditioning test."
        ],

        notes:
            "This session establishes the baseline workload for the Phase 2 strength-endurance progression."
    },

    {
        slug: "phase-2-week-1-day-2",
        phase: 2,
        week: 1,
        day: 2,

        title: "Lower Body + Core I",
        mission:
            "Establish increased lower-body and trunk workload while developing control through repeated unilateral and hip-dominant work.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Air Squat", reps: 10 },
            { name: "Reverse Lunge", reps: 6, note: "Three per side." },
            { name: "Bird Dog", reps: 6, note: "Three per side." }
        ],

        blocks: [
            {
                name: "Lower Body and Core",
                rounds: 3,
                restBetweenRounds: 60,
                exercises: [
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 14,
                        unit: "reps",
                        rest: 30
                    },
                    {
                        exercise: "walking-lunge",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        rest: 30,
                        note: "Four per leg."
                    },
                    {
                        exercise: "glute-bridge",
                        type: "fixed",
                        sets: 1,
                        target: 14,
                        unit: "reps",
                        rest: 30
                    },
                    {
                        exercise: "dead-bug",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        rest: 30,
                        note: "Four per side."
                    },
                    {
                        exercise: "side-plank",
                        type: "fixed",
                        sets: 1,
                        target: 20,
                        unit: "seconds",
                        note: "Hold 10 seconds per side."
                    }
                ],
                note:
                    "Control each repetition and keep the trunk stable during unilateral work."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            { name: "Controlled Breathing", duration: 2, unit: "minutes" }
        ],

        supplemental: {
            name: "Trunk Control",
            duration: 10,
            description:
                "Optional low-fatigue core practice. Keep the effort easy enough to recover fully.",
            exercises: [
                {
                    exercise: "bird-dog",
                    type: "optional",
                    sets: 3,
                    target: 6,
                    unit: "reps",
                    rest: 45,
                    note: "Three per side."
                }
            ]
        },

        coachTips: [
            "Keep the entire foot planted during squats and lunges.",
            "Unilateral work should be controlled rather than rushed.",
            "Brace the trunk without holding your breath."
        ]
    },

    {
        slug: "phase-2-week-1-day-3",
        phase: 2,
        week: 1,
        day: 3,

        title: "Recovery Movement I",
        mission:
            "Recover from the opening workload while maintaining easy movement and controlled trunk mobility.",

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
            "Keep all movement smooth and comfortable.",
            "If fatigue is unusually high, walk and recover instead of completing the movement circuit."
        ]
    },

    {
        slug: "phase-2-week-1-day-4",
        phase: 2,
        week: 1,
        day: 4,

        title: "Upper Body + Core I",
        mission:
            "Establish upper-body strength-endurance through controlled pushing and pulling work while reinforcing trunk control.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Incline Push-Up", reps: 8 },
            { name: "Bird Dog", reps: 6, note: "Three per side." }
        ],

        blocks: [
            {
                name: "Upper Body and Core",
                rounds: 3,
                restBetweenRounds: 60,
                exercises: [
                    {
                        exercise: "push-up",
                        type: "fixed",
                        sets: 1,
                        target: 4,
                        unit: "reps",
                        rest: 30,
                        note: "Use incline push-ups if necessary to preserve clean movement."
                    },
                    {
                        exercise: "inverted-row",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 30,
                        note: "Use a more upright body position if needed. Use only a stable load-bearing support."
                    },
                    {
                        exercise: "plank",
                        type: "fixed",
                        sets: 1,
                        target: 25,
                        unit: "seconds",
                        rest: 30
                    },
                    {
                        exercise: "dead-bug",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        note: "Four per side."
                    }
                ],
                note:
                    "Use an easier pushing or pulling variation to keep the work productive without forcing technical failure."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            { name: "Controlled Breathing", duration: 2, unit: "minutes" }
        ],

        supplemental: {
            name: "Easy Push-Up Volume",
            duration: 10,
            description:
                "Optional submaximal practice. Keep repetitions easy and technically clean.",
            exercises: [
                {
                    exercise: "incline-push-up",
                    type: "optional",
                    sets: 3,
                    target: 6,
                    unit: "reps",
                    rest: 45
                }
            ]
        },

        coachTips: [
            "Standard push-ups are strength-endurance work, not a daily max test.",
            "Use an easier pushing or pulling variation to keep total volume productive.",
            "Keep the ribs and hips controlled during every push-up."
        ]
    },

    {
        slug: "phase-2-week-1-day-5",
        phase: 2,
        week: 1,
        day: 5,

        title: "Conditioning I",
        mission:
            "Introduce greater full-body work capacity through controlled repeated movement and sustainable conditioning.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Air Squat", reps: 10 },
            { name: "Incline Push-Up", reps: 6 }
        ],

        blocks: [
            {
                name: "Conditioning Circuit",
                rounds: 4,
                restBetweenRounds: 45,
                exercises: [
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 20
                    },
                    {
                        exercise: "mountain-climber",
                        type: "fixed",
                        sets: 1,
                        target: 16,
                        unit: "reps",
                        rest: 20,
                        note: "Eight per side. Maintain controlled hip position."
                    },
                    {
                        exercise: "incline-push-up",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        rest: 20
                    },
                    {
                        exercise: "glute-bridge",
                        type: "fixed",
                        sets: 1,
                        target: 12,
                        unit: "reps"
                    }
                ],
                note:
                    "Keep the pace sustainable across all four rounds. Do not sprint the first round."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            { name: "Controlled Breathing", duration: 2, unit: "minutes" }
        ],

        supplemental: {
            name: "Easy Conditioning Walk",
            duration: 10,
            description:
                "Optional easy walking later in the day. Keep the pace conversational.",
            exercises: []
        },

        coachTips: [
            "Pace the entire circuit rather than chasing speed in the first round.",
            "Keep mountain climbers controlled as breathing rate rises.",
            "The goal is sustained quality work, not exhaustion."
        ]
    },

    /*
     * ==========================================================================
     * WEEK 2 — BUILD
     * ==========================================================================
     */

    {
        slug: "phase-2-week-2-day-1",
        phase: 2,
        week: 2,
        day: 1,

        title: "Strength-Endurance II",
        mission:
            "Build full-body strength-endurance by increasing productive work while preserving controlled movement.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Air Squat", reps: 10 },
            { name: "Incline Push-Up", reps: 8 },
            { name: "Bird Dog", reps: 6, note: "Three per side." }
        ],

        blocks: [
            {
                name: "Full Body Strength-Endurance",
                rounds: 3,
                restBetweenRounds: 45,
                exercises: [
                    {
                        exercise: "push-up",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 25,
                        note: "Use an easier variation if five clean repetitions are not available."
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 14,
                        unit: "reps",
                        rest: 25
                    },
                    {
                        exercise: "walking-lunge",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        rest: 25,
                        note: "Four per leg."
                    },
                    {
                        exercise: "glute-bridge",
                        type: "fixed",
                        sets: 1,
                        target: 15,
                        unit: "reps",
                        rest: 25
                    },
                    {
                        exercise: "plank",
                        type: "fixed",
                        sets: 1,
                        target: 30,
                        unit: "seconds"
                    }
                ],
                note:
                    "The primary progression is productive volume. Keep one or two good repetitions in reserve."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            { name: "Controlled Breathing", duration: 2, unit: "minutes" }
        ],

        supplemental: {
            name: "Push-Up Technique",
            duration: 10,
            description:
                "Optional technique work using an easier variation. Do not approach failure.",
            exercises: [
                {
                    exercise: "incline-push-up",
                    type: "optional",
                    sets: 3,
                    target: 6,
                    unit: "reps",
                    rest: 45
                }
            ]
        },

        coachTips: [
            "The reduced between-round rest is deliberate; do not compensate by rushing repetitions.",
            "Keep push-ups technically clean even as total work increases.",
            "If the final round becomes sloppy, hold the workload rather than forcing it."
        ]
    },

    {
        slug: "phase-2-week-2-day-2",
        phase: 2,
        week: 2,
        day: 2,

        title: "Lower Body + Core II",
        mission:
            "Build lower-body and trunk capacity through increased work while maintaining balance and controlled unilateral movement.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Air Squat", reps: 10 },
            { name: "Walking Lunge", reps: 6, note: "Three per side." },
            { name: "Dead Bug", reps: 6, note: "Three per side." }
        ],

        blocks: [
            {
                name: "Lower Body and Core",
                rounds: 3,
                restBetweenRounds: 45,
                exercises: [
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 16,
                        unit: "reps",
                        rest: 25
                    },
                    {
                        exercise: "walking-lunge",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 25,
                        note: "Five per leg."
                    },
                    {
                        exercise: "glute-bridge",
                        type: "fixed",
                        sets: 1,
                        target: 16,
                        unit: "reps",
                        rest: 25
                    },
                    {
                        exercise: "dead-bug",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 25,
                        note: "Five per side."
                    },
                    {
                        exercise: "side-plank",
                        type: "fixed",
                        sets: 1,
                        target: 24,
                        unit: "seconds",
                        note: "12 seconds per side."
                    }
                ],
                note:
                    "Maintain the same movement quality from the first round through the last."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            { name: "Controlled Breathing", duration: 2, unit: "minutes" }
        ],

        supplemental: {
            name: "Core Control",
            duration: 10,
            description:
                "Optional easy trunk practice. Keep the session below the level that creates next-day fatigue.",
            exercises: [
                {
                    exercise: "bird-dog",
                    type: "optional",
                    sets: 3,
                    target: 6,
                    unit: "reps",
                    rest: 45,
                    note: "Three per side."
                }
            ]
        },

        coachTips: [
            "Use a controlled stride during lunges instead of reaching for distance.",
            "Keep the pelvis steady during side planks.",
            "Higher volume is useful only while movement remains controlled."
        ]
    },

    {
        slug: "phase-2-week-2-day-3",
        phase: 2,
        week: 2,
        day: 3,

        title: "Recovery Movement II",
        mission:
            "Provide active recovery during the building week while maintaining easy movement and trunk control.",

        type: "recovery",
        duration: 30,

        warmup: [
            { name: "Easy Walking", duration: 5, unit: "minutes" }
        ],

        blocks: [
            {
                name: "Recovery Movement",
                rounds: 2,
                restBetweenRounds: 30,
                exercises: [
                    {
                        exercise: "bird-dog",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        note: "Three per side."
                    },
                    {
                        exercise: "dead-bug",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        note: "Three per side."
                    },
                    {
                        exercise: "glute-bridge",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps"
                    }
                ],
                note:
                    "Keep the effort easy and the movement controlled. Do not add extra rounds."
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
                "Optional easy walking. Use a pace that allows comfortable conversation.",
            exercises: []
        },

        coachTips: [
            "Recovery work should reduce accumulated fatigue, not add to it.",
            "Use slow, deliberate trunk movements.",
            "If you feel unusually worn down, reduce the movement circuit or walk only."
        ]
    },

    {
        slug: "phase-2-week-2-day-4",
        phase: 2,
        week: 2,
        day: 4,

        title: "Upper Body + Core II",
        mission:
            "Build upper-body strength-endurance through additional productive pushing and pulling work while preserving trunk control.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Incline Push-Up", reps: 8 },
            { name: "Plank", duration: 20, unit: "seconds" }
        ],

        blocks: [
            {
                name: "Upper Body and Core",
                rounds: 3,
                restBetweenRounds: 45,
                exercises: [
                    {
                        exercise: "push-up",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 25,
                        note: "Use incline push-ups when standard repetitions cannot remain clean."
                    },
                    {
                        exercise: "inverted-row",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        rest: 25,
                        note: "Use a more upright body position if needed. Use only a stable load-bearing support."
                    },
                    {
                        exercise: "plank",
                        type: "fixed",
                        sets: 1,
                        target: 30,
                        unit: "seconds",
                        rest: 25
                    },
                    {
                        exercise: "dead-bug",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        note: "Five per side."
                    }
                ],
                note:
                    "The additional work comes from volume and shorter planned rest, not from pushing or pulling every set to failure."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            { name: "Controlled Breathing", duration: 2, unit: "minutes" }
        ],

        supplemental: {
            name: "Easy Pressing Volume",
            duration: 10,
            description:
                "Optional incline push-up practice. Keep the effort comfortably submaximal.",
            exercises: [
                {
                    exercise: "incline-push-up",
                    type: "optional",
                    sets: 3,
                    target: 6,
                    unit: "reps",
                    rest: 45
                }
            ]
        },

        coachTips: [
            "Do not let shorter rest turn into rushed repetitions.",
            "Keep the shoulder blades and trunk controlled throughout each push-up.",
            "If a pushing or pulling movement deteriorates, switch to an easier variation instead of grinding out poor repetitions."
        ]
    },

    {
        slug: "phase-2-week-2-day-5",
        phase: 2,
        week: 2,
        day: 5,

        title: "Conditioning II",
        mission:
            "Build conditioning and work capacity by increasing total circuit work while maintaining a sustainable pace.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Air Squat", reps: 10 },
            { name: "Mountain Climber", reps: 10, note: "Five per side." }
        ],

        blocks: [
            {
                name: "Conditioning Circuit",
                rounds: 4,
                restBetweenRounds: 30,
                exercises: [
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 12,
                        unit: "reps",
                        rest: 15
                    },
                    {
                        exercise: "mountain-climber",
                        type: "fixed",
                        sets: 1,
                        target: 20,
                        unit: "reps",
                        rest: 15,
                        note: "Ten per side."
                    },
                    {
                        exercise: "incline-push-up",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        rest: 15
                    },
                    {
                        exercise: "walking-lunge",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        note: "Three per leg."
                    },
                    {
                        exercise: "plank",
                        type: "fixed",
                        sets: 1,
                        target: 20,
                        unit: "seconds"
                    }
                ],
                note:
                    "Increase total work without sprinting. Maintain a pace that can be repeated for all four rounds."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            { name: "Controlled Breathing", duration: 2, unit: "minutes" }
        ],

        supplemental: {
            name: "Easy Conditioning Walk",
            duration: 10,
            description:
                "Optional easy walking later in the day. Keep the effort low.",
            exercises: []
        },

        coachTips: [
            "Start slower than your fastest sustainable pace.",
            "Keep the mountain-climber movement controlled as fatigue rises.",
            "The objective is more quality work, not a faster first round."
        ]
    },

    /*
     * ==========================================================================
     * WEEK 3 — CHALLENGE
     * ==========================================================================
     */

    {
        slug: "phase-2-week-3-day-1",
        phase: 2,
        week: 3,
        day: 1,

        title: "Strength-Endurance III",
        mission:
            "Deliver the highest full-body strength-endurance challenge of Phase 2 while maintaining technically sound movement.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Air Squat", reps: 10 },
            { name: "Incline Push-Up", reps: 8 },
            { name: "Bird Dog", reps: 6, note: "Three per side." }
        ],

        blocks: [
            {
                name: "Full Body Strength-Endurance",
                rounds: 4,
                restBetweenRounds: 45,
                exercises: [
                    {
                        exercise: "push-up",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 20,
                        note: "Stop the set if technical quality changes. Use incline push-ups as needed."
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 15,
                        unit: "reps",
                        rest: 20
                    },
                    {
                        exercise: "walking-lunge",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 20,
                        note: "Five per leg."
                    },
                    {
                        exercise: "glute-bridge",
                        type: "fixed",
                        sets: 1,
                        target: 16,
                        unit: "reps",
                        rest: 20
                    },
                    {
                        exercise: "plank",
                        type: "fixed",
                        sets: 1,
                        target: 30,
                        unit: "seconds"
                    }
                ],
                note:
                    "This is the highest strength-endurance workload of the phase. Keep the pace controlled and reserve effort for the final round."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            { name: "Controlled Breathing", duration: 2, unit: "minutes" }
        ],

        supplemental: {
            name: "Recovery-Focused Push-Up Practice",
            duration: 10,
            description:
                "Optional only if the primary session was well tolerated. Use easy incline push-ups.",
            exercises: [
                {
                    exercise: "incline-push-up",
                    type: "optional",
                    sets: 2,
                    target: 6,
                    unit: "reps",
                    rest: 60
                }
            ]
        },

        coachTips: [
            "This is a developmental challenge, not a maximum test.",
            "Protect the final round by pacing the first three.",
            "A clean reduction in repetitions is preferable to technical failure."
        ]
    },

    {
        slug: "phase-2-week-3-day-2",
        phase: 2,
        week: 3,
        day: 2,

        title: "Lower Body + Core III",
        mission:
            "Challenge lower-body and trunk capacity with the highest planned workload of the phase while preserving unilateral control.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Air Squat", reps: 10 },
            { name: "Walking Lunge", reps: 6, note: "Three per side." },
            { name: "Dead Bug", reps: 6, note: "Three per side." }
        ],

        blocks: [
            {
                name: "Lower Body and Core",
                rounds: 4,
                restBetweenRounds: 45,
                exercises: [
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 16,
                        unit: "reps",
                        rest: 20
                    },
                    {
                        exercise: "walking-lunge",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 20,
                        note: "Five per leg."
                    },
                    {
                        exercise: "glute-bridge",
                        type: "fixed",
                        sets: 1,
                        target: 18,
                        unit: "reps",
                        rest: 20
                    },
                    {
                        exercise: "dead-bug",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps",
                        rest: 20,
                        note: "Five per side."
                    },
                    {
                        exercise: "side-plank",
                        type: "fixed",
                        sets: 1,
                        target: 28,
                        unit: "seconds",
                        note: "14 seconds per side."
                    }
                ],
                note:
                    "The challenge comes from total work. Keep each unilateral repetition balanced and controlled."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            { name: "Controlled Breathing", duration: 2, unit: "minutes" }
        ],

        coachTips: [
            "Keep the lunge stride consistent from side to side.",
            "Do not let fatigue cause the pelvis to rotate during trunk work.",
            "If form deteriorates, reduce the current set rather than accelerating through it."
        ]
    },

    {
        slug: "phase-2-week-3-day-3",
        phase: 2,
        week: 3,
        day: 3,

        title: "Recovery Movement III",
        mission:
            "Absorb the first half of the developmental peak through low-demand movement and deliberate recovery.",

        type: "recovery",
        duration: 30,

        warmup: [
            { name: "Easy Walking", duration: 5, unit: "minutes" }
        ],

        blocks: [
            {
                name: "Recovery Movement",
                rounds: 2,
                restBetweenRounds: 30,
                exercises: [
                    {
                        exercise: "bird-dog",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        note: "Three per side."
                    },
                    {
                        exercise: "dead-bug",
                        type: "fixed",
                        sets: 1,
                        target: 6,
                        unit: "reps",
                        note: "Three per side."
                    },
                    {
                        exercise: "glute-bridge",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps"
                    }
                ],
                note:
                    "Keep the effort very easy. Do not add repetitions or rounds because the movement feels comfortable."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 12, unit: "minutes" },
            { name: "Controlled Breathing", duration: 3, unit: "minutes" }
        ],

        supplemental: {
            name: "Recovery Walk",
            duration: 10,
            description:
                "Optional easy walking only. Skip supplemental work if fatigue from Monday or Tuesday remains elevated.",
            exercises: []
        },

        coachTips: [
            "Wednesday protects the quality of the second half of the week.",
            "Keep the pace conversational.",
            "More work is not automatically better on a recovery day."
        ]
    },

    {
        slug: "phase-2-week-3-day-4",
        phase: 2,
        week: 3,
        day: 4,

        title: "Upper Body + Core III",
        mission:
            "Deliver the highest planned upper-body and trunk workload of Phase 2 through controlled pushing and pulling while preserving clean mechanics.",
        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Incline Push-Up", reps: 8 },
            { name: "Plank", duration: 20, unit: "seconds" }
        ],

        blocks: [
            {
                name: "Upper Body and Core",
                rounds: 4,
                restBetweenRounds: 45,
                exercises: [
                    {
                        exercise: "push-up",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 20,
                        note: "Use incline push-ups if standard repetitions lose quality."
                    },
                    {
                        exercise: "inverted-row",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        rest: 20,
                        note: "Use a more upright body position if needed. Use only a stable load-bearing support."
                    },
                    {
                        exercise: "plank",
                        type: "fixed",
                        sets: 1,
                        target: 30,
                        unit: "seconds",
                        rest: 20
                    },
                    {
                        exercise: "side-plank",
                        type: "fixed",
                        sets: 1,
                        target: 24,
                        unit: "seconds",
                        note: "12 seconds per side."
                    }
                ],
                note:
                    "This is the highest upper-body workload of the phase. Maintain a rigid trunk and controlled pushing and pulling mechanics."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            { name: "Controlled Breathing", duration: 2, unit: "minutes" }
        ],

        coachTips: [
            "Do not turn the final round into a max-effort push-up test.",
            "Keep the hips from sagging or lifting during all trunk work.",
            "Use easier pushing or pulling variations to maintain productive volume when necessary."
        ]
    },

    {
        slug: "phase-2-week-3-day-5",
        phase: 2,
        week: 3,
        day: 5,

        title: "Conditioning III",
        mission:
            "Reach the highest planned conditioning and work-capacity demand of Phase 2 while maintaining controlled movement under fatigue.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Air Squat", reps: 10 },
            { name: "Mountain Climber", reps: 10, note: "Five per side." }
        ],

        blocks: [
            {
                name: "Conditioning Circuit",
                rounds: 5,
                restBetweenRounds: 30,
                exercises: [
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 12,
                        unit: "reps",
                        rest: 15
                    },
                    {
                        exercise: "mountain-climber",
                        type: "fixed",
                        sets: 1,
                        target: 20,
                        unit: "reps",
                        rest: 15,
                        note: "Ten per side."
                    },
                    {
                        exercise: "incline-push-up",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        rest: 15
                    },
                    {
                        exercise: "walking-lunge",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        rest: 15,
                        note: "Four per leg."
                    },
                    {
                        exercise: "plank",
                        type: "fixed",
                        sets: 1,
                        target: 20,
                        unit: "seconds"
                    }
                ],
                note:
                    "This is the highest conditioning workload of the phase. Maintain a repeatable pace through all five rounds."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            { name: "Controlled Breathing", duration: 3, unit: "minutes" }
        ],

        coachTips: [
            "The correct pace is one you can maintain without losing movement control.",
            "Do not race the final round simply because it is the last round.",
            "If breathing becomes difficult enough to compromise technique, slow the pace."
        ]
    },

    /*
     * ==========================================================================
     * WEEK 4 — CONSOLIDATE
     * ==========================================================================
     */

    {
        slug: "phase-2-week-4-day-1",
        phase: 2,
        week: 4,
        day: 1,

        title: "Strength-Endurance IV",
        mission:
            "Consolidate the strength-endurance developed during Phase 2 without adding unnecessary fatigue before assessment.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Air Squat", reps: 10 },
            { name: "Incline Push-Up", reps: 6 },
            { name: "Bird Dog", reps: 6, note: "Three per side." }
        ],

        blocks: [
            {
                name: "Full Body Consolidation",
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
                        note: "Stop before technical failure. Use an easier variation when needed."
                    },
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 14,
                        unit: "reps",
                        rest: 30
                    },
                    {
                        exercise: "walking-lunge",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        rest: 30,
                        note: "Four per leg."
                    },
                    {
                        exercise: "glute-bridge",
                        type: "fixed",
                        sets: 1,
                        target: 14,
                        unit: "reps",
                        rest: 30
                    },
                    {
                        exercise: "plank",
                        type: "fixed",
                        sets: 1,
                        target: 30,
                        unit: "seconds"
                    }
                ],
                note:
                    "Hold a familiar workload and finish with recovery margin. This is consolidation, not a new peak."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 3, unit: "minutes" },
            { name: "Controlled Breathing", duration: 2, unit: "minutes" }
        ],

        coachTips: [
            "Do not chase extra repetitions because the prescribed work feels familiar.",
            "Use this session to reinforce the movement quality developed during the phase.",
            "Leave enough recovery capacity for the remainder of assessment week."
        ]
    },

    {
        slug: "phase-2-week-4-day-2",
        phase: 2,
        week: 4,
        day: 2,

        title: "Lower Body + Core IV",
        mission:
            "Consolidate lower-body and trunk capacity while reducing unnecessary fatigue before the Phase 2 assessment.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Air Squat", reps: 10 },
            { name: "Walking Lunge", reps: 6, note: "Three per side." },
            { name: "Dead Bug", reps: 6, note: "Three per side." }
        ],

        blocks: [
            {
                name: "Lower Body and Core Consolidation",
                rounds: 3,
                restBetweenRounds: 60,
                exercises: [
                    {
                        exercise: "air-squat",
                        type: "fixed",
                        sets: 1,
                        target: 15,
                        unit: "reps",
                        rest: 30
                    },
                    {
                        exercise: "walking-lunge",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        rest: 30,
                        note: "Four per leg."
                    },
                    {
                        exercise: "glute-bridge",
                        type: "fixed",
                        sets: 1,
                        target: 15,
                        unit: "reps",
                        rest: 30
                    },
                    {
                        exercise: "dead-bug",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        rest: 30,
                        note: "Four per side."
                    },
                    {
                        exercise: "side-plank",
                        type: "fixed",
                        sets: 1,
                        target: 24,
                        unit: "seconds",
                        note: "12 seconds per side."
                    }
                ],
                note:
                    "Maintain capacity without extending the workload. Finish feeling capable of recovery."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 4, unit: "minutes" },
            { name: "Controlled Breathing", duration: 2, unit: "minutes" }
        ],

        coachTips: [
            "This is a maintenance and consolidation session.",
            "Keep unilateral movement symmetrical and controlled.",
            "Do not add extra core work after the prescribed session."
        ]
    },

    {
        slug: "phase-2-week-4-day-3",
        phase: 2,
        week: 4,
        day: 3,

        title: "Assessment Recovery",
        mission:
            "Reduce accumulated fatigue and prepare the trainee to perform the final Phase 2 assessment with useful recovery.",

        type: "recovery",
        duration: 30,

        warmup: [
            { name: "Easy Walking", duration: 5, unit: "minutes" }
        ],

        blocks: [
            {
                name: "Assessment-Week Movement",
                rounds: 1,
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
                        note: "Three per side."
                    },
                    {
                        exercise: "glute-bridge",
                        type: "fixed",
                        sets: 1,
                        target: 10,
                        unit: "reps"
                    }
                ],
                note:
                    "Keep the session deliberately easy. The purpose is recovery and movement, not fitness development."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 12, unit: "minutes" },
            {
                name: "Controlled Breathing",
                duration: 3,
                unit: "minutes",
                note: "Finish relaxed and allow breathing to return comfortably toward baseline."
            }
        ],

        supplemental: {
            name: "Optional Recovery Walk",
            duration: 10,
            description:
                "Optional easy walking only. Skip it if additional activity would interfere with recovery.",
            exercises: []
        },

        coachTips: [
            "The best preparation for assessment is adequate recovery.",
            "Do not use today to make up missed training.",
            "Arrive at the assessment with energy available for performance."
        ]
    },

    {
        slug: "phase-2-week-4-day-4",
        phase: 2,
        week: 4,
        day: 4,

        title: "Upper Body Consolidation",
        mission:
            "Maintain upper-body pushing, pulling, and trunk capability with controlled work while preserving recovery for the Phase 2 assessment.",

        type: "training",
        duration: 30,

        warmup: [
            { name: "March in Place", duration: 2, unit: "minutes" },
            { name: "Arm Circles", duration: 30, unit: "seconds" },
            { name: "Incline Push-Up", reps: 6 },
            { name: "Plank", duration: 20, unit: "seconds" }
        ],

        blocks: [
            {
                name: "Upper Body Consolidation",
                rounds: 3,
                restBetweenRounds: 60,
                exercises: [
                    {
                        exercise: "push-up",
                        type: "fixed",
                        sets: 1,
                        target: 4,
                        unit: "reps",
                        rest: 30,
                        note: "Keep repetitions submaximal and technically clean."
                    },
                    {
                        exercise: "inverted-row",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 30,
                        note: "Use a more upright body position if needed. Use only a stable load-bearing support."
                    },
                    {
                        exercise: "plank",
                        type: "fixed",
                        sets: 1,
                        target: 25,
                        unit: "seconds",
                        rest: 30
                    },
                    {
                        exercise: "dead-bug",
                        type: "fixed",
                        sets: 1,
                        target: 8,
                        unit: "reps",
                        note: "Four per side."
                    }
                ],
                note:
                    "Keep the workload familiar and controlled. Do not turn this into a final hard session."
            }
        ],

        recovery: [
            { name: "Easy Walking", duration: 4, unit: "minutes" },
            { name: "Controlled Breathing", duration: 2, unit: "minutes" }
        ],

        coachTips: [
            "Finish with recovery capacity remaining.",
            "Use only a stable support for inverted rows and keep the pulling work submaximal.",
            "Do not test yourself during today's push-ups.",
            "The goal is to maintain readiness, not create a new training stimulus."
        ]
    },

    {
        slug: "phase-2-week-4-day-5",
        phase: 2,
        week: 4,
        day: 5,

        title: "Phase 2 Assessment",
        mission:
            "Measure the capabilities developed during Phase 2 and establish performance information for the transition into the next training phase.",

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
            },
            {
                name: "Work-Capacity Assessment",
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
                        exercise: "inverted-row",
                        type: "fixed",
                        sets: 1,
                        target: 5,
                        unit: "reps",
                        rest: 0,
                        note: "Use the same support and body position recorded above."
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
                    "For six minutes, repeat 5 push-ups, 10 air squats, 5 inverted rows, and 10 mountain climbers. Pace sustainable quality work rather than sprinting."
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
            "Treat this as a measurement session, not a competition.",
            "Use the same movement standards practiced throughout Phase 2.",
            "For the work-capacity circuit, preserve movement quality even as fatigue rises.",
            "Record results and useful observations so the next phase can be planned from actual performance."

        ],

        notes:
            "Phase 2 assessment measures upper-body pushing, upper-body pulling, lower-body endurance, trunk endurance, and sustained work capacity. Only technically sound performance should be recorded."
    }
];

export function getPhase2Workout(
    slug: string
): Workout | undefined {
    return phase2Workouts.find(
        (workout) => workout.slug === slug
    );
}
