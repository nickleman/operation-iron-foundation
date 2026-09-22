# 2.3F — Exercise Encyclopedia Integration - Results

<!--toc:start-->
- [2.3F — Exercise Encyclopedia Integration - Results](#23f-exercise-encyclopedia-integration-results)
  - [2.3F changes](#23f-changes)
  - [Verification](#verification)
<!--toc:end-->

Yes — that makes sense. I treated **2.3F as the point where the exercise
selection becomes an actual integrated part of the encyclopedia and Phase 2**,
rather than waiting until later.

## 2.3F changes

I made the following targeted changes in the working copy:

1. **Added Inverted Row as Exercise 11**

   * Full encyclopedia entry
   * Setup and execution
   * Common mistakes
   * Coach tips
   * Regression/progression paths
   * Stable-support safety requirements
   * Illustration reference

2. **Integrated the Inverted Row into Phase 2**

   * Added it to all four Thursday Upper Body sessions.
   * It replaces the repeated incline-push-up slot rather than simply adding more
     workload.
   * Progression is:

     * W1: 5 reps
     * W2: 6 reps
     * W3: 8 reps
     * W4: 5 reps for consolidation
   * This finally gives the upper-body sessions an actual **push + pull** structure.

3. **Updated the exercise page's training reference**

   * Exercise pages now look at both Phase 1 **and Phase 2** workouts.
   * The Inverted Row page therefore automatically shows its Phase 2 training
     references.

4. **Added the currently approved Inverted Row illustration**

   * `public/illustrations/exercises/inverted-row.png`
   * 1536×1024 PNG.

5. **No changes to the ten existing exercise definitions.**

   * They remain the foundation.
   * The regenerated ten illustrations can replace their current assets later
     without changing the encyclopedia data.

## Verification

The resulting working copy has:

* **11 encyclopedia exercises**
* **11 unique Phase 2 exercise references**
* **0 Phase 2 exercises missing an encyclopedia entry**
* **0 encyclopedia exercises missing an illustration**
* **0 Phase 2 exercises missing an illustration**
* Inverted Row appears in **4 Phase 2 workouts**
* Existing Phase 2 workout structure remains intact.

One important validation limitation: the bundled Astro environment in the saved
2.2C project currently fails `astro check`/`astro build` without useful
diagnostics, and direct `tsc` reports an existing `astro.config.ts` Vite typing
error. So I **cannot honestly call the TypeScript/Astro validation clean** from
this working copy. The structural/content verification above is clean.

I've also prepared the exact source changes as a patch:

[Download the 2.3F patch](sandbox:/mnt/data/oif-current/2.3F.patch)

And the approved Inverted Row asset separately:

[Download the Inverted Row illustration](sandbox:/mnt/data/oif-current/assets/inverted-row.png)
```patch
--- a/src/data/exercises.ts	2026-09-04 23:00:15.000000000 +0000
+++ b/src/data/exercises.ts	2026-09-13 12:14:27.830056800 +0000
@@ -805,7 +805,89 @@
             caption:
                 "Incline push-up — maintain a rigid body line while pressing from a stable elevated surface."
         }
-    }
+    },
+
+    {
+        number: "11",
+        slug: "inverted-row",
+        name: "Inverted Row",
+        subtitle:
+            "Foundational horizontal pulling movement for developing upper-back strength, pulling endurance, and trunk control.",
+
+        difficulty: "Recruit",
+        equipment: "Stable Load-Bearing Surface",
+        primary: "Upper Back / Biceps",
+        secondary: "Rear Shoulders / Core",
+
+        mission:
+            "Develop horizontal pulling strength while maintaining a controlled body position and stable shoulder mechanics.",
+
+        setup: [
+            {
+                description:
+                    "Use only a stable, load-bearing support that cannot slide, tip, fold, or collapse under your bodyweight.",
+            },
+            {
+                description:
+                    "Position yourself beneath the support with your hands gripping the edge and your body extended in a controlled line.",
+            },
+            {
+                description:
+                    "Set your shoulders down and back, brace your abdomen, and keep your feet planted.",
+            },
+        ],
+
+        execution: [
+            {
+                description:
+                    "Pull your chest toward the support while keeping your body aligned from shoulders through hips to feet.",
+            },
+            {
+                description:
+                    "Drive your elbows back in a controlled path without shrugging your shoulders toward your ears.",
+            },
+            {
+                description:
+                    "Pause briefly when your chest reaches the appropriate position without forcing the range of motion.",
+            },
+            {
+                description:
+                    "Lower yourself under control until your arms are extended, maintaining trunk and shoulder control.",
+            },
+        ],
+
+        commonMistakes: [
+            "Using an unstable or unsuitable support.",
+            "Allowing the hips to sag or the body to fold at the waist.",
+            "Shrugging the shoulders during the pull.",
+            "Jerking the body toward the support.",
+            "Dropping rapidly during the return.",
+        ],
+
+        coachTips: [
+            "Test the support before every session. Do not improvise if a suitable support is unavailable.",
+            "Keep the body moving as one unit throughout the repetition.",
+            "Think about bringing the chest to the support rather than pulling only with the arms.",
+            "Use a more upright body position to reduce the difficulty while learning the movement.",
+        ],
+
+        regressions: [
+            "More Upright Inverted Row",
+            "Bent-Knee Inverted Row",
+        ],
+
+        progressions: [
+            "More Horizontal Inverted Row",
+            "Feet-Elevated Inverted Row",
+        ],
+
+        illustration: {
+            src: "/illustrations/exercises/inverted-row.png",
+            alt: "Demonstration of an inverted row using a stable load-bearing support",
+            caption:
+                "Inverted row — pull the chest toward a stable support while maintaining whole-body alignment.",
+        },
+    },
 ];
 
 export function getExercise(slug: string): Exercise | undefined {
--- a/src/pages/exercise/[slug].astro	2026-08-29 10:37:22.000000000 +0000
+++ b/src/pages/exercise/[slug].astro	2026-09-13 12:13:43.149720670 +0000
@@ -4,6 +4,7 @@
 import ExercisePage from "../../components/ExercisePage.astro";
 import { exercises } from "../../data/exercises";
 import { phase1Workouts } from "../../data/phase-1";
+import { phase2Workouts } from "../../data/phase-2";
 
 export function getStaticPaths() {
     return exercises.map((exercise) => ({
@@ -18,7 +19,7 @@
 
 const { exercise } = Astro.props;
 
-const usedInWorkouts = phase1Workouts.filter((workout) =>
+const usedInWorkouts = [...phase1Workouts, ...phase2Workouts].filter((workout) =>
     workout.blocks.some((block) =>
         block.exercises.some(
             (prescription) => prescription.exercise === exercise.slug,
@@ -58,7 +59,7 @@
 
                     <p class="mt-2 max-w-2xl text-sm leading-6 text-muted">
                         This movement is currently prescribed in the following
-                        Phase 1 training sessions.
+                        Phase 1 and Phase 2 training sessions.
                     </p>
 
                     <div class="mt-6 grid gap-3 md:grid-cols-2">
--- a/src/data/phase-2.ts	2026-09-07 11:44:36.000000000 +0000
+++ b/src/data/phase-2.ts	2026-09-13 12:16:29.538013984 +0000
@@ -303,7 +303,7 @@
 
     title: "Upper Body + Core I",
     mission:
-      "Establish increased upper-body strength-endurance while reinforcing trunk control during repeated pushing work.",
+      "Establish upper-body strength-endurance through controlled pushing and pulling work while reinforcing trunk control.",
 
     type: "training",
     duration: 30,
@@ -331,12 +331,13 @@
             note: "Use incline push-ups if necessary to preserve clean movement."
           },
           {
-            exercise: "incline-push-up",
+            exercise: "inverted-row",
             type: "fixed",
             sets: 1,
-            target: 6,
+            target: 5,
             unit: "reps",
-            rest: 30
+            rest: 30,
+            note: "Use a more upright body position if needed. Use only a stable load-bearing support."
           },
           {
             exercise: "plank",
@@ -356,7 +357,7 @@
           }
         ],
         note:
-          "Use the incline variation to add useful work without forcing technical failure on standard push-ups."
+          "Use an easier pushing or pulling variation to keep the work productive without forcing technical failure."
       }
     ],
 
@@ -384,7 +385,7 @@
 
     coachTips: [
       "Standard push-ups are strength-endurance work, not a daily max test.",
-      "Use the incline variation to keep total volume productive.",
+      "Use an easier pushing or pulling variation to keep total volume productive.",
       "Keep the ribs and hips controlled during every push-up."
     ]
   },
@@ -766,7 +767,7 @@
 
     title: "Upper Body + Core II",
     mission:
-      "Build upper-body strength-endurance through additional productive pushing work while preserving trunk control.",
+      "Build upper-body strength-endurance through additional productive pushing and pulling work while preserving trunk control.",
 
     type: "training",
     duration: 30,
@@ -794,12 +795,13 @@
             note: "Use incline push-ups when standard repetitions cannot remain clean."
           },
           {
-            exercise: "incline-push-up",
+            exercise: "inverted-row",
             type: "fixed",
             sets: 1,
-            target: 8,
+            target: 6,
             unit: "reps",
-            rest: 25
+            rest: 25,
+            note: "Use a more upright body position if needed. Use only a stable load-bearing support."
           },
           {
             exercise: "plank",
@@ -819,7 +821,7 @@
           }
         ],
         note:
-          "The additional work comes from volume and shorter planned rest, not from pushing every set to failure."
+          "The additional work comes from volume and shorter planned rest, not from pushing or pulling every set to failure."
       }
     ],
 
@@ -848,7 +850,7 @@
     coachTips: [
       "Do not let shorter rest turn into rushed repetitions.",
       "Keep the shoulder blades and trunk controlled throughout each push-up.",
-      "If standard push-ups deteriorate, switch variations instead of grinding out poor repetitions."
+      "If a pushing or pulling movement deteriorates, switch to an easier variation instead of grinding out poor repetitions."
     ]
   },
 
@@ -1219,7 +1221,7 @@
 
     title: "Upper Body + Core III",
     mission:
-      "Deliver the highest planned upper-body and trunk workload of Phase 2 while preserving clean pressing mechanics.",
+      "Deliver the highest planned upper-body and trunk workload of Phase 2 through controlled pushing and pulling while preserving clean mechanics.",
 
     type: "training",
     duration: 30,
@@ -1247,12 +1249,13 @@
             note: "Use incline push-ups if standard repetitions lose quality."
           },
           {
-            exercise: "incline-push-up",
+            exercise: "inverted-row",
             type: "fixed",
             sets: 1,
             target: 8,
             unit: "reps",
-            rest: 20
+            rest: 20,
+            note: "Use a more upright body position if needed. Use only a stable load-bearing support."
           },
           {
             exercise: "plank",
@@ -1272,7 +1275,7 @@
           }
         ],
         note:
-          "This is the highest upper-body workload of the phase. Maintain a rigid trunk and controlled pressing path."
+          "This is the highest upper-body workload of the phase. Maintain a rigid trunk and controlled pushing and pulling mechanics."
       }
     ],
 
@@ -1284,7 +1287,7 @@
     coachTips: [
       "Do not turn the final round into a max-effort push-up test.",
       "Keep the hips from sagging or lifting during all trunk work.",
-      "Use the incline variation to maintain productive volume when necessary."
+      "Use easier pushing or pulling variations to maintain productive volume when necessary."
     ]
   },
 
@@ -1635,7 +1638,7 @@
 
     title: "Upper Body Consolidation",
     mission:
-      "Maintain upper-body and trunk capability with controlled work while preserving recovery for the Phase 2 assessment.",
+      "Maintain upper-body pushing, pulling, and trunk capability with controlled work while preserving recovery for the Phase 2 assessment.",
 
     type: "training",
     duration: 30,
@@ -1663,12 +1666,13 @@
             note: "Keep repetitions submaximal and technically clean."
           },
           {
-            exercise: "incline-push-up",
+            exercise: "inverted-row",
             type: "fixed",
             sets: 1,
-            target: 6,
+            target: 5,
             unit: "reps",
-            rest: 30
+            rest: 30,
+            note: "Use a more upright body position if needed. Use only a stable load-bearing support."
           },
           {
             exercise: "plank",
@@ -1699,6 +1703,7 @@
 
     coachTips: [
       "Finish with recovery capacity remaining.",
+      "Use only a stable support for inverted rows and keep the pulling work submaximal.",
       "Do not test yourself during today's push-ups.",
       "The goal is to maintain readiness, not create a new training stimulus."
     ]

```

And the approved Inverted Row asset separately:

Download the Inverted Row illustration

**2.3F is substantively complete.** The remaining ten illustration replacements
are an asset-generation task, not an encyclopedia-integration blocker. Once
you're able to generate those tomorrow, we can swap them in and do the final
**2.3 verification/audit** before moving to 2.4.


