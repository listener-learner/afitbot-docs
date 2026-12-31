---
title: "Troubleshooting"
---

To stop the motors immediately, press the [e-stop button](/docs/smith/emergency). Before troubleshooting, rest the bar securely or return the cable attachments to their resting position.

## Control panel blank or setup not finished {/* #startup */}

- **Blank control panel**: stop using the machine, note what you saw at power-on and [contact support](/docs/support/contact). For the system version in a service request, write "unavailable".
- **Powered on but setup not finished**: complete the checks shown in the pre-use prompts (see [first startup and setup](/docs/smith/start)), tap confirm to start and wait until the control panel shows that the machine is ready. If setup still cannot finish, stop using the machine, record the message and [contact support](/docs/support/contact).

## Bar or cable sticks or makes unusual noises

Stop training. Do not force or dismantle the mechanism. Note the affected side and movement and request service.

## Unexpected weight or resistance

Stop use. Do not repeat loaded tests. From a safe position, note the weight, units, mode and load status.

## Network or device connection fails

Check whether discovery, account binding or display connectivity failed. See [connection issues](/docs/support/connection).

## Switching between bar and cables {/* #switch */}

To change how the motors apply resistance, see [changing resistance modes](/docs/smith/switch-mode). To switch between the bar and cables, class training shows a prompt automatically; in free training tap "Bar" or "Cable". Wait until the control panel shows Standard mode, 5 kg total for both sides, then follow the steps.

[From cable to bar](/docs/smith/controls#to-bar) · [From bar to cable](/docs/smith/controls#to-cable)

- **Preparation failed before transfer**: keep the handles still and tap "Retry preparation".
- **Confirmation failed after transfer**: check both attachment points and the on-screen prompt. Once both handles are securely attached, tap "Retry finish".
- **Weight changed after cancelling a switch**: if the system already set 5 kg total, cancelling keeps the original attachment at Standard mode, 5 kg total. Check that the handles match the attachment shown on screen, then set the training weight again.
- **Rep count resets after switching**: counting starts from 0 for the new attachment; workout time keeps accumulating.

## No motor resistance when lowering the bar {/* #bar */}

Rest the bar securely first and end the current set. This usually happens when a mode-switch handle was not at the lowest position during power-on or reset. Recalibrate the motors as follows.

1. <strong>Return the bar to its original attachment position.</strong> Select "Cable" on the screen. Once the control panel shows Standard mode, 5 kg total, move the bar back to the height where the handles were transferred, align it with both carriages and rest it securely.
2. <strong>Return the handles to the carriages.</strong> Transfer both mode-switch handles from the bar to the matching carriages. After confirming both handles are secure, finish the switch as prompted on screen.
3. <strong>Lower the carriages to the lowest position.</strong> Move [both carriages to the lowest position](/docs/smith/cable-use) and check that both pins are seated in their holes.
4. <strong>Recalibrate the motors.</strong> Remove the load, rest the handles and confirm nobody is nearby. On the control panel home screen tap "Calibrate" and then "Confirm and calibrate". Stay clear of the handles and cables while the cables retract.

<div className="af-app-steps af-smith-pair af-frame-3x2">
<figure className="af-app-shot af-smith-shot af-smith-control">

![Calibrating. Keep clear of the handles and cables until calibration finishes.](/img/afitbot/smith/ui/control-calibrating-en.webp)

<figcaption><strong>Calibrating.</strong> Keep clear of the handles and cables until calibration finishes.</figcaption>
</figure>
<figure className="af-app-shot af-smith-shot af-smith-control">

![Calibration complete. The panel confirms Standard mode and 5 kg total.](/img/afitbot/smith/ui/control-calibrated-en.webp)

<figcaption><strong>Calibration complete.</strong> The panel confirms Standard mode and 5 kg total.</figcaption>
</figure>
</div>

After calibration, to continue bar training, [switch back to the bar](/docs/smith/controls#to-bar) at the lowest position. If you cannot align safely, calibration fails or resistance is still abnormal, stop using the machine and [contact support](/docs/support/contact).

## Motor pays out cable when moving a carriage {/* #cable */}

Stop moving immediately, hold the carriage and lock it. If a mode-switch handle is still on the bar, moving the carriage pulls cable from the motor. Hang the handle securely on the matching carriage first, then [adjust the outlet height](/docs/smith/cable-use). When adjusting carriage height normally, there is no need to reference the bar height.

If cable travel is insufficient or a connector hits the top of the frame, stop using the machine and never force the cable. Check that the transfer was done at the lowest position, that the handles are secure and that the cable path is clear. Resume only after the fault is cleared.

## Control panel and training display show different weights {/* #weight */}

In bar classes both screens show total weight for both sides. In cable classes the smart training display shows the weight for one side, while the control panel shows left and right weights separately. For example, at 10 kg per side the smart display shows 10 kg and the control panel shows 10 kg on each side. Compare readings from the same attachment and the same set.

To adjust left and right separately, turn on "Single-side" when using the control panel alone; choose "Adjust Separately" when using the smart training display in free training. [See weight adjustment examples](/docs/smith/adjust)

## Fault codes and service

Save the complete code and message. See [error codes](/docs/support/errors) and contact [support](/docs/support/contact) if the fault is not confirmed cleared.

## No voice response {/* #voice */}

<strong>Ordinary commands need a new wake word each time.</strong> If the first command worked but the second gets no response, wake the voice assistant again and give the next command after the reply finishes.

For emergency weight reduction, just say "停停停" (stop, stop, stop) without waking the assistant. Resistance drops to 0.5 kg per side, 1 kg total. To stop the machine immediately, press the [e-stop button](/docs/smith/emergency).

<strong>Dual-screen connection:</strong> if the control panel shows "Android connected" at the top, say "Hi Jolley" or "你好小智" to the smart training display.

<strong>Control panel used alone:</strong> confirm "AI voice" is on in Settings. Say "你好小智" or tap the AI icon in the bottom-right corner, wait for the cyan ring to blink slowly, then give the command. If no command is given within about 10 seconds, wake the assistant again.

Basic training commands work offline. If weight and mode commands work but AI class recommendations do not respond, check the smart training display's [network connection](/docs/support/connection).

## Update failure or rollback {/* #update */}

Keep power and Wi-Fi connected during an update. If the update does not finish, check the network and retry, or choose "Continue with current version" to keep the existing version and update later.

After an update restart, complete startup initialization again. If you need to roll back or the fault message persists, check the device model and system version in "Settings → About device" on the control panel. Record both together with the full message and [contact support](/docs/support/contact). Do not install other firmware yourself.
