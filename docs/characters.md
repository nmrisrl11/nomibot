# Adding a character to NomiBot

**NomiBot** is the component. **Twig** is the first character and the default for existing installations. Only `"twig"` ships today. A second character should have its own silhouette and expressions while keeping the same integration.

## Where the code lives

| File                                      | Responsibility                                                                          |
| ----------------------------------------- | --------------------------------------------------------------------------------------- |
| `nomibot.js`                              | Character lookup, canvas drawing, movement, gestures, trust and the two custom elements |
| `index.js`                                | React props and slotted credit markup                                                   |
| `index.d.ts`                              | Public character IDs and props                                                          |
| `index.html`, `preview.js`, `preview.css` | Visual playground                                                                       |
| `test.mjs`                                | Browser checks with a controlled animation clock                                        |

## First, draw the character

1. Open `index.html` and inspect Twig at actual footer size on both backgrounds. Sketch the new idle, walking, held, sitting and sleeping poses before filling in the less frequent actions.
2. In `nomibot.js`, follow the `drawTwig(ctx, frame, mode, reaction, age, pointer, state, pose)` contract. The renderer receives the existing clock and pose. Keep interaction decisions in the controller.
3. Use the 64 × 36 canvas, integer pixels and the existing foot anchor at y = 33. Use `spriteX` for the horizontal center. Stay inside the moving hit area, 16 pixels either side of that center. Keep the face under the petting area and allow clearance for jumps.
4. Honor temporary reactions, the visit pose, direction, gaze, clipping, rotation and impact. Balance canvas saves and restores. Keep the scene readable as a still frame with reduced motion.

## Register and expose it

Suppose the next character is called Byte. The following is an example for a future change, not an available option.

```js
// After implementing drawByte alongside drawTwig
characters.set("byte", { name: "Byte", draw: drawByte });
```

- Add the entry before registering the custom elements. The bot resolves its character through the map. Accessible control names use the display name. Leave Twig as the fallback for unknown HTML values.
- Extend `NomiBotCharacter` to `"twig" | "byte"`. React forwards the ID to the footer, which forwards it to the bot.
- Add a playground selector when a second character exists. Change the `character` attribute on both footers and the enlarged bot. Update the playground’s Twig-specific copy and captions.
- Put reusable drawing helpers beside the renderers when both characters need them. Avoid duplicating the scheduler, event handlers or memory system. Keep the standalone browser script self-contained.

## Decide what the character remembers

The current score is shared across instances in one page and persisted under `nomibot.twig.trust.v1`. Registering another renderer alone shares that behavior. For independent personalities, introduce per-character state before releasing the new bot. Keep Twig’s existing key, scope reset and mood notifications, and test two different bots side by side. For a purely visual variation, document that memory is shared.

## Check the expansion

- Run `npm ci`, `npx playwright install chromium` and `npm test`. Add a test for the new name, fallback, switching while mounted and cleanup. The existing clock probe targets Twig.
- Check every action in the playground, including letter visits, interruptions, head rubs, tosses and recovery. Verify keyboard focus, working links, narrow layouts, reduced motion and pause.
- Test the React and HTML examples from a packed install. Inspect `npm pack --dry-run` to keep tests, docs assets and development tools out of the runtime.
- Update the [integration guide](npm.md), [README](../README.md), preview images and [changelog](../CHANGELOG.md) with the supported IDs and behavior.
