---
name: review-ui-quality
description: "Review visual consistency, interaction feedback, gestures, motion and interruption behavior across existing screens. Select visual, interaction or combined scope. Use targeted comparison for annotated screenshot fixes."
---

# Review UI quality

Review without edits unless asked for a change. Identify the user task, approved surfaces and protected exceptions. Read the existing design guidance and trace relevant primitives, tokens and component variants. Treat frequent patterns as evidence, not authority. Avoid imposing an unrelated visual style.

## Select one path or combine them

- For alignment, typography, hierarchy, component drift or theming, use [visual consistency](references/visual.md). Skip unrelated gesture tests.
- For feedback, gestures, animation, interruption or timing, use [interaction quality](references/interaction.md). Follow a task through cancellation and recovery.
- For both, share the same representative captures and state inventory. Consolidate findings by root cause. A single token may affect several controls.

Distinguish static differences from actual loss of input, focus, progress or context. Give these functional impacts priority. A motion concern may warrant a separate performance trace or formal accessibility check. Avoid claiming either from a visual review.

Report the reference, observed deviation, user impact, owning layer, narrow correction and test evidence. Include intentional exceptions. For approved changes preserve unrelated variants, reproduce the exact issue and compare affected and unaffected consumers. State which input methods or rendered states remain unverified.
