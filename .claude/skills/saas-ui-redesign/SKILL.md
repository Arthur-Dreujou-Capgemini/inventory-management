---
name: saas-ui-redesign
description: Redesign a Vue 3 application's UI into a modern SaaS-style interface with a vertical left sidebar (replacing a top nav bar), consistent spacing tokens, and a polished professional look. Use this skill when asked to redesign, modernize or restyle a Vue 3 UI, add or convert to a sidebar navigation, or introduce design tokens and a consistent spacing scale.
---

# SaaS UI Redesign Guidelines

Converts a Vue 3 app with a top navigation bar into a SaaS-style shell: a left sidebar with icons and labels (collapsible to an icon rail, and a drawer on mobile), a token-driven design system (color, spacing, radius, shadow, type), and a light pass over existing views so they use the tokens. The skill is generic, but it reads the target project's own rules first and follows them.

Scope is deliberately bounded: shell, tokens and a light view pass. Views are not restructured internally.

Reference files live in `references/`:
- `references/tokens.css` - starter design-token file
- `references/sidebar-layout.md` - sidebar markup, CSS, collapse and drawer behavior
- `references/icons.md` - inline SVG icon set for nav items
- `references/migration-checklist.md` - hex-to-token mapping method and verification steps

## Workflow

### 1. Discover (read-only, before any edit)
- Read the project root `CLAUDE.md` and any nested `CLAUDE.md` (for example `client/CLAUDE.md`). Their rules win over this skill's defaults. Record them as constraints.
- Locate: the router file (`createRouter` / `routes`), the root component that renders the top nav (usually `App.vue`), the global stylesheet, shared components, and the i18n composable and locale files.
- Count hardcoded colors to size the work, for example `Grep` for `#[0-9a-fA-F]{3,6}` in `src/**/*.vue`.
- Check for UI tests or Playwright selectors that depend on the nav markup. If they exist, update them with the change.
- Check whether the project already loads a font. Do not add a network font without asking.

### 2. Tokens
- Create `src/styles/tokens.css` from `references/tokens.css`.
- Seed the palette from the app's existing colors, so the redesign stays recognizable and on-brand. Do not invent a new brand palette unless the user asks for one.
- Import it once, at the entry point (for example `main.js`), before the app mounts.
- Use a 4px base spacing scale (`--space-1` to `--space-8`). Use rem units, as most project CLAUDE.md files require.

### 3. Shell (sidebar)
- Create `AppSidebar.vue` (Composition API, `<script setup>`, scoped styles). See `references/sidebar-layout.md`.
- Build nav items from one array of `{ to, labelKey, icon }`. Each item's label comes from i18n, not hardcoded text. If a label is hardcoded, move it into the locale files.
- Use `router-link` with active-state classes. Icons come from `references/icons.md`.
- Put the language switcher and profile menu in the sidebar footer, or keep them in a slim content header if the project requires them there.
- Move any sticky filter bar into the content column. Its sticky offset was previously measured from the top nav and must be recalculated.
- The content area gets `margin-left` from `--sidebar-width` (or 0 when collapsed or on mobile). Constrain page width with a max-width container.

### 4. Behavior
- Collapse to an icon rail with `--sidebar-width-collapsed`. Persist the state in `localStorage`, wrapped in try/catch, and render correctly when storage is unavailable.
- Below 768px, the sidebar becomes an off-canvas drawer opened by a hamburger button. It has an overlay, closes on Esc and on route change, and moves focus into the drawer on open and back to the trigger on close.
- Respect `prefers-reduced-motion` by removing transitions.
- Add `aria-label` to icon-only controls, `aria-current="page"` to the active link, and `aria-expanded` to the toggle.

### 5. Light view pass
- Replace hardcoded hex colors, px spacing and radii with tokens. Follow `references/migration-checklist.md`.
- Unify cards, tables, badges and buttons with shared classes in the global stylesheet. Keep scoped styles for component-specific rules.
- Do not restructure view templates beyond what the new shell requires. Keep existing `v-for` keys (use stable ids, not `index`).
- Leave views the user did not ask about untouched if a token swap would change behavior. Say which views were left as-is.

### 6. Verify
- `npm run build` in the client folder must pass.
- Check the layout at about 1440, 1024 and 390px widths: sidebar, collapse, drawer, active states, no horizontal page scroll.
- Check keyboard navigation (Tab order, Esc on the drawer, visible focus).
- Check every locale the app ships, since long translated labels can break the collapsed rail.
- Check that the sticky filter bar still stays in place.
- If Playwright MCP is available, use it for the visual checks. If it is not connected, say so and fall back to manual checks. Do not report visual checks as done without running them.

## Rules
- Follow the project's `CLAUDE.md` first. Preserve its rules, such as no emojis in the UI, scoped styles, rem units and the design palette.
- Any create or significant edit of a `.vue` file is delegated to the `vue-expert` agent when the project provides one.
- Add no new runtime dependencies (no icon or component library) unless the user approves.
- Document non-obvious logic with comments (collapse persistence, drawer focus handling, sticky offset math).
- Do not commit lockfiles or registry configuration.
- Work on a branch. Do not commit unless the user asks.

## Output
Finish with a short summary: files created or changed, tokens introduced, views left unchanged and why, and the verification results (including any checks that were not run).
