---
title: "Vision · Movement recognition"
sidebar_label: "Movement recognition"
---

When **Enable AI Form Tracking** is turned on in [Settings](/docs/software/vision/settings), AFitBot Vision tracks your posture through the movement camera for automatic rep counting and real-time form cues.

## Common on-screen prompts

If a tracking prompt appears during training, adjust as guided to continue:

| On-screen prompt | Likely cause | What to do |
| --- | --- | --- |
| Stand in the center / keep key joints visible | Standing off-center or key joints are cropped out | Adjust your distance using [Camera framing](/docs/software/vision/camera). |
| Face the camera / turn sideways | Facing angle does not match the exercise requirement | Align squarely front-facing or side-facing as prompted. |
| Background interference detected | Someone entered the frame, lighting flickered, or occlusion occurred | Clear the background and pause briefly to resume automatically. |

## Face-Verified Tracking (optional)

Once **Enable AI Form Tracking** is on in [Settings](/docs/software/vision/settings), you can also enable **Face-Verified Tracking**:

- **When to use**: Shared family or studio environments where you want only the signed-in user's reps to be recorded.
- **How it works**: Face the upper camera briefly to confirm your identity before tracking starts.
- **Important**: If **another person steps up to train** while Face-Verified Tracking is enabled, first [switch accounts](/docs/software/vision/login) or turn it off—otherwise tracking and counting stay paused waiting for the signed-in user.

You can turn **Enable AI Form Tracking** on or off anytime in [Settings](/docs/software/vision/settings). If the camera shows video but provides no tracking or misses reps, see [Vision tracking issues](/docs/support/vision).
