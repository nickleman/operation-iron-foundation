import type { Exercise } from "./exercise-types";

export const exercises: Exercise[] = [
    {
        number: "01",
        slug: "push-up",
        name: "Push-Up",
        subtitle:
            "Foundational upper-body pushing movement for developing pressing strength and trunk stability.",

        difficulty: "Recruit",
        equipment: "None",
        primary: "Chest / Triceps",
        secondary: "Shoulders / Core",

        mission:
            "Develop upper-body pushing strength while maintaining strict body alignment and controlled movement.",

        setup: [
            {
                description:
                    "Start in a straight-arm plank with your hands slightly wider than shoulder width."
            },
            {
                description:
                    "Place your feet together or slightly apart and establish a rigid body position."
            },
            {
                description:
                    "Brace your abdomen and keep your head in a neutral position."
            }
        ],

        execution: [
            {
                description:
                    "Lower your body under control while keeping your elbows approximately 30–45 degrees from your torso."
            },
            {
                description:
                    "Continue lowering until your chest approaches the floor while maintaining a straight body line."
            },
            {
                description:
                    "Press the floor away and return to the starting position without losing body alignment."
            }
        ],

        commonMistakes: [
            "Hips sagging toward the floor.",
            "Hips excessively elevated.",
            "Elbows flaring straight out.",
            "Dropping rapidly instead of controlling the descent.",
            "Shortening the range of motion to chase repetitions."
        ],

        coachTips: [
            "Think about pushing the floor away rather than simply pushing yourself upward.",
            "Keep the abdominal muscles braced throughout the entire repetition.",
            "Stop the set when technique begins to deteriorate.",
            "Quality repetitions are more valuable than forced repetitions."
        ],

        regressions: [
            "Incline Push-Up",
            "Knee Push-Up",
            "Wall Push-Up"
        ],

        progressions: [
            "Close-Grip Push-Up",
            "Decline Push-Up",
            "Explosive Push-Up"
        ],

        illustration: {
            src: "/illustrations/exercises/push-up.png",
            alt: "Demonstration of a properly performed push-up",
            caption:
                "Standard push-up — maintain a rigid body line throughout the movement."
        }
    },

    {
        number: "02",
        slug: "air-squat",
        name: "Air Squat",
        subtitle:
            "Foundational lower-body movement for developing leg strength, balance, and controlled squat mechanics.",

        difficulty: "Recruit",
        equipment: "None",
        primary: "Quadriceps / Glutes",
        secondary: "Hamstrings / Core",

        mission:
            "Build foundational lower-body strength while teaching controlled descent, stable knee tracking, and balanced standing mechanics.",

        setup: [
            {
                description:
                    "Stand with your feet approximately shoulder width apart and your toes slightly turned outward."
            },
            {
                description:
                    "Keep your chest upright, shoulders relaxed, and abdomen lightly braced."
            },
            {
                description:
                    "Distribute your weight evenly across the tripod of each foot."
            }
        ],

        execution: [
            {
                description:
                    "Initiate the movement by bending your knees and hips while keeping your feet planted."
            },
            {
                description:
                    "Lower your hips under control while allowing your knees to track in line with your toes."
            },
            {
                description:
                    "Descend to a comfortable depth while maintaining a neutral spine."
            },
            {
                description:
                    "Drive through the floor and extend your hips and knees to return to standing."
            }
        ],

        commonMistakes: [
            "Knees collapsing inward.",
            "Heels lifting from the floor.",
            "Rounding the lower back.",
            "Dropping rapidly into the bottom position.",
            "Allowing the knees to move excessively without control."
        ],

        coachTips: [
            "Think about sitting between your heels rather than simply bending your knees.",
            "Keep your entire foot connected to the floor.",
            "Use a controlled descent and a deliberate stand.",
            "Depth should never come at the expense of position."
        ],

        regressions: [
            "Box Squat",
            "Assisted Squat",
            "Supported Squat"
        ],

        progressions: [
            "Tempo Air Squat",
            "Pause Squat",
            "Jump Squat",
            "Pistol Squat"
        ],

        illustration: {
            src: "/illustrations/exercises/air-squat.png",
            alt: "Demonstration of a properly performed air squat",
            caption:
                "Air squat — maintain balanced foot pressure and controlled knee tracking."
        }
    },

    {
        number: "03",
        slug: "walking-lunge",
        name: "Walking Lunge",
        subtitle:
            "Unilateral lower-body movement for developing leg strength, balance, coordination, and hip stability.",

        difficulty: "Recruit",
        equipment: "None",
        primary: "Glutes / Quadriceps",
        secondary: "Hamstrings / Core",

        mission:
            "Develop single-leg strength and balance while maintaining controlled forward movement.",

        setup: [
            {
                description:
                    "Stand upright with your feet approximately hip width apart."
            },
            {
                description:
                    "Brace your abdomen and keep your torso tall."
            },
            {
                description:
                    "Begin with enough open space to take controlled steps forward."
            }
        ],

        execution: [
            {
                description:
                    "Step forward with one leg and place the foot firmly on the ground."
            },
            {
                description:
                    "Lower your body by bending both knees while keeping the front knee aligned with the foot."
            },
            {
                description:
                    "Drive through the front foot to return to an upright position."
            },
            {
                description:
                    "Step forward with the opposite leg and repeat."
            }
        ],

        commonMistakes: [
            "Front knee collapsing inward.",
            "Taking excessively short or long steps.",
            "Allowing the torso to fall forward.",
            "Using momentum instead of controlled movement.",
            "Losing balance between repetitions."
        ],

        coachTips: [
            "Think about lowering your body straight down rather than lunging forward.",
            "Keep the front foot planted throughout the repetition.",
            "Use shorter steps initially if balance is difficult.",
            "Move deliberately rather than trying to cover distance quickly."
        ],

        regressions: [
            "Stationary Split Squat",
            "Assisted Reverse Lunge"
        ],

        progressions: [
            "Jumping Lunge",
            "Weighted Walking Lunge",
        ],

        illustration: {
            src: "/illustrations/exercises/walking-lunge.png",
            alt: "Demonstration of a properly performed walking lunge",
            caption:
                "Walking lunge — maintain an upright torso and controlled knee tracking."
        }
    },

    {
        number: "04",
        slug: "plank",
        name: "Plank",
        subtitle:
            "Foundational trunk-stability exercise for developing abdominal endurance and full-body bracing.",

        difficulty: "Recruit",
        equipment: "None",
        primary: "Core",
        secondary: "Shoulders / Glutes",

        mission:
            "Develop the ability to maintain a rigid trunk under sustained muscular tension.",

        setup: [
            {
                description:
                    "Begin on your forearms and toes with your elbows positioned beneath your shoulders."
            },
            {
                description:
                    "Extend your legs and establish a straight line from your shoulders to your heels."
            },
            {
                description:
                    "Brace your abdomen and squeeze your glutes."
            }
        ],

        execution: [
            {
                description:
                    "Maintain the plank position while keeping your hips level."
            },
            {
                description:
                    "Breathe normally without allowing your trunk position to change."
            },
            {
                description:
                    "Hold only as long as you can maintain proper alignment."
            }
        ],

        commonMistakes: [
            "Allowing the hips to sag.",
            "Raising the hips excessively.",
            "Holding the breath.",
            "Allowing the shoulders to collapse.",
            "Continuing after losing proper alignment."
        ],

        coachTips: [
            "Think about pulling your elbows toward your toes without actually moving them.",
            "Brace your abdomen as though preparing to receive a light impact.",
            "Quality time under tension matters more than chasing a longer hold."
        ],

        regressions: [
            "Knee Plank",
            "Incline Plank",
            "Shorter Hold Plank"
        ],

        progressions: [
            "Long-Lever Plank",
            "RKC Plank",
            "Plank Shoulder Tap",
            "Side Plank",
            "Commando Plank"
        ],

        illustration: {
            src: "/illustrations/exercises/plank.png",
            alt: "Demonstration of a properly performed forearm plank",
            caption:
                "Plank — maintain a straight body line while actively bracing the trunk."
        }
    },

    {
        number: "05",
        slug: "glute-bridge",
        name: "Glute Bridge",
        subtitle:
            "Foundational posterior-chain movement for developing glute strength and hip-extension control.",

        difficulty: "Recruit",
        equipment: "None",
        primary: "Glutes",
        secondary: "Hamstrings / Core",

        mission:
            "Develop controlled hip extension and strengthen the muscles responsible for maintaining strong hip mechanics.",

        setup: [
            {
                description:
                    "Lie on your back with your knees bent and feet flat on the floor."
            },
            {
                description:
                    "Position your feet approximately hip width apart."
            },
            {
                description:
                    "Keep your arms relaxed at your sides and your spine in a neutral position."
            }
        ],

        execution: [
            {
                description:
                    "Brace your abdomen and squeeze your glutes."
            },
            {
                description:
                    "Drive through your feet and raise your hips from the floor."
            },
            {
                description:
                    "Pause briefly at the top while maintaining control."
            },
            {
                description:
                    "Lower your hips slowly back to the starting position."
            }
        ],

        commonMistakes: [
            "Overarching the lower back.",
            "Driving primarily through the toes.",
            "Allowing the knees to collapse inward.",
            "Using momentum to raise the hips.",
            "Failing to control the lowering phase."
        ],

        coachTips: [
            "Think about bringing your hips toward the ceiling rather than arching your back.",
            "Finish each repetition with a deliberate glute contraction.",
            "Keep your ribs controlled rather than flaring them upward."
        ],

        regressions: [
            "Short-Range Glute Bridge",
            "Assisted Glute Bridge"
        ],

        progressions: [
            "Pause Glute Bridge",
            "Single-Leg Glute Bridge",
            "Marching Glute Bridge"
        ],

        illustration: {
            src: "/illustrations/exercises/glute-bridge.png",
            alt: "Demonstration of a properly performed glute bridge",
            caption:
                "Glute bridge — drive through the feet while keeping the trunk controlled."
        }
    },

    {
        number: "06",
        slug: "mountain-climber",
        name: "Mountain Climber",
        subtitle:
            "Dynamic core movement combining trunk stability, hip mobility, coordination, and controlled conditioning.",

        difficulty: "Recruit",
        equipment: "None",
        primary: "Core",
        secondary: "Hip Flexors / Shoulders",

        mission:
            "Develop dynamic trunk stability while coordinating controlled leg movement from a strong plank position.",

        setup: [
            {
                description:
                    "Begin in a straight-arm plank with your hands beneath your shoulders."
            },
            {
                description:
                    "Establish a stable trunk and maintain a neutral head position."
            }
        ],

        execution: [
            {
                description:
                    "Bring one knee toward your chest while keeping your shoulders stable."
            },
            {
                description:
                    "Return that foot to the starting position."
            },
            {
                description:
                    "Bring the opposite knee forward."
            },
            {
                description:
                    "Continue alternating legs at a controlled pace."
            }
        ],

        commonMistakes: [
            "Bouncing the hips excessively.",
            "Allowing the shoulders to shift significantly.",
            "Racing through repetitions.",
            "Losing trunk tension.",
            "Holding the breath."
        ],

        coachTips: [
            "Start slowly and master the movement before increasing speed.",
            "Think of the plank as the exercise and the legs as the moving parts.",
            "Keep your shoulders stacked over your hands."
        ],

        regressions: [
            "Slow Mountain Climber",
            "Elevated Mountain Climber"
        ],

        progressions: [
            "Fast Mountain Climber",
            "Cross-Body Mountain Climber"
        ],

        illustration: {
            src: "/illustrations/exercises/mountain-climber.png",
            alt: "Demonstration of a properly performed mountain climber",
            caption:
                "Mountain climber — keep the trunk stable while alternating controlled knee drives."
        }
    },

    {
        number: "07",
        slug: "bird-dog",
        name: "Bird Dog",
        subtitle:
            "Controlled stability exercise for developing trunk control, balance, and coordination.",

        difficulty: "Recruit",
        equipment: "None",
        primary: "Core",
        secondary: "Glutes / Shoulders",

        mission:
            "Teach the body to maintain trunk stability while the arms and legs move independently.",

        setup: [
            {
                description:
                    "Begin on your hands and knees with your hands beneath your shoulders."
            },
            {
                description:
                    "Position your knees beneath your hips and keep your spine neutral."
            },
            {
                description:
                    "Brace your abdomen without holding your breath."
            }
        ],

        execution: [
            {
                description:
                    "Extend one arm forward while simultaneously extending the opposite leg backward."
            },
            {
                description:
                    "Pause briefly while maintaining a stable trunk."
            },
            {
                description:
                    "Return both limbs under control."
            },
            {
                description:
                    "Repeat on the opposite side."
            }
        ],

        commonMistakes: [
            "Rotating the hips.",
            "Arching the lower back.",
            "Moving too quickly.",
            "Lifting the limbs excessively high.",
            "Allowing the head to drop."
        ],

        coachTips: [
            "Imagine balancing a glass of water on your lower back.",
            "Reach long rather than simply lifting the limbs high.",
            "Slow repetitions are more difficult and more useful than rushed ones."
        ],

        regressions: [
            "Single-Arm Bird Dog",
            "Single-Leg Bird Dog"
        ],

        progressions: [
            "Paused Bird Dog",
            "Bird Dog Row Pattern"
        ],

        illustration: {
            src: "/illustrations/exercises/bird-dog.png",
            alt: "Demonstration of a properly performed bird dog exercise",
            caption:
                "Bird dog — extend opposite limbs while maintaining a stable trunk."
        }
    },

    {
        number: "08",
        slug: "dead-bug",
        name: "Dead Bug",
        subtitle:
            "Foundational anti-extension exercise for developing abdominal control and coordinated limb movement.",

        difficulty: "Recruit",
        equipment: "None",
        primary: "Core",
        secondary: "Hip Flexors / Coordination",

        mission:
            "Develop the ability to resist spinal extension while moving the arms and legs under control.",

        setup: [
            {
                description:
                    "Lie on your back with your arms extended toward the ceiling."
            },
            {
                description:
                    "Raise your legs with your knees bent to approximately 90 degrees."
            },
            {
                description:
                    "Brace your abdomen and gently bring your lower back toward the floor."
            }
        ],

        execution: [
            {
                description:
                    "Slowly extend one arm and the opposite leg toward the floor."
            },
            {
                description:
                    "Stop before your lower back begins to arch away from the floor."
            },
            {
                description:
                    "Return to the starting position under control."
            },
            {
                description:
                    "Repeat with the opposite arm and leg."
            }
        ],

        commonMistakes: [
            "Lower back arching away from the floor.",
            "Moving too quickly.",
            "Extending the limbs farther than trunk control allows.",
            "Holding the breath.",
            "Allowing the ribs to flare upward."
        ],

        coachTips: [
            "Your range of motion is limited by your ability to keep your trunk controlled.",
            "Move slowly enough that you can feel the abdominal brace.",
            "Shorter ranges are appropriate when learning the movement."
        ],

        regressions: [
            "Heel Tap",
            "Single-Limb Dead Bug"
        ],

        progressions: [
            "Full Dead Bug",
            "Paused Dead Bug"
        ],

        illustration: {
            src: "/illustrations/exercises/dead-bug.png",
            alt: "Demonstration of a properly performed dead bug exercise",
            caption:
                "Dead bug — move the limbs while maintaining controlled contact between the lower back and floor."
        }
    },

    {
        number: "09",
        slug: "side-plank",
        name: "Side Plank",
        subtitle:
            "Lateral trunk-stability exercise for developing oblique, hip, and shoulder endurance.",

        difficulty: "Recruit",
        equipment: "None",
        primary: "Obliques",
        secondary: "Glutes / Shoulders",

        mission:
            "Develop lateral trunk strength and the ability to resist unwanted side-to-side movement.",

        setup: [
            {
                description:
                    "Lie on your side with your elbow positioned beneath your shoulder."
            },
            {
                description:
                    "Stack your legs or place the upper foot slightly in front for additional balance."
            },
            {
                description:
                    "Brace your abdomen before lifting your hips."
            }
        ],

        execution: [
            {
                description:
                    "Press the floor away through your forearm and lift your hips."
            },
            {
                description:
                    "Maintain a straight line from your shoulders through your hips to your feet."
            },
            {
                description:
                    "Hold the position while breathing normally."
            },
            {
                description:
                    "Lower under control and repeat on the opposite side."
            }
        ],

        commonMistakes: [
            "Allowing the hips to sag.",
            "Rotating the torso toward the floor.",
            "Placing the elbow too far from the shoulder.",
            "Holding the breath.",
            "Continuing after alignment is lost."
        ],

        coachTips: [
            "Think about pushing the floor away with your forearm.",
            "Keep the hips forward rather than allowing them to drift backward.",
            "Train both sides evenly."
        ],

        regressions: [
            "Bent-Knee Side Plank",
            "Short-Lever Side Plank"
        ],

        progressions: [
            "Side Plank Leg Raise"
        ],

        illustration: {
            src: "/illustrations/exercises/side-plank.png",
            alt: "Demonstration of a properly performed side plank",
            caption:
                "Side plank — maintain a straight lateral body line while bracing the trunk."
        }
    },

    {
        number: "10",
        slug: "incline-push-up",
        name: "Incline Push-Up",
        subtitle:
            "Accessible pushing movement that reduces loading while teaching the mechanics of a standard push-up.",

        difficulty: "Recruit",
        equipment: "Stable Elevated Surface",
        primary: "Chest / Triceps",
        secondary: "Shoulders / Core",

        mission:
            "Build pressing strength with reduced loading while reinforcing the body position and movement pattern of the standard push-up.",

        setup: [
            {
                description:
                    "Place your hands on a sturdy elevated surface approximately chest height or lower."
            },
            {
                description:
                    "Walk your feet backward until your body forms a straight line."
            },
            {
                description:
                    "Brace your abdomen and keep your shoulders controlled."
            }
        ],

        execution: [
            {
                description:
                    "Bend your elbows and lower your chest toward the elevated surface."
            },
            {
                description:
                    "Keep your body moving as one unit without allowing your hips to sag."
            },
            {
                description:
                    "Press firmly through your hands to return to the starting position."
            }
        ],

        commonMistakes: [
            "Using an unstable surface.",
            "Allowing the hips to sag.",
            "Standing too close to the elevated surface.",
            "Flaring the elbows.",
            "Performing the movement too quickly."
        ],

        coachTips: [
            "Use a surface that cannot slide or tip.",
            "Lower the height of the surface as your strength improves.",
            "Keep the movement pattern identical to the standard push-up."
        ],

        regressions: [
            "Wall Push-Up",
            "Higher Incline Push-Up"
        ],

        progressions: [
            "Lower Incline Push-Up",
            "Standard Push-Up"
        ],

        illustration: {
            src: "/illustrations/exercises/incline-push-up.png",
            alt: "Demonstration of a properly performed incline push-up",
            caption:
                "Incline push-up — maintain a rigid body line while pressing from a stable elevated surface."
        }
    },

    {
        number: "11",
        slug: "inverted-row",
        name: "Inverted Row",
        subtitle:
            "Foundational horizontal pulling movement for developing upper-back strength, pulling endurance, and trunk control.",

        difficulty: "Recruit",
        equipment: "Stable Load-Bearing Surface",
        primary: "Upper Back / Biceps",
        secondary: "Rear Shoulders / Core",

        mission:
            "Develop horizontal pulling strength while maintaining a controlled body position and stable shoulder mechanics.",

        setup: [
            {
                description:
                    "Use only a stable, load-bearing support that cannot slide, tip, fold, or collapse under your bodyweight.",
            },
            {
                description:
                    "Position yourself beneath the support with your hands gripping the edge and your body extended in a controlled line.",
            },
            {
                description:
                    "Set your shoulders down and back, brace your abdomen, and keep your feet planted.",
            },
        ],

        execution: [
            {
                description:
                    "Pull your chest toward the support while keeping your body aligned from shoulders through hips to feet.",
            },
            {
                description:
                    "Drive your elbows back in a controlled path without shrugging your shoulders toward your ears.",
            },
            {
                description:
                    "Pause briefly when your chest reaches the appropriate position without forcing the range of motion.",
            },
            {
                description:
                    "Lower yourself under control until your arms are extended, maintaining trunk and shoulder control.",
            },
        ],

        commonMistakes: [
            "Using an unstable or unsuitable support.",
            "Allowing the hips to sag or the body to fold at the waist.",
            "Shrugging the shoulders during the pull.",
            "Jerking the body toward the support.",
            "Dropping rapidly during the return.",
        ],

        coachTips: [
            "Test the support before every session. Do not improvise if a suitable support is unavailable.",
            "Keep the body moving as one unit throughout the repetition.",
            "Think about bringing the chest to the support rather than pulling only with the arms.",
            "Use a more upright body position to reduce the difficulty while learning the movement.",
        ],

        regressions: [
            "More Upright Inverted Row",
            "Bent-Knee Inverted Row",
        ],

        progressions: [
            "More Horizontal Inverted Row",
            "Feet-Elevated Inverted Row",
        ],

        illustration: {
            src: "/illustrations/exercises/inverted-row.png",
            alt: "Demonstration of an inverted row using a stable load-bearing support",
            caption:
                "Inverted row — pull the chest toward a stable support while maintaining whole-body alignment.",
        },
    },

];

export function getExercise(slug: string): Exercise | undefined {
    return exercises.find((exercise) => exercise.slug === slug);
}
