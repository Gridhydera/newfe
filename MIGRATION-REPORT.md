# Grid frontend migration verification

Source: supplied fr.zip. Date: 13 December 2026.

## Changes

73 native JSX screen/view components cover the 25 original screen families. The original 45 workspace routes remain, with the login route retained. Shared layout, sidebar, typography, colors, tables and source assets were carried into scoped React styling. Iframe document loaders, runtime injection and HTML-string renderers were removed from the active app. Screen loading uses React.lazy; state and events use React hooks/reducers.

Authentication and account identity remain connected to the existing API client. User/role controls use that client's backend contracts inside the original settings layout. No database or backend files are included.

## Verification

- Production build passed.
- Seven automated checks passed: native source restrictions; module components; route preservation; view routing; immutable reducer behavior; exact permission mapping; retained authentication/proxy contracts.
- Browser verification uses deterministic mocked API responses, not the user's live MySQL/backend. Checks cover login failure/success, all 45 workspace routes, no iframe or legacy global runtime, original settings shell/tab navigation, permission save/reload with CSRF, People/task/inventory views, session task creation/reload, inline custom-role creation, browser JavaScript errors, two-minute responsiveness and logout. See browser-verification.json for the final result.
- Desktop visual comparison: 71 initial views at 1440×1000, between 0% and 0.2434% different pixels. Mobile comparison: seven initial views at 390×844, 0% at the selected comparison threshold. Source-versus-native images use the same fonts and viewport. Threshold 0.1, antialiasing excluded. Expected differences include authenticated identity and removal of the demo role-preview switcher. Detailed measurements are included in visual-comparison.json and visual-mobile-comparison.json.

These are bounded checks, not proof of absolute pixel-perfect parity across every state, viewport and browser. Login uses the retained source login design rather than an iframe migration reference.

## Remaining work

This ZIP completes the native screen rendering conversion. It does not complete all business behavior. Non-authentication business modules largely retain source sample data and session-only interactions; their database/API integration remains. Advanced proposal calculations, PDF/Word/ZIP exports, GPS playback, rich editing, drag/drop and report drilldowns require additional porting and acceptance tests. Generic forms/dialogs have not all been compared with the source's deep interaction states. Unsupported advanced exports show an explicit notice.

Live backend integration and authorization should be tested against the user's current backend before production use. Browser fixture success does not establish that the user's backend exposes every retained endpoint or returns identical data shapes.
