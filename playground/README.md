# NomiBot playground

[Live demo](https://nmrisrl11.github.io/nomibot/) · [Visitor gallery](https://nmrisrl11.github.io/nomibot/#gallery) · [Integration guide](../docs/npm.md)

The playground is a private React + Vite app. It has a separate manifest and lockfile. The npm library uses neither the app dependencies nor its production assets.

## Local development

Use Node 24. Run these commands from the repository root.

```sh
npm ci
npm ci --prefix playground
npm run dev --prefix playground
```

Open the printed URL ending in `/nomibot/`. The dev server imports the local runtime modules directly. Reload after editing a custom element so the browser registers the new definition.

## Try a footer

1. Pick a robot or open a direct link such as [Orbit](https://nmrisrl11.github.io/nomibot/?character=orbit). The URL shares the character only.
2. Try the signature button, animation menu, petting and dragging. In Auto, tap the credit or select Full tour. Keyboard users can focus a companion and press **P** to pet it.
3. Open **Customize** to set the credit, optional HTTP or HTTPS link, typography, seasonal accessories and both palettes.
4. Under **Use this footer**, select React or HTML and choose a palette. **Copy code** includes the chosen design. Playback controls and saved trust are local to the demo. React needs `npm install nomibot`. The HTML snippet loads a versioned browser script from jsDelivr. For self-hosting, see the [integration guide](../docs/npm.md).

The page follows the system color scheme until you toggle it. The gallery retains favorites in `nomibot.gallery.stars`, the theme uses `nomibot.theme` and trust is stored per character. All three work without an account. Reduced motion follows the device setting.

## Where to edit

| Path                                                     | Responsibility                                     |
| -------------------------------------------------------- | -------------------------------------------------- |
| [src/main.tsx](src/main.tsx)                             | Theme, navigation, selected character and playback |
| [src/lib/bot.ts](src/lib/bot.ts)                         | Custom element types and roster from the library   |
| [src/components/stage.tsx](src/components/stage.tsx)     | Live robot, controls and thumbnails                |
| [src/lib/meadow.ts](src/lib/meadow.ts)                   | Day and night pixel scenery                        |
| [src/components/gallery.tsx](src/components/gallery.tsx) | Pose comparison and favorites                      |
| [src/components/editor.tsx](src/components/editor.tsx)   | Light and dark footer previews                     |
| [src/lib/export.ts](src/lib/export.ts)                   | Shared settings, validation and code generation    |
| [src/components/code.tsx](src/components/code.tsx)       | Highlighting and clipboard feedback                |
| [src/index.css](src/index.css)                           | Tailwind entry point, tokens and layout            |

Follow [Adding a character](../docs/characters.md#adding-a-character) to extend the roster. Add shadcn components from the playground directory with `npx shadcn@latest add <component>`. The project uses Radix Nova, Lucide and the `@/` alias.

## Checks and deployment

Install the recommended OXC and Tailwind CSS VS Code extensions. Oxfmt handles save formatting and class sorting. Run the following from the repository root.

```sh
npm run lint
npm run format:check
npm run lint:tailwind --prefix playground
npm run check:pack
npx playwright install chromium
npm test
npm run build --prefix playground
npm test --prefix playground
```

Use `npm run format` and `npm run lint:tailwind --prefix playground -- --fix` to apply fixes. The root tests build the standalone script used by the HTML export test. The app tests start Vite preview on a temporary loopback port. For manual inspection use `npm run preview --prefix playground` after the app build.

[CI](../.github/workflows/ci.yml) caches both npm installs and Chromium downloads. Quality and browser checks run in parallel. Only a green main build publishes the tested `playground/dist/` artifact to GitHub Pages. Keep the Vite base at `/nomibot/`. The old gallery URL redirects to the hash route, so existing links still work. Releasing a library version is a separate [npm and mirror workflow](../docs/npm.md#publishing-and-maintaining-the-mirror).
