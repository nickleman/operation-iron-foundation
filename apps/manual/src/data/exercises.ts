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
            "Goblet Squat",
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
            "Suitcase Carry",
            "Farmer's Carry",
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

    {
        number: "12",
        slug: "hip-hinge",
        name: "Hip Hinge",
        subtitle:
            "Fundamental bending pattern that loads the hips and hamstrings while keeping the spine neutral.",

        difficulty: "Recruit",
        equipment: "None",
        primary: "Hamstrings / Glutes",
        secondary: "Lower Back / Core",

        mission:
            "Establish the hinge pattern that underpins all safe lifting and carrying, developing posterior-chain strength without loading the spine.",

        setup: [
            {
                description:
                    "Stand with your feet about hip width apart and a soft bend in your knees.",
            },
            {
                description:
                    "Set your shoulders down and back, and brace your abdomen.",
            },
            {
                description:
                    "Rest your hands on the front of your thighs so you can track their path.",
            },
        ],

        execution: [
            {
                description:
                    "Push your hips backward and allow your torso to tip forward as one rigid unit.",
            },
            {
                description:
                    "Slide your hands down your thighs, keeping your back flat and your neck in line with your spine.",
            },
            {
                description:
                    "Stop when you feel a firm stretch through the hamstrings, then drive your hips forward to stand tall.",
            },
        ],

        commonMistakes: [
            "Rounding the lower back.",
            "Turning the movement into a squat by bending the knees too much.",
            "Reaching toward the floor with the hands instead of moving the hips.",
            "Overextending the lower back at the top.",
            "Looking upward and extending the neck.",
        ],

        coachTips: [
            "The movement happens at the hips, not the waist.",
            "A dowel or broomstick along the back confirms a neutral spine if you are unsure.",
            "Depth matters less than keeping the back flat throughout.",
        ],

        regressions: [
            "Hip Hinge to a Chair",
            "Shortened Range Hip Hinge",
        ],

        progressions: [
            "Single-Leg Hip Hinge",
            "Kettlebell Deadlift",
            "Kettlebell Swing",
        ],
    },

    {
        number: "13",
        slug: "split-squat",
        name: "Split Squat",
        subtitle:
            "Stationary single-leg squatting pattern that builds unilateral leg strength and exposes side-to-side differences.",

        difficulty: "Recruit",
        equipment: "None",
        primary: "Quadriceps / Glutes",
        secondary: "Hamstrings / Core",

        mission:
            "Develop single-leg strength and balance so that lower-body capacity is not limited by the weaker side.",

        setup: [
            {
                description:
                    "Step one foot forward into a long stride, keeping your feet about hip width apart laterally.",
            },
            {
                description:
                    "Lift the heel of the rear foot so the rear leg rests on the ball of the foot.",
            },
            {
                description:
                    "Stand tall with your torso upright and your abdomen braced.",
            },
        ],

        execution: [
            {
                description:
                    "Lower straight down by bending both knees until the rear knee approaches the floor.",
            },
            {
                description:
                    "Keep your torso upright and your front shin close to vertical.",
            },
            {
                description:
                    "Drive through the front foot to return to the starting position without shifting your stance.",
            },
        ],

        commonMistakes: [
            "Taking too short a stride, which forces the front knee far forward.",
            "Leaning the torso toward the front leg.",
            "Allowing the front knee to collapse inward.",
            "Pushing off the rear foot instead of driving through the front.",
            "Letting the stance drift between repetitions.",
        ],

        coachTips: [
            "Complete all repetitions on one leg before changing sides.",
            "Hold a wall or doorframe lightly if balance is the limiting factor.",
            "Expect one side to be stronger; train both sides to the weaker side's quality.",
        ],

        regressions: [
            "Supported Split Squat",
            "Shortened Range Split Squat",
        ],

        progressions: [
            "Rear-Foot-Elevated Split Squat",
            "Goblet Split Squat",
        ],
    },

    {
        number: "14",
        slug: "calf-raise",
        name: "Calf Raise",
        subtitle:
            "Simple lower-leg movement that builds the ankle and calf durability needed to absorb rising training volume.",

        difficulty: "Recruit",
        equipment: "None",
        primary: "Calves",
        secondary: "Ankles / Feet",

        mission:
            "Strengthen the lower leg so that the ankles and feet tolerate increased walking, conditioning, and repeated ground contact.",

        setup: [
            {
                description:
                    "Stand tall with your feet about hip width apart and your weight balanced over the middle of each foot.",
            },
            {
                description:
                    "Rest your fingertips on a wall or doorframe for balance if needed.",
            },
            {
                description:
                    "Brace your abdomen and keep your legs straight without locking the knees.",
            },
        ],

        execution: [
            {
                description:
                    "Press through the balls of your feet and lift your heels as high as you can control.",
            },
            {
                description:
                    "Pause briefly at the top without rolling toward the outside of the foot.",
            },
            {
                description:
                    "Lower your heels under control until they return to the floor.",
            },
        ],

        commonMistakes: [
            "Bouncing through the repetitions.",
            "Rolling outward onto the little toes.",
            "Bending the knees to generate height.",
            "Leaning heavily on the wall for support.",
            "Cutting the lowering phase short.",
        ],

        coachTips: [
            "Control the lowering phase; it produces most of the durability benefit.",
            "Use a slow, even tempo rather than chasing repetitions.",
            "Keep the pressure spread across the ball of the foot, not the outer edge.",
        ],

        regressions: [
            "Supported Calf Raise",
            "Shortened Range Calf Raise",
        ],

        progressions: [
            "Single-Leg Calf Raise",
            "Loaded Single-Leg Calf Raise",
        ],
    },

    {
        number: "15",
        slug: "scapular-pull",
        name: "Scapular Pull",
        subtitle:
            "Short-range pulling movement that trains the shoulder blades directly and builds upper-back durability.",

        difficulty: "Recruit",
        equipment: "Stable Load-Bearing Surface",
        primary: "Scapular Retractors / Mid-Back",
        secondary: "Rear Shoulders / Grip",

        mission:
            "Strengthen the muscles that control the shoulder blades so the shoulders tolerate repeated pulling work without irritation.",

        setup: [
            {
                description:
                    "Use only a stable, load-bearing support that cannot slide, tip, fold, or collapse under your bodyweight.",
            },
            {
                description:
                    "Set up beneath the support as you would for an inverted row, with your arms straight and your body in a controlled line.",
            },
            {
                description:
                    "Let your shoulder blades relax upward so you begin from a fully extended position.",
            },
        ],

        execution: [
            {
                description:
                    "Without bending your elbows, pull your shoulder blades down and together.",
            },
            {
                description:
                    "Your chest will rise a short distance; this is the full range of the movement.",
            },
            {
                description:
                    "Hold briefly, then allow the shoulder blades to return to the starting position under control.",
            },
        ],

        commonMistakes: [
            "Bending the elbows and turning the movement into a row.",
            "Shrugging the shoulders toward the ears.",
            "Allowing the hips to sag out of line.",
            "Rushing through the range without a pause.",
            "Using an unstable or improvised support.",
        ],

        coachTips: [
            "Use only a stable load-bearing support. Do not improvise with unstable furniture.",
            "The range is deliberately short; quality matters far more than distance.",
            "Keep the arms straight throughout so the shoulder blades do the work.",
        ],

        regressions: [
            "Higher Support Scapular Pull",
            "Standing Scapular Retraction",
        ],

        progressions: [
            "Lower Support Scapular Pull",
            "Dead Hang on a Pull-Up Bar",
        ],
    },

    {
        number: "16",
        slug: "wall-sit",
        name: "Wall Sit",
        subtitle:
            "Sustained lower-body hold that builds the leg endurance needed to keep working after the legs begin to fatigue.",

        difficulty: "Recruit",
        equipment: "Flat Wall",
        primary: "Quadriceps",
        secondary: "Glutes / Core",

        mission:
            "Develop sustained lower-body endurance under continuous tension, training the ability to hold a working position rather than produce repetitions.",

        setup: [
            {
                description:
                    "Stand with your back flat against a smooth wall and your feet about hip width apart.",
            },
            {
                description:
                    "Walk your feet forward roughly two foot-lengths from the wall.",
            },
            {
                description:
                    "Slide down the wall until your thighs are approximately parallel to the floor.",
            },
        ],

        execution: [
            {
                description:
                    "Hold the position with your knees stacked above your ankles and your shins near vertical.",
            },
            {
                description:
                    "Keep your back flat against the wall and your weight through your heels.",
            },
            {
                description:
                    "Breathe steadily throughout, and end the hold when your position begins to slide.",
            },
        ],

        commonMistakes: [
            "Letting the knees travel forward past the toes.",
            "Resting the hands on the thighs to unload the legs.",
            "Holding the breath.",
            "Sitting too high to create a meaningful demand.",
            "Allowing the knees to drift inward as fatigue builds.",
        ],

        coachTips: [
            "End the hold when position breaks down, not when it becomes uncomfortable.",
            "A higher position is a legitimate regression; depth can increase over time.",
            "Keep the hands off the legs so the load stays where it belongs.",
        ],

        regressions: [
            "Higher Wall Sit",
            "Shorter Interval Wall Sit",
        ],

        progressions: [
            "Single-Leg Wall Sit",
            "Longer Duration Wall Sit",
        ],
    },

    {
        number: "17",
        slug: "squat-thrust",
        name: "Squat Thrust",
        subtitle:
            "Whole-body transition movement that drives breathing rate without requiring equipment or jumping impact.",

        difficulty: "Recruit",
        equipment: "None",
        primary: "Full Body",
        secondary: "Shoulders / Core",

        mission:
            "Raise and sustain working heart rate during conditioning circuits while keeping impact low and movement quality repeatable.",

        setup: [
            {
                description:
                    "Stand tall with your feet about shoulder width apart in a clear space.",
            },
            {
                description:
                    "Ensure the floor is not slippery and you have room to extend fully.",
            },
            {
                description:
                    "Brace your abdomen before beginning.",
            },
        ],

        execution: [
            {
                description:
                    "Squat down and place both hands on the floor in front of your feet.",
            },
            {
                description:
                    "Step or hop your feet backward until your body forms a straight line in a plank position.",
            },
            {
                description:
                    "Return your feet beneath your hips and stand tall to complete the repetition.",
            },
        ],

        commonMistakes: [
            "Allowing the hips to sag in the extended position.",
            "Rushing until the movement becomes uncontrolled.",
            "Landing heavily through the hands or feet.",
            "Failing to stand fully upright at the top.",
            "Holding the breath instead of breathing rhythmically.",
        ],

        coachTips: [
            "Step the feet rather than hopping if the knees or wrists object.",
            "Pace the movement so the last repetition looks like the first.",
            "This is a conditioning movement; preserve position as breathing rate climbs.",
        ],

        regressions: [
            "Stepped Squat Thrust",
            "Elevated Hand Squat Thrust",
        ],

        progressions: [
            "Squat Thrust with Push-Up",
            "Continuous Squat Thrust Intervals",
        ],
    },

    {
        number: "18",
        slug: "back-extension",
        name: "Prone Back Extension",
        subtitle:
            "Floor-based posterior-chain movement that builds endurance in the muscles supporting the spine.",

        difficulty: "Recruit",
        equipment: "None",
        primary: "Lower Back / Glutes",
        secondary: "Upper Back / Hamstrings",

        mission:
            "Build endurance in the muscles that hold the spine in position, supporting posture and tolerance of sustained work.",

        setup: [
            {
                description:
                    "Lie face down with your legs straight and your forehead resting toward the floor.",
            },
            {
                description:
                    "Place your arms alongside your body with your palms facing inward.",
            },
            {
                description:
                    "Draw your shoulders down away from your ears.",
            },
        ],

        execution: [
            {
                description:
                    "Lift your chest a short distance from the floor by extending through the upper back.",
            },
            {
                description:
                    "Keep your neck in line with your spine and your gaze toward the floor.",
            },
            {
                description:
                    "Pause briefly at the top, then lower under control.",
            },
        ],

        commonMistakes: [
            "Lifting too high and compressing the lower back.",
            "Craning the neck to look forward.",
            "Using momentum to generate height.",
            "Holding the breath during the lift.",
            "Letting the legs lift instead of the chest.",
        ],

        coachTips: [
            "A small range performed well is the objective; this is not a maximum-height movement.",
            "Stop immediately if you feel pinching in the lower back.",
            "Keep the gaze down so the neck follows the spine.",
        ],

        regressions: [
            "Shortened Range Back Extension",
            "Alternating Arm and Leg Lift",
        ],

        progressions: [
            "Arms-Extended Back Extension",
            "Longer Hold Back Extension",
        ],
    },

    {
        number: "19",
        slug: "hollow-hold",
        name: "Hollow Hold",
        subtitle:
            "Anterior trunk position that trains the abdomen to resist extension under sustained tension.",

        difficulty: "Recruit",
        equipment: "None",
        primary: "Abdominals",
        secondary: "Hip Flexors / Shoulders",

        mission:
            "Train the front of the trunk to hold a braced position, complementing the plank with a different and more demanding trunk challenge.",

        setup: [
            {
                description:
                    "Lie on your back with your arms alongside your body and your legs straight.",
            },
            {
                description:
                    "Press your lower back firmly into the floor and hold it there.",
            },
            {
                description:
                    "Brace your abdomen as though preparing to absorb a light impact.",
            },
        ],

        execution: [
            {
                description:
                    "Lift your shoulders and legs a short distance from the floor while keeping your lower back pressed down.",
            },
            {
                description:
                    "Hold the position with your legs straight and your gaze toward your thighs.",
            },
            {
                description:
                    "End the hold the moment your lower back lifts away from the floor.",
            },
        ],

        commonMistakes: [
            "Allowing the lower back to arch away from the floor.",
            "Lifting the legs too low for the current level of strength.",
            "Pulling the chin toward the chest.",
            "Holding the breath throughout.",
            "Continuing the hold after the back position is lost.",
        ],

        coachTips: [
            "Lower back contact with the floor is the standard; raise the legs higher to make it easier.",
            "Bend the knees to shorten the lever if the position cannot be held.",
            "Quality of position determines the duration, not the clock.",
        ],

        regressions: [
            "Bent-Knee Hollow Hold",
            "Dead Bug",
        ],

        progressions: [
            "Arms-Overhead Hollow Hold",
            "Hollow Rock",
        ],
    },

];

export function getExercise(slug: string): Exercise | undefined {
    return exercises.find((exercise) => exercise.slug === slug);
}
