---
title: "Vision · Rep counting and cues"
sidebar_label: "Rep counting and cues"
---

During training, AFitBot Vision displays exercise demonstrations, live skeleton tracking, form cues, real-time power and range-of-motion graphs, and set progress on the 27-inch screen.

## Training screen layout

![Live training and form cues screen](/img/afitbot/vision/vision-ui-training-self.webp)

- **Top bar & view switcher**: Shows current exercise progress and lets you switch between **Self**, **Split**, and **Tutorial** views.
- **Live video & skeleton overlay**: Tracks key joints and overlays your live skeleton in real time so you can inspect posture at a glance.
- **Form correction card & voice cues**: Highlights key form adjustments on screen and via voice prompts, giving positive `GOOD` feedback on clean reps.
- **Power & range-of-motion charts**: Displays left/right **Exercise Power (W)**, average power, and **Range of Motion** curves on equipment exercises to help spot side-to-side imbalances.
- **Bottom load & set controls**: Shows live weight, resistance mode, finger-ring status, current set and rep/countdown progress, plus pause and skip controls.

## Getting the most from form cues

Common cue categories (depending on the exercise) include:

- **Lower body**: Knee valgus (knees caving in), squat depth, and excessive torso sway;
- **Pressing movements**: Grip width too wide or too narrow, excessive elbow flare, or depth issues;
- **Pulling & isolation**: Bending elbows during straight-arm pulls, shrugging shoulders, or losing posture stability.

Best practices:

1. **Adjust one cue at a time**: Check the demonstration first, then refine one detail at a time rather than making abrupt posture changes under load.
2. **Built-in pacing**: Debounce and repeat cooldowns prevent repetitive voice spam; cues clear automatically once your form improves.
3. **Safety first**: **Never force extra range of motion just to register a rep.** Absence of a cue does not guarantee injury-free form—stop immediately if you feel pain or instability.

## Rest screen & next-set preview

After finishing a set, Vision switches automatically to the **rest screen**, showing the next exercise, target sets/reps, required attachments, and pin positions, with options to **Skip Rest** or **Extend Rest**.

If reps are repeatedly missed or form cues look consistently wrong, note the exercise name, expected reps, and counted reps, then see [troubleshooting rep counts](/docs/support/vision#reps).
