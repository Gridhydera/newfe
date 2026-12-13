# Grid native React frontend

Converted from the supplied `fr.zip`. This package replaces the iframe and HTML-runtime presentation with native React/Next.js screens while retaining the original visual design and routes.

## Run

Use Node.js 22.22.2+ or 24.15.0+.

1. Back up your current frontend. Extract this ZIP; its `frontend` directory is the replacement frontend only.
2. Copy your existing frontend `.env.local` into that directory, or copy `.env.example` to `.env.local`. Set `GRID_API_ORIGIN=http://127.0.0.1:4000` for your local API.
3. Keep your existing backend and MySQL running. This package does not change your database or seed credentials.
4. Run `npm ci`, then `npm run dev`. Open http://localhost:3000.
5. Production: `npm run build`, then `npm start`. Checks: `npm test`.

Authentication uses the existing same-origin `/api/v1` proxy, HTTP-only session cookie, `/auth/me`, login/logout and CSRF token handling. The displayed account comes from the authenticated user. User and role management requires the existing `/users`, `/roles`, `/permissions/catalog` and employee-access endpoints. Do not replace your backend with this ZIP.

## Structure

- `src/native/screens`: 73 native JSX screen/view components across 25 original modules.
- `src/native/registry.js`: lazy React screen loading.
- `src/native/metadata`: declarative form/table metadata, not executable HTML.
- `src/native/hooks`: React state, navigation and interaction handlers.
- `src/native/RoleManagement.jsx`: existing user/role API integration in the original settings layout.
- `src/native/*.css` and `public`: original scoped styling, bundled fonts and assets.

The active app has no iframe, HTML parser, injected HTML documents or legacy runtime script loader. Original route files remain in `src/pages`.

## Scope and limitations

This is a native presentation migration, not a claim of complete workflow parity. Authentication and role permissions use the existing API. Other business modules retain sample source data and session-only draft/record behavior; they have not all been integrated with backend APIs. Session drafts persist within that browser tab and are not database records.

Advanced proposal calculations, PDF/Word/ZIP document generation, GPS replay, rich editing, report drilldowns and drag/drop workflows need further implementation and acceptance testing. Unsupported advanced exports show a notice instead of producing a falsely labeled file. Review these workflows before production use.

Visual comparison covers specified initial views, not every modal, interaction or screen size. The original design is preserved closely, but absolute pixel-perfect parity is not certified. See MIGRATION-REPORT.md for verification boundaries.
