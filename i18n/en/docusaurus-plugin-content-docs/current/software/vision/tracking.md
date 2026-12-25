---
title: "Vision · Movement recognition"
sidebar_label: "Movement recognition"
---

When **AI Movement Recognition** is enabled, AFitBot Vision tracks your pose through the movement camera and coordinates with Smith motor telemetry for person locking, automatic counting, and real-time form cues.

## Person locking

At the start of a set, Vision locks onto the active user to ignore background motion and passersby:

1. **Searching & locking**: Stand inside the movement camera frame and hold steady for about 1 second until the lock completes.
2. **Locked**: The skeleton stabilizes on screen and tracking begins.
3. **Common status prompts**:

| On-screen prompt | Likely cause | What to do |
| --- | --- | --- |
| Stand in the center / keep key joints visible | Standing off-center or shoulders, hips, or legs are cropped out | Adjust your distance using [Camera framing](/docs/software/vision/camera). |
| Face the camera / turn sideways | Facing angle does not match the exercise requirement | Align squarely front-facing or side-facing as prompted. |
| Background interference detected | Someone entered the frame, lighting flickered, or heavy occlusion occurred | Clear the background and hold steady for 1 second to recover lock. |

## Training Face Lock (optional)

Once **AI Movement Recognition** is enabled in [Settings](/docs/software/vision/settings), you can also turn on **Training Face Lock**:

- **When to use**: Shared family or studio environments where you want only the signed-in user's reps to be recorded.
- **How it works**: Face the upper camera briefly to confirm your identity before tracking starts.
- **Important**: If **another person steps up to train** while Face Lock is enabled, first [switch accounts](/docs/software/vision/login) or turn Face Lock off—otherwise tracking and counting stay paused waiting for the signed-in user.

You can turn **AI Movement Recognition** on or off anytime in [Settings](/docs/software/vision/settings). If the camera shows video but provides no tracking or misses reps, see [Vision tracking issues](/docs/support/vision).
