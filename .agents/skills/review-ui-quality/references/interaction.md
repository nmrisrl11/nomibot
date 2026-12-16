# Interaction quality

## 1. Describe the interaction contract

Identify the screen, trigger, expected outcome, state owner and existing motion primitives. Inspect design guidance, comparable controls, component defaults, event handlers, animation definitions and user preferences. Identify the moment an action is accepted, when it becomes durable and how that is communicated.

Map the relevant states such as idle, hover, focus, pressed, dragging, pending, success, cancelled and failure. Record valid transitions, what users see or hear, whether another action is allowed and how they exit. Identify feedback already supplied by the platform or a nested component before recommending additional motion.

## 2. Observe input and interruption

Exercise supported pointer, keyboard and touch paths. Look for hover-only affordances, focus loss, accidental activation during scroll, long-press conflicts, duplicate click handling and gestures without an accessible alternative. Test press then leave, pointer cancellation, rapid reversals, Escape, route changes and return focus when relevant. Preserve native shortcuts and scrolling.

For asynchronous work simulate immediate, delayed and failed responses. Check stale completion after navigation, retries, optimistic rollback and repeated input. Verify pending feedback does not imply success. Confirm visual, semantic and announced states agree. Use isolated services for actions that would otherwise mutate real data.

## 3. Evaluate motion in context

Decide whether motion communicates cause, direction, continuity or a meaningful change. Compare timing, easing and sequencing with analogous components. Identify competing cues, delayed input, clipping, unexpected movement and animations that outlive their owner. Prefer a single clear signal. Avoid fixed universal timing budgets.

Check system reduced motion and any application override, including preference changes during playback. Inspect CSS and script-driven behavior. Preserve essential status and final state when animation is skipped. For ambient effects check visibility, background tabs, cleanup, repeated mounting and recovery. Distinguish a visible hitch from a measured frame cost. Never claim real-device smoothness from static inspection.

## 4. Recommend or refine

Prioritize blocked actions, incorrect outcomes and lost context before aesthetic refinements. Report the trigger sequence, expected state, observed behavior, cause, evidence, smallest change and regression check. Include justified no-change decisions and any untested input methods.

For approved edits reuse the product’s primitives and state model. Keep correctness independent of animation completion events. Compare before and after at relevant input speeds, themes, motion settings and viewports.

## Reversal example

| Drawer state | Input | Immediate result | Completion |
| --- | --- | --- | --- |
| Closed | Open | Expose content, move focus inside | Open |
| Opening | Escape | Cancel entering, restore trigger focus | Closed |
| Closing | Open | Discard stale close callbacks | Open |

Start opening, press Escape before the transition ends, then immediately reopen. After both deadlines verify the drawer stays operable with one active focus owner. Repeat with transitions disabled.
