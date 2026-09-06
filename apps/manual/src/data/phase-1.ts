import type { Workout } from "./training-types";

export const phase1Workouts: Workout[] = [
  /*
   * ==========================================================================
   * WEEK 1 — ESTABLISH THE FOUNDATION
   * ==========================================================================
   */

  {
    slug: "week-1-day-1",
    phase: 1,
    week: 1,
    day: 1,

    title: "Foundation",
    mission:
      "Establish movement quality, controlled effort, and the habit of completing a structured training session.",

    type: "training",
    duration: 30,

    warmup: [
      {
        name: "March in Place",
        duration: 2,
        unit: "minutes"
      },
      {
        name: "Arm Circles",
        duration: 30,
        unit: "seconds"
      },
      {
        name: "Air Squat",
        reps: 10
      },
      {
        name: "Standing Hip Hinge",
        reps: 10
      }
    ],

    blocks: [
      {
        name: "Foundation Circuit",
        rounds: 3,
        restBetweenRounds: 60,

        exercises: [
          {
            exercise: "push-up",
            type: "fixed",
            sets: 1,
            target: 3,
            unit: "reps",
            rest: 30,
            note: "Stop well before technical failure."
          },
          {
            exercise: "air-squat",
            type: "fixed",
            sets: 1,
            target: 10,
            unit: "reps",
            rest: 30
          },
          {
            exercise: "glute-bridge",
            type: "fixed",
            sets: 1,
            target: 10,
            unit: "reps",
            rest: 30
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
          "Move deliberately. The objective is consistent, technically sound repetitions."
      }
    ],

    recovery: [
      {
        name: "Easy Walking",
        duration: 2,
        unit: "minutes"
      },
      {
        name: "Controlled Breathing",
        duration: 2,
        unit: "minutes",
        note: "Breathe slowly and allow your heart rate to settle."
      }
    ],

    supplemental: {
      name: "Push-Up Technique Practice",
      duration: 10,
      description:
        "Optional technique practice. Accumulate easy push-up repetitions without approaching failure.",

      exercises: [
        {
          exercise: "push-up",
          type: "optional",
          sets: 3,
          target: 2,
          unit: "reps",
          rest: 60,
          note:
            "Use an easier variation if necessary. Every repetition should be clean."
        }
      ]
    },

    coachTips: [
      "The first week is about establishing consistency, not proving maximum strength.",
      "Leave repetitions in reserve. Do not train to failure.",
      "If technique deteriorates, reduce the repetition target or use an easier variation."
    ],

    notes:
      "Record how the session felt. Do not worry about matching future performance yet."
  },

  {
    slug: "week-1-day-2",
    phase: 1,
    week: 1,
    day: 2,

    title: "Legs and Core",
    mission:
      "Build lower-body control and introduce sustained trunk stability without excessive fatigue.",

    type: "training",
    duration: 30,

    warmup: [
      {
        name: "March in Place",
        duration: 2,
        unit: "minutes"
      },
      {
        name: "Air Squat",
        reps: 10
      },
      {
        name: "Reverse Lunge",
        reps: 5,
        note: "Per side."
      }
    ],

    blocks: [
      {
        name: "Lower Body Circuit",
        rounds: 3,
        restBetweenRounds: 60,

        exercises: [
          {
            exercise: "air-squat",
            type: "fixed",
            sets: 1,
            target: 10,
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
            note: "Three controlled repetitions per leg."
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
            exercise: "dead-bug",
            type: "fixed",
            sets: 1,
            target: 6,
            unit: "reps",
            note: "Three controlled repetitions per side."
          }
        ]
      }
    ],

    recovery: [
      {
        name: "Easy Walking",
        duration: 3,
        unit: "minutes"
      },
      {
        name: "Controlled Breathing",
        duration: 2,
        unit: "minutes"
      }
    ],

    supplemental: {
      name: "Core Technique",
      duration: 10,
      description:
        "Optional low-fatigue trunk practice. Quality is more important than volume.",
      exercises: [
        {
          exercise: "bird-dog",
          type: "optional",
          sets: 3,
          target: 4,
          unit: "reps",
          rest: 45,
          note: "Two repetitions per side."
        }
      ]
    },

    coachTips: [
      "Keep the knee tracking in line with the foot during squats and lunges.",
      "Control the lowering phase rather than dropping into each repetition.",
      "Core work should feel controlled rather than exhausting."
    ]
  },

  {
    slug: "week-1-day-3",
    phase: 1,
    week: 1,
    day: 3,

    title: "Recovery March",
    mission:
      "Recover from the first two training sessions while maintaining the habit of daily movement.",

    type: "recovery",
    duration: 30,

    warmup: [
      {
        name: "Easy Walking",
        duration: 5,
        unit: "minutes"
      }
    ],

    blocks: [
      {
        name: "Movement Session",
        rounds: 1,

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
            exercise: "air-squat",
            type: "fixed",
            sets: 1,
            target: 10,
            unit: "reps"
          }
        ],

        note:
          "Keep the entire session easy. This is recovery, not conditioning."
      }
    ],

    recovery: [
      {
        name: "Easy Walking",
        duration: 10,
        unit: "minutes"
      },
      {
        name: "Controlled Breathing",
        duration: 3,
        unit: "minutes"
      }
    ],

    supplemental: {
      name: "Mobility Walk",
      duration: 10,
      description:
        "Optional easy walking. Keep the pace conversational and relaxed.",
      exercises: []
    },

    coachTips: [
      "Recovery sessions should leave you feeling better than when you started.",
      "Do not turn an easy day into a hidden hard workout.",
      "If you are unusually fatigued, simply walk and recover."
    ]
  },

  {
    slug: "week-1-day-4",
    phase: 1,
    week: 1,
    day: 4,

    title: "Upper Body and Core",
    mission:
      "Build pressing strength through submaximal push-up practice while developing trunk stability.",

    type: "training",
    duration: 30,

    warmup: [
      {
        name: "March in Place",
        duration: 2,
        unit: "minutes"
      },
      {
        name: "Arm Circles",
        duration: 30,
        unit: "seconds"
      },
      {
        name: "Incline Push-Up",
        reps: 8
      },
      {
        name: "Bird Dog",
        reps: 6
      }
    ],

    blocks: [
      {
        name: "Upper Body Circuit",
        rounds: 3,
        restBetweenRounds: 60,

        exercises: [
          {
            exercise: "push-up",
            type: "fixed",
            sets: 1,
            target: 3,
            unit: "reps",
            rest: 30
          },
          {
            exercise: "incline-push-up",
            type: "fixed",
            sets: 1,
            target: 5,
            unit: "reps",
            rest: 30,
            note:
              "Use the incline variation if standard push-ups become technically difficult."
          },
          {
            exercise: "bird-dog",
            type: "fixed",
            sets: 1,
            target: 6,
            unit: "reps",
            rest: 30,
            note: "Three per side."
          },
          {
            exercise: "side-plank",
            type: "fixed",
            sets: 1,
            target: 15,
            unit: "seconds",
            note: "Per side."
          }
        ]
      }
    ],

    recovery: [
      {
        name: "Easy Walking",
        duration: 3,
        unit: "minutes"
      },
      {
        name: "Controlled Breathing",
        duration: 2,
        unit: "minutes"
      }
    ],

    supplemental: {
      name: "Push-Up Technique Practice",
      duration: 10,
      description:
        "Optional easy technique practice. Never take these sets to failure.",
      exercises: [
        {
          exercise: "incline-push-up",
          type: "optional",
          sets: 3,
          target: 5,
          unit: "reps",
          rest: 60
        }
      ]
    },

    coachTips: [
      "Keep your body rigid during the push-up rather than allowing the hips to sag.",
      "The incline push-up is a training variation, not a lesser exercise.",
      "Quality repetitions build the foundation for later volume."
    ]
  },

  {
    slug: "week-1-day-5",
    phase: 1,
    week: 1,
    day: 5,

    title: "Full Body",
    mission:
      "Finish the first training week with controlled full-body work while preserving recovery for the weekend.",

    type: "training",
    duration: 30,

    warmup: [
      {
        name: "March in Place",
        duration: 2,
        unit: "minutes"
      },
      {
        name: "Air Squat",
        reps: 10
      },
      {
        name: "Arm Circles",
        duration: 30,
        unit: "seconds"
      }
    ],

    blocks: [
      {
        name: "Full Body Circuit",
        rounds: 3,
        restBetweenRounds: 60,

        exercises: [
          {
            exercise: "push-up",
            type: "fixed",
            sets: 1,
            target: 3,
            unit: "reps",
            rest: 30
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
            exercise: "mountain-climber",
            type: "fixed",
            sets: 1,
            target: 20,
            unit: "reps",
            note: "Ten per side."
          },
          {
            exercise: "plank",
            type: "fixed",
            sets: 1,
            target: 20,
            unit: "seconds"
          }
        ]
      }
    ],

    recovery: [
      {
        name: "Easy Walking",
        duration: 3,
        unit: "minutes"
      },
      {
        name: "Controlled Breathing",
        duration: 2,
        unit: "minutes"
      }
    ],

    supplemental: {
      name: "Recovery Walk",
      duration: 10,
      description:
        "Optional easy walking later in the day.",
      exercises: []
    },

    coachTips: [
      "Finish the week with energy left in reserve.",
      "The ability to recover is part of physical fitness.",
      "Record any movement that felt unusually difficult."
    ]
  },

  /*
   * ==========================================================================
   * WEEK 2 — BUILD CAPACITY
   * ==========================================================================
   */

  {
    slug: "week-2-day-1",
    phase: 1,
    week: 2,
    day: 1,

    title: "Foundation Plus",
    mission:
      "Increase training volume slightly while preserving the movement standards established during Week 1.",

    type: "training",
    duration: 30,

    warmup: [
      {
        name: "March in Place",
        duration: 2,
        unit: "minutes"
      },
      {
        name: "Arm Circles",
        duration: 30,
        unit: "seconds"
      },
      {
        name: "Air Squat",
        reps: 12
      }
    ],

    blocks: [
      {
        name: "Foundation Circuit",
        rounds: 3,
        restBetweenRounds: 60,

        exercises: [
          {
            exercise: "push-up",
            type: "fixed",
            sets: 1,
            target: 4,
            unit: "reps",
            rest: 30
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
        ]
      }
    ],

    recovery: [
      {
        name: "Easy Walking",
        duration: 3,
        unit: "minutes"
      },
      {
        name: "Controlled Breathing",
        duration: 2,
        unit: "minutes"
      }
    ],

    supplemental: {
      name: "Push-Up Practice",
      duration: 10,
      description:
        "Optional submaximal practice.",
      exercises: [
        {
          exercise: "push-up",
          type: "optional",
          sets: 3,
          target: 2,
          unit: "reps",
          rest: 60
        }
      ]
    },

    coachTips: [
      "Increase volume gradually rather than chasing fatigue.",
      "Keep every push-up technically clean.",
      "If four repetitions compromise form, use three."
    ]
  },

  {
    slug: "week-2-day-2",
    phase: 1,
    week: 2,
    day: 2,

    title: "Lower Body Strength",
    mission:
      "Develop stronger and more controlled lower-body movement.",

    type: "training",
    duration: 30,

    warmup: [
      {
        name: "March in Place",
        duration: 2,
        unit: "minutes"
      },
      {
        name: "Air Squat",
        reps: 12
      },
      {
        name: "Reverse Lunge",
        reps: 6,
        note: "Per side."
      }
    ],

    blocks: [
      {
        name: "Lower Body Circuit",
        rounds: 3,
        restBetweenRounds: 60,

        exercises: [
          {
            exercise: "air-squat",
            type: "fixed",
            sets: 1,
            target: 12,
            unit: "reps"
          },
          {
            exercise: "walking-lunge",
            type: "fixed",
            sets: 1,
            target: 8,
            unit: "reps",
            note: "Four per leg."
          },
          {
            exercise: "glute-bridge",
            type: "fixed",
            sets: 1,
            target: 15,
            unit: "reps"
          },
          {
            exercise: "dead-bug",
            type: "fixed",
            sets: 1,
            target: 8,
            unit: "reps",
            note: "Four per side."
          }
        ]
      }
    ],

    recovery: [
      {
        name: "Easy Walking",
        duration: 3,
        unit: "minutes"
      },
      {
        name: "Controlled Breathing",
        duration: 2,
        unit: "minutes"
      }
    ],

    supplemental: {
      name: "Bird Dog Practice",
      duration: 10,
      description:
        "Optional trunk-control practice.",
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
      "Keep every lunge controlled.",
      "Do not sacrifice balance for additional repetitions.",
      "Use slow, deliberate core repetitions."
    ]
  },

  {
    slug: "week-2-day-3",
    phase: 1,
    week: 2,
    day: 3,

    title: "Recovery March",
    mission:
      "Maintain movement while allowing accumulated training fatigue to dissipate.",

    type: "recovery",
    duration: 30,

    warmup: [
      {
        name: "Easy Walking",
        duration: 5,
        unit: "minutes"
      }
    ],

    blocks: [
      {
        name: "Movement Maintenance",
        rounds: 1,

        exercises: [
          {
            exercise: "bird-dog",
            type: "fixed",
            sets: 1,
            target: 8,
            unit: "reps",
            note: "Four per side."
          },
          {
            exercise: "dead-bug",
            type: "fixed",
            sets: 1,
            target: 8,
            unit: "reps",
            note: "Four per side."
          },
          {
            exercise: "air-squat",
            type: "fixed",
            sets: 1,
            target: 10,
            unit: "reps"
          }
        ]
      }
    ],

    recovery: [
      {
        name: "Easy Walking",
        duration: 12,
        unit: "minutes"
      },
      {
        name: "Controlled Breathing",
        duration: 3,
        unit: "minutes"
      }
    ],

    supplemental: {
      name: "Easy Walk",
      duration: 10,
      description:
        "Optional low-intensity walking.",
      exercises: []
    },

    coachTips: [
      "This session should feel easy.",
      "Use the day to assess how your body feels before Thursday.",
      "Recovery is training."
    ]
  },

  {
    slug: "week-2-day-4",
    phase: 1,
    week: 2,
    day: 4,

    title: "Upper Body Progression",
    mission:
      "Increase pressing volume while reinforcing strong trunk position.",

    type: "training",
    duration: 30,

    warmup: [
      {
        name: "March in Place",
        duration: 2,
        unit: "minutes"
      },
      {
        name: "Arm Circles",
        duration: 30,
        unit: "seconds"
      },
      {
        name: "Incline Push-Up",
        reps: 8
      },
      {
        name: "Bird Dog",
        reps: 6
      }
    ],

    blocks: [
      {
        name: "Upper Body Circuit",
        rounds: 3,
        restBetweenRounds: 60,

        exercises: [
          {
            exercise: "push-up",
            type: "fixed",
            sets: 1,
            target: 4,
            unit: "reps",
            rest: 30
          },
          {
            exercise: "incline-push-up",
            type: "fixed",
            sets: 1,
            target: 6,
            unit: "reps",
            rest: 30
          },
          {
            exercise: "bird-dog",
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
            note: "Per side."
          }
        ]
      }
    ],

    recovery: [
      {
        name: "Easy Walking",
        duration: 3,
        unit: "minutes"
      },
      {
        name: "Controlled Breathing",
        duration: 2,
        unit: "minutes"
      }
    ],

    supplemental: {
      name: "Incline Push-Up Practice",
      duration: 10,
      description:
        "Optional low-fatigue pressing practice.",
      exercises: [
        {
          exercise: "incline-push-up",
          type: "optional",
          sets: 3,
          target: 6,
          unit: "reps",
          rest: 60
        }
      ]
    },

    coachTips: [
      "Keep the ribs and hips controlled during every repetition.",
      "Use the incline variation freely when needed.",
      "Never turn technique practice into a max-effort test."
    ]
  },

  {
    slug: "week-2-day-5",
    phase: 1,
    week: 2,
    day: 5,

    title: "Full Body Capacity",
    mission:
      "Introduce a modest increase in total work while maintaining controlled breathing and technique.",

    type: "training",
    duration: 30,

    warmup: [
      {
        name: "March in Place",
        duration: 2,
        unit: "minutes"
      },
      {
        name: "Air Squat",
        reps: 12
      },
      {
        name: "Arm Circles",
        duration: 30,
        unit: "seconds"
      }
    ],

    blocks: [
      {
        name: "Full Body Circuit",
        rounds: 3,
        restBetweenRounds: 60,

        exercises: [
          {
            exercise: "push-up",
            type: "fixed",
            sets: 1,
            target: 4,
            unit: "reps"
          },
          {
            exercise: "air-squat",
            type: "fixed",
            sets: 1,
            target: 15,
            unit: "reps"
          },
          {
            exercise: "walking-lunge",
            type: "fixed",
            sets: 1,
            target: 8,
            unit: "reps",
            note: "Four per leg."
          },
          {
            exercise: "mountain-climber",
            type: "fixed",
            sets: 1,
            target: 24,
            unit: "reps",
            note: "Twelve per side."
          },
          {
            exercise: "plank",
            type: "fixed",
            sets: 1,
            target: 25,
            unit: "seconds",
          }
        ]
      }
    ],

    recovery: [
      {
        name: "Easy Walking",
        duration: 3,
        unit: "minutes"
      },
      {
        name: "Controlled Breathing",
        duration: 2,
        unit: "minutes"
      }
    ],

    supplemental: {
      name: "Recovery Walk",
      duration: 10,
      description:
        "Optional easy walking.",
      exercises: []
    },

    coachTips: [
      "Keep the circuit smooth rather than rushing between exercises.",
      "Your breathing should remain controlled.",
      "Finish knowing you could have done a little more."
    ]
  },

  /*
   * ==========================================================================
   * WEEK 3 — DEVELOP WORK CAPACITY
   * ==========================================================================
   */

  {
    slug: "week-3-day-1",
    phase: 1,
    week: 3,
    day: 1,

    title: "Foundation Endurance",
    mission:
      "Build endurance through slightly longer sets while maintaining movement quality.",

    type: "training",
    duration: 30,

    warmup: [
      {
        name: "March in Place",
        duration: 2,
        unit: "minutes"
      },
      {
        name: "Arm Circles",
        duration: 30,
        unit: "seconds"
      },
      {
        name: "Air Squat",
        reps: 12
      }
    ],

    blocks: [
      {
        name: "Foundation Circuit",
        rounds: 3,
        restBetweenRounds: 60,

        exercises: [
          {
            exercise: "push-up",
            type: "fixed",
            sets: 1,
            target: 5,
            unit: "reps"
          },
          {
            exercise: "air-squat",
            type: "fixed",
            sets: 1,
            target: 15,
            unit: "reps"
          },
          {
            exercise: "glute-bridge",
            type: "fixed",
            sets: 1,
            target: 15,
            unit: "reps"
          },
          {
            exercise: "plank",
            type: "fixed",
            sets: 1,
            target: 30,
            unit: "seconds",
          }
        ]
      }
    ],

    recovery: [
      {
        name: "Easy Walking",
        duration: 3,
        unit: "minutes"
      },
      {
        name: "Controlled Breathing",
        duration: 2,
        unit: "minutes"
      }
    ],

    supplemental: {
      name: "Push-Up Practice",
      duration: 10,
      description:
        "Optional practice using an easy variation.",
      exercises: [
        {
          exercise: "incline-push-up",
          type: "optional",
          sets: 3,
          target: 6,
          unit: "reps",
          rest: 60
        }
      ]
    },

    coachTips: [
      "Five repetitions are a target, not a requirement.",
      "If standard push-ups become difficult, switch to incline push-ups.",
      "Keep the entire circuit controlled."
    ]
  },

  {
    slug: "week-3-day-2",
    phase: 1,
    week: 3,
    day: 2,

    title: "Leg Strength and Stability",
    mission:
      "Increase lower-body volume while reinforcing balance and trunk control.",

    type: "training",
    duration: 30,

    warmup: [
      {
        name: "March in Place",
        duration: 2,
        unit: "minutes"
      },
      {
        name: "Air Squat",
        reps: 12
      },
      {
        name: "Reverse Lunge",
        reps: 6,
        note: "Per side."
      }
    ],

    blocks: [
      {
        name: "Lower Body Circuit",
        rounds: 3,
        restBetweenRounds: 60,

        exercises: [
          {
            exercise: "air-squat",
            type: "fixed",
            sets: 1,
            target: 15,
            unit: "reps"
          },
          {
            exercise: "walking-lunge",
            type: "fixed",
            sets: 1,
            target: 10,
            unit: "reps",
            note: "Five per leg."
          },
          {
            exercise: "glute-bridge",
            type: "fixed",
            sets: 1,
            target: 15,
            unit: "reps"
          },
          {
            exercise: "dead-bug",
            type: "fixed",
            sets: 1,
            target: 10,
            unit: "reps",
            note: "Five per side."
          }
        ]
      }
    ],

    recovery: [
      {
        name: "Easy Walking",
        duration: 3,
        unit: "minutes"
      },
      {
        name: "Controlled Breathing",
        duration: 2,
        unit: "minutes"
      }
    ],

    supplemental: {
      name: "Bird Dog Practice",
      duration: 10,
      description:
        "Optional trunk-control work.",
      exercises: [
        {
          exercise: "bird-dog",
          type: "optional",
          sets: 3,
          target: 8,
          unit: "reps",
          rest: 45,
          note: "Four per side."
        }
      ]
    },

    coachTips: [
      "Control every step of the lunge.",
      "Maintain stable hips during core exercises.",
      "Quality remains the priority as volume increases."
    ]
  },

  {
    slug: "week-3-day-3",
    phase: 1,
    week: 3,
    day: 3,

    title: "Recovery March",
    mission:
      "Allow the body to recover while preserving the movement habit.",

    type: "recovery",
    duration: 30,

    warmup: [
      {
        name: "Easy Walking",
        duration: 5,
        unit: "minutes"
      }
    ],

    blocks: [
      {
        name: "Movement Maintenance",
        rounds: 1,

        exercises: [
          {
            exercise: "bird-dog",
            type: "fixed",
            sets: 1,
            target: 8,
            unit: "reps",
            note: "Four per side."
          },
          {
            exercise: "dead-bug",
            type: "fixed",
            sets: 1,
            target: 8,
            unit: "reps",
            note: "Four per side."
          }
        ]
      }
    ],

    recovery: [
      {
        name: "Easy Walking",
        duration: 15,
        unit: "minutes"
      },
      {
        name: "Controlled Breathing",
        duration: 3,
        unit: "minutes"
      }
    ],

    supplemental: {
      name: "Easy Walk",
      duration: 10,
      description:
        "Optional low-intensity walking.",
      exercises: []
    },

    coachTips: [
      "Keep today's intensity low.",
      "Pay attention to soreness and fatigue.",
      "Use the recovery day to prepare for Thursday."
    ]
  },

  {
    slug: "week-3-day-4",
    phase: 1,
    week: 3,
    day: 4,

    title: "Pressing Endurance",
    mission:
      "Develop pressing endurance while maintaining a strong trunk position.",

    type: "training",
    duration: 30,

    warmup: [
      {
        name: "March in Place",
        duration: 2,
        unit: "minutes"
      },
      {
        name: "Arm Circles",
        duration: 30,
        unit: "seconds"
      },
      {
        name: "Incline Push-Up",
        reps: 8
      }
    ],

    blocks: [
      {
        name: "Upper Body Circuit",
        rounds: 3,
        restBetweenRounds: 60,

        exercises: [
          {
            exercise: "push-up",
            type: "fixed",
            sets: 1,
            target: 5,
            unit: "reps"
          },
          {
            exercise: "incline-push-up",
            type: "fixed",
            sets: 1,
            target: 8,
            unit: "reps"
          },
          {
            exercise: "bird-dog",
            type: "fixed",
            sets: 1,
            target: 8,
            unit: "reps",
            note: "Four per side."
          },
          {
            exercise: "side-plank",
            type: "fixed",
            sets: 1,
            target: 25,
            unit: "seconds",
            note: "Per side."
          }
        ]
      }
    ],

    recovery: [
      {
        name: "Easy Walking",
        duration: 3,
        unit: "minutes"
      },
      {
        name: "Controlled Breathing",
        duration: 2,
        unit: "minutes"
      }
    ],

    supplemental: {
      name: "Push-Up Technique",
      duration: 10,
      description:
        "Optional easy technique practice.",
      exercises: [
        {
          exercise: "incline-push-up",
          type: "optional",
          sets: 3,
          target: 6,
          unit: "reps",
          rest: 60
        }
      ]
    },

    coachTips: [
      "Do not chase failure.",
      "If the final repetitions slow dramatically, reduce the target.",
      "Maintain a straight line from shoulders through hips."
    ]
  },

  {
    slug: "week-3-day-5",
    phase: 1,
    week: 3,
    day: 5,

    title: "Full Body Conditioning",
    mission:
      "Combine the foundational movements into a controlled conditioning session.",

    type: "training",
    duration: 30,

    warmup: [
      {
        name: "March in Place",
        duration: 2,
        unit: "minutes"
      },
      {
        name: "Air Squat",
        reps: 12
      },
      {
        name: "Arm Circles",
        duration: 30,
        unit: "seconds"
      }
    ],

    blocks: [
      {
        name: "Conditioning Circuit",
        rounds: 3,
        restBetweenRounds: 60,

        exercises: [
          {
            exercise: "push-up",
            type: "fixed",
            sets: 1,
            target: 5,
            unit: "reps"
          },
          {
            exercise: "air-squat",
            type: "fixed",
            sets: 1,
            target: 15,
            unit: "reps"
          },
          {
            exercise: "walking-lunge",
            type: "fixed",
            sets: 1,
            target: 10,
            unit: "reps",
            note: "Five per leg."
          },
          {
            exercise: "mountain-climber",
            type: "fixed",
            sets: 1,
            target: 30,
            unit: "reps",
            note: "Fifteen per side."
          },
          {
            exercise: "plank",
            type: "fixed",
            sets: 1,
            target: 30,
            unit: "seconds"
          }
        ]
      }
    ],

    recovery: [
      {
        name: "Easy Walking",
        duration: 3,
        unit: "minutes"
      },
      {
        name: "Controlled Breathing",
        duration: 2,
        unit: "minutes"
      }
    ],

    supplemental: {
      name: "Recovery Walk",
      duration: 10,
      description:
        "Optional easy walking.",
      exercises: []
    },

    coachTips: [
      "Keep the circuit sustainable from the first round through the last.",
      "Do not sprint the mountain climbers.",
      "The objective is repeatable work capacity."
    ]
  },

  /*
   * ==========================================================================
   * WEEK 4 — CONSOLIDATE AND ASSESS
   * ==========================================================================
   */

  {
    slug: "week-4-day-1",
    phase: 1,
    week: 4,
    day: 1,

    title: "Consolidation",
    mission:
      "Reinforce the movement patterns developed during the first three weeks.",

    type: "training",
    duration: 30,

    warmup: [
      {
        name: "March in Place",
        duration: 2,
        unit: "minutes"
      },
      {
        name: "Arm Circles",
        duration: 30,
        unit: "seconds"
      },
      {
        name: "Air Squat",
        reps: 12
      }
    ],

    blocks: [
      {
        name: "Foundation Circuit",
        rounds: 3,
        restBetweenRounds: 60,

        exercises: [
          {
            exercise: "push-up",
            type: "fixed",
            sets: 1,
            target: 5,
            unit: "reps"
          },
          {
            exercise: "air-squat",
            type: "fixed",
            sets: 1,
            target: 15,
            unit: "reps"
          },
          {
            exercise: "glute-bridge",
            type: "fixed",
            sets: 1,
            target: 15,
            unit: "reps"
          },
          {
            exercise: "plank",
            type: "fixed",
            sets: 1,
            target: 30,
            unit: "seconds"
          }
        ]
      }
    ],

    recovery: [
      {
        name: "Easy Walking",
        duration: 3,
        unit: "minutes"
      },
      {
        name: "Controlled Breathing",
        duration: 2,
        unit: "minutes"
      }
    ],

    supplemental: {
      name: "Easy Push-Up Practice",
      duration: 10,
      description:
        "Optional technique practice. Keep all repetitions easy.",
      exercises: [
        {
          exercise: "incline-push-up",
          type: "optional",
          sets: 3,
          target: 6,
          unit: "reps",
          rest: 60
        }
      ]
    },

    coachTips: [
      "This week is about consolidation rather than dramatic increases.",
      "You should feel prepared for the assessment later in the week.",
      "Avoid unnecessary fatigue."
    ]
  },

  {
    slug: "week-4-day-2",
    phase: 1,
    week: 4,
    day: 2,

    title: "Strength Foundation",
    mission:
      "Maintain lower-body strength and core control before the assessment.",

    type: "training",
    duration: 30,

    warmup: [
      {
        name: "March in Place",
        duration: 2,
        unit: "minutes"
      },
      {
        name: "Air Squat",
        reps: 10
      },
      {
        name: "Reverse Lunge",
        reps: 6,
        note: "Per side."
      }
    ],

    blocks: [
      {
        name: "Strength Circuit",
        rounds: 3,
        restBetweenRounds: 60,

        exercises: [
          {
            exercise: "air-squat",
            type: "fixed",
            sets: 1,
            target: 15,
            unit: "reps"
          },
          {
            exercise: "walking-lunge",
            type: "fixed",
            sets: 1,
            target: 10,
            unit: "reps",
            note: "Five per leg."
          },
          {
            exercise: "glute-bridge",
            type: "fixed",
            sets: 1,
            target: 15,
            unit: "reps"
          },
          {
            exercise: "dead-bug",
            type: "fixed",
            sets: 1,
            target: 10,
            unit: "reps",
            note: "Five per side."
          }
        ]
      }
    ],

    recovery: [
      {
        name: "Easy Walking",
        duration: 4,
        unit: "minutes"
      },
      {
        name: "Controlled Breathing",
        duration: 2,
        unit: "minutes"
      }
    ],

    supplemental: {
      name: "Easy Bird Dog",
      duration: 10,
      description:
        "Optional low-fatigue core practice.",
      exercises: [
        {
          exercise: "bird-dog",
          type: "optional",
          sets: 2,
          target: 6,
          unit: "reps",
          rest: 45,
          note: "Three per side."
        }
      ]
    },

    coachTips: [
      "Do not add extra work today.",
      "The assessment is more important than squeezing out additional repetitions.",
      "Finish feeling fresh."
    ]
  },

  {
    slug: "week-4-day-3",
    phase: 1,
    week: 4,
    day: 3,

    title: "Assessment Preparation",
    mission:
      "Reduce fatigue and prepare for the Phase 1 fitness assessment.",

    type: "recovery",
    duration: 30,

    warmup: [
      {
        name: "Easy Walking",
        duration: 5,
        unit: "minutes"
      }
    ],

    blocks: [
      {
        name: "Movement Preparation",
        rounds: 1,

        exercises: [
          {
            exercise: "air-squat",
            type: "fixed",
            sets: 1,
            target: 10,
            unit: "reps"
          },
          {
            exercise: "incline-push-up",
            type: "fixed",
            sets: 1,
            target: 5,
            unit: "reps"
          },
          {
            exercise: "bird-dog",
            type: "fixed",
            sets: 1,
            target: 6,
            unit: "reps",
            note: "Three per side."
          }
        ],

        note:
          "Everything should feel easy. Do not test yourself today."
      }
    ],

    recovery: [
      {
        name: "Easy Walking",
        duration: 15,
        unit: "minutes"
      },
      {
        name: "Controlled Breathing",
        duration: 3,
        unit: "minutes"
      }
    ],

    supplemental: {
      name: "Easy Walk",
      duration: 10,
      description:
        "Optional relaxed walking only.",
      exercises: []
    },

    coachTips: [
      "Today is deliberately easy.",
      "Do not perform an unofficial assessment.",
      "Prioritize sleep, hydration, and recovery."
    ]
  },

  {
    slug: "week-4-day-4",
    phase: 1,
    week: 4,
    day: 4,

    title: "Assessment",
    mission:
      "Measure progress against the Phase 1 starting baseline without turning the assessment into a competition.",

    type: "assessment",
    duration: 30,

    warmup: [
      {
        name: "Easy Walking",
        duration: 3,
        unit: "minutes"
      },
      {
        name: "Arm Circles",
        duration: 30,
        unit: "seconds"
      },
      {
        name: "Air Squat",
        reps: 10
      },
      {
        name: "Incline Push-Up",
        reps: 5
      }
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
            note:
              "Perform controlled repetitions with strict technique. Stop when another clean repetition cannot be completed."
          }
        ]
      },
      {
        name: "Plank Assessment",
        rounds: 1,

        exercises: [
          {
            exercise: "plank",
            type: "timed",
            instruction: "Maximum clean hold",
            note:
              "Hold with strict technique. Stop when position can no longer be maintained."
          }
        ]
      },
      {
        name: "Lower Body Assessment",
        rounds: 1,

        exercises: [
          {
            exercise: "air-squat",
            type: "fixed",
            sets: 1,
            target: 20,
            unit: "reps",
            note:
            "Complete 20 controlled repetitions. Record whether all repetitions were completed with good technique."
          }
        ]
      }
    ],

    recovery: [
      {
        name: "Easy Walking",
        duration: 5,
        unit: "minutes"
      },
      {
        name: "Controlled Breathing",
        duration: 3,
        unit: "minutes"
      }
    ],

    coachTips: [
      "Assessment day is about information, not proving your worth.",
      "Use the same technique standard used throughout the program.",
      "Record the results even if they are unchanged from baseline.",
      "An unchanged result with better technique is still progress."
    ],

    notes:
      "Record push-up maximum, plank duration, air-squat result, and how the assessment felt."
  },

  {
    slug: "week-4-day-5",
    phase: 1,
    week: 4,
    day: 5,

    title: "Victory March",
    mission:
      "Complete Phase 1 with controlled full-body movement and establish readiness for the next phase.",

    type: "training",
    duration: 30,

    warmup: [
      {
        name: "March in Place",
        duration: 3,
        unit: "minutes"
      },
      {
        name: "Air Squat",
        reps: 10
      },
      {
        name: "Arm Circles",
        duration: 30,
        unit: "seconds"
      }
    ],

    blocks: [
      {
        name: "Foundation Circuit",
        rounds: 3,
        restBetweenRounds: 60,

        exercises: [
          {
            exercise: "push-up",
            type: "fixed",
            sets: 1,
            target: 4,
            unit: "reps"
          },
          {
            exercise: "air-squat",
            type: "fixed",
            sets: 1,
            target: 15,
            unit: "reps"
          },
          {
            exercise: "walking-lunge",
            type: "fixed",
            sets: 1,
            target: 10,
            unit: "reps",
            note: "Five per leg."
          },
          {
            exercise: "mountain-climber",
            type: "fixed",
            sets: 1,
            target: 24,
            unit: "reps",
            note: "Twelve per side."
          },
          {
            exercise: "plank",
            type: "fixed",
            sets: 1,
            target: 30,
            unit: "seconds"
          }
        ]
      }
    ],

    recovery: [
      {
        name: "Easy Walking",
        duration: 5,
        unit: "minutes"
      },
      {
        name: "Controlled Breathing",
        duration: 3,
        unit: "minutes"
      }
    ],

    supplemental: {
      name: "Victory Walk",
      duration: 10,
      description:
        "Optional easy walk. No additional strength work is required.",
      exercises: []
    },

    coachTips: [
      "You have completed the Foundation phase.",
      "Do not immediately add large amounts of extra training.",
      "Record what improved and what still needs work.",
      "The next phase should build on these results rather than erase them."
    ],

    notes:
      "Record your Phase 1 highlights, challenges, assessment results, and priorities for Phase 2."
  }
];

export function getWorkout(
  slug: string
): Workout | undefined {
  return phase1Workouts.find(
    (workout) => workout.slug === slug
  );
}
