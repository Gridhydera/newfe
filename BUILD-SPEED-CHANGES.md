# Build speed changes

The production build was slow because `src/native/screens` held about 35 MB of generated JSX, and `next.config.mjs` forced the build onto one CPU.

## What changed

1. **Screens shrunk from 34 MB to 13 MB** (`src/native/screens/*.jsx`), with nothing changed in what they render:
   - Repeated table rows (for example the 1,067 rows in `ItemsScreen`) are now stored as data arrays at the top of each file and rendered with `.map()`. Each row keeps exactly the same `ui.className` / `ui.text` / `ui.activate` / `ui.visible` keys and the same `data-native-key` values as before.
   - Indentation now uses tabs instead of spaces.
   - No attributes were removed. Every `data-native-key` is still rendered, because `useScreenUI.jsx` reads them (for example in `boardColumn`).
   - These five screens were left exactly as they were:
     - `MastersScreen`, `SettingsGeneralScreen`, `SettingsOfficesScreen` and `SettingsTimingsScreen`, because they import other components.
     - `FieldActivityScreen`, because `tests/phase4b-masters-and-search.test.cjs` checks specific line numbers in it.
2. **`next.config.mjs`**: removed `experimental.cpus: 1`, `webpackBuildWorker: false` and the disabled parallel compiles. This only affects how the build runs, not the output.
3. **`package.json`**: added `npm run build:webpack` as a fallback. `npm run build` is unchanged (Turbopack).

## How it was checked

Every one of the 73 screens was rendered before and after the change using a mock `ui`, in four variants: all rows visible, about half the rows hidden, and `shell` on and off. Each run compared the full element tree: every tag, class, text, `data-native-key`, style, row order, and the arguments of every `onClick`/`onChange` handler call. All 73 matched exactly.

`npm test` gives the same result as before: 66 of 70 pass. The 4 that fail also failed before these changes:
- `hooks-stabilization`
- the reducer test
- the Phase 4B People test
- `shell-render`

`next build` itself has not been run, because the workspace these changes were made in could not install `node_modules`.

## If the server runs out of memory

Run `NODE_OPTIONS=--max-old-space-size=4096 npm run build`, or add `experimental: { cpus: 2 }` back to `next.config.mjs`.

## If screens are regenerated from the design again

```
npm i -D typescript
node tools/shrink-screens/codemod.cjs <originalScreensDir> src/native/screens tools/shrink-screens/refkeys.txt
node tools/shrink-screens/verify.cjs <originalScreensDir> src/native/screens
```

`refkeys.txt` lists the keys that code or tests outside the screens refer to by name. Elements carrying those keys are never combined into templates.
