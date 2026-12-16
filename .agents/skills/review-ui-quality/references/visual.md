# Visual consistency

## 1. Establish a reference

Identify the target surfaces, user goals, approved screens and stated exceptions. Inspect maintained design guides, tokens, component variants, stories, themes, layout shells, icons, motion rules and representative rendered screens. Discover the actual system even when it has no formal documentation. Treat repeated patterns as evidence whose authority depends on context.

Build a compact map of rule, evidence, applicable scope, exceptions and confidence. Resolve conflicts among user direction, documented intent, current primitives and legacy implementations. Avoid propagating an inaccessible convention. If no baseline exists, identify stable patterns and offer a small proposed standard separately from proven defects.

## 2. Compare equivalent elements in context

Sample comparable tasks by role and hierarchy. Inspect typography, density, alignment, spacing rhythm, grid, color roles, borders, elevation, corner treatment, icon weight, labels and information hierarchy. Compare action prominence, placement, destructive treatments, keyboard feedback, error messages, loading indicators and motion when they convey equivalent state.

Review relevant themes, breakpoints, input methods, empty and busy states, long labels and translated text. Compare computed styles and actual rendering when available. Separate differences in tokens from differences in visible output. A marketing call to action and a compact editor control can legitimately use distinct treatments. Avoid grading by arbitrary pixel thresholds or raw counts of custom values.

## 3. Locate the source and decide scope

Trace each meaningful deviation to a consumer override, missing variant, shared primitive, token mapping or documented exception. Estimate affected callers and the likely user impact. Group findings by root cause. Rank misleading behavior and broken hierarchy ahead of barely visible differences. Show evidence for keeping intentional variations.

Review-only mode should deliver findings without edits. For authorized changes prefer an established variant or semantic token. Correct a local override locally. Change a shared default only after checking its callers and preserving legitimate variants. Avoid blanket replacements, new abstractions solely for uniformity and unrelated changes to approved components.

## 4. Verify across surfaces

Revisit the target and representative unaffected consumers under matching conditions. Check active, hover, focus, disabled, selected and error states as relevant. Confirm content fits, contrast remains usable and behavior is unchanged. When rendering is unavailable, label source-based inferences and avoid claiming visual parity.

Deliver a short prioritized comparison with surface, reference, deviation, reason it matters, evidence, proposed or applied change, affected scope and verification. Include intentional exceptions and unresolved style decisions. For example, preserve a compact timeline toolbar when its density matches other editor controls despite differing from onboarding.
