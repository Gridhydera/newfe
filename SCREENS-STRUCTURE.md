# Screen components: what changed

Every generated screen in `src/native/screens` has been split into normal React files. **What renders is unchanged:** the same elements, classes, text, `data-native-key` values, styles, row order and click/change handlers. The UI keys (`ui.className("items-1713", …)` and so on) are all kept, so `useScreenUI.jsx` and the module hooks work exactly as before.

## Layout

```
src/native/screens/
  ItemsScreen.jsx          entry file: same path, same default export, registry unchanged
  items/
    AppSide.jsx            section components: export default function AppSide({ ui })
    NavGroup.jsx
    ...
    rows.jsx               row renderers (see below)
    data.json              the sample rows as plain data
    blocks.jsx             (some screens) blocks that sit inside ui.rows()/ui.boardColumn()
```

- **Section components** are named after their main CSS class: `AppSide` for `.app-side`, `Toolbar` for `.toolbar`, `RcSec` for `.rc-sec`, and so on. When the same name comes up twice in a screen, it gets a number (`NavGroup2`).
- **When a screen shows the same block twice** (for example the shell and full-page versions), both places use one component.
- **`data.json` and `rows.jsx`:** repeated rows such as table rows, options and chips live as data. Each entry is `[variant, keyBase, ...values]`:
  - `variant` picks the row layout from `rows.jsx`.
  - `keyBase` is the UI key of the row's first element. Every other key in the row is `keyBase + n`, exactly as in the original.
  - The remaining values are the texts and classes that differ between rows.

  Rendering looks like this: `data.tableRow8.map((row) => renderTableRow8[row[0]](ui, row))`.
- **Render functions instead of components:** the row renderers and everything in `blocks.jsx` are plain functions, not components, on purpose. `ui.rows()` and `ui.boardColumn()` read the `<tr>`/`<div>` children they receive in order to sort, fold and replace rows. A component wrapper would hide those elements from them.

## Screens left exactly as they were

- `MastersScreen`, `SettingsOfficesScreen`, `SettingsTimingsScreen` and `SettingsGeneralScreen`: these are already hand-written React with hooks and imports.
- `FieldActivityScreen`: `tests/phase4b-masters-and-search.test.cjs` checks specific line numbers in it.
- The 20 keys listed in `tools/screen-components/test-keys.txt` (for example `leads-147`) stay in their screen's entry file, because your tests search those files' source for them.

## How it was checked

1. Every one of the 73 screens was rendered before and after the change using a mock `ui`. The check followed the imports and rendered through every component. It ran four variants: all rows visible, about half hidden, and `shell` on and off. Each time it compared every tag, attribute, class, text, key, style and the arguments of every `onClick`/`onChange` call. All 73 matched exactly, with no render errors in either version.
2. The check also fails if a component ever ends up inside `ui.rows()` or `ui.boardColumn()`. None does.
3. `npm test` gives the same result as before: 66 of 70 pass. The 4 that fail also failed in the original, with the same errors:
   - `hooks-stabilization`
   - the reducer test
   - the Phase 4B People test, which looks for a backend file outside this project
   - `shell-render`
4. Deliberately planted mistakes, such as a wrong class in a component file or a wrong key offset, were caught by the check.

`next build` and a browser click-through have not been run, because the workspace this was done in could not install `node_modules`. Please build and click through the main screens once.

## Also included: build speed

- `next.config.mjs`: the single-CPU build limits are removed. If the server runs out of memory, add `experimental: { cpus: 2 }` back.
- `npm run build:webpack` is available as a fallback to the default Turbopack build.

## Next step (optional): retire the key system one module at a time

Each screen is now made of small components, so a module's key-based logic in `useScreenUI.jsx` (for example `if (key === 'today-615')`) can be replaced by ordinary props and handlers inside that module's components. That changes behaviour code, so test each module by hand as you do it.

## Tools

`tools/screen-components/` holds the converter and the render check (they need `npm i -D typescript prettier`):

```
node tools/screen-components/convert.cjs <originalScreensDir> <outDir> tools/screen-components/test-keys.txt
node tools/screen-components/fmt.cjs <outDir> <originalScreensDir>
node tools/screen-components/verify.cjs <originalScreensDir> <outDir>
```

You don't need them for day-to-day work. They're only useful if screens are ever regenerated from the HTML design.
