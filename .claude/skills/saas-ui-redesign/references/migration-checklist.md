# Token Migration Checklist

Method for replacing hardcoded values in views and components with design tokens, without changing behavior.

## 1. Inventory

Count what is there before changing anything:

```text
Grep: #[0-9a-fA-F]{3,6}\b        in src/**/*.vue     (count by file)
Grep: \b\d+px\b                   in src/**/*.vue     (spacing, radius, sizes)
Grep: border-radius:              in src/**/*.vue
```

Record the most frequent values. They are the candidates for tokens. Values that appear once are usually one-off and can stay as they are.

## 2. Map values to tokens

| Found value | Token | Notes |
|---|---|---|
| `#f8fafc` | `--color-bg` | page background |
| `#ffffff` / `#fff` | `--color-surface` | cards, panels |
| `#f1f5f9` | `--color-surface-muted` | hover rows, table headers |
| `#e2e8f0` | `--color-border` | all borders and dividers |
| `#1e293b` | `--color-text` | body text |
| `#0f172a` | `--color-text-strong` | headings |
| `#64748b` | `--color-text-muted` | labels, helper text |
| `#475569` / `#334155` | `--color-text-subtle` | secondary body text |
| `#2563eb` | `--color-primary` | primary buttons, links, active accents |
| `#eff6ff` | `--color-primary-soft` | active or selected background |
| `#059669` | `--color-success` | positive status |
| `#ea580c` | `--color-warning` | warning status |
| `#dc2626` | `--color-danger` | errors, negative values |
| `#d1fae5` / `#065f46` | `--color-success-soft` / `--color-success-text` | badge pair |
| `#fed7aa` / `#92400e` | `--color-warning-soft` / `--color-warning-text` | badge pair |
| `#fecaca` / `#991b1b` | `--color-danger-soft` / `--color-danger-text` | badge pair |
| `#dbeafe` / `#1e40af` | `--color-info-soft` / `--color-info-text` | badge pair |

Spacing and radius:

| Found | Token |
|---|---|
| `0.25rem`, `4px` | `--space-1` |
| `0.5rem`, `8px` | `--space-2` |
| `0.75rem`, `12px` | `--space-3` |
| `1rem`, `16px` | `--space-4` |
| `1.25rem`, `20px` | `--space-5` |
| `1.5rem`, `24px` | `--space-6` |
| `2rem`, `32px` | `--space-8` |
| `6px`, `0.375rem` | `--radius-sm` |
| `8px`, `0.5rem` | `--radius-md` |
| `10px`, `0.625rem`, `12px`, `0.75rem` | `--radius-lg` (round to the nearest step) |

Values that do not match a step (for example `13px`) should be rounded to the nearest token only if the visual change is acceptable. Otherwise keep them and note the exception.

## 3. Migration rules
- Change one file at a time. Build after each batch.
- Replace values, not structure. Do not reorder selectors or templates in this pass.
- Keep component-specific layout (grid templates, widths tied to content) in scoped styles.
- Do not replace colors inside SVG charts with tokens if the chart library needs literal values. Use `var()` only where CSS is applied.
- Chart colors may need a separate palette. Check whether the project already has one before inventing it.
- Preserve status meaning. A red that means "overdue" must stay in the danger family.
- Add a short comment where a value is intentionally left as a literal.

## 4. Shared classes (optional, in the global stylesheet)

Move repeated patterns into a few shared classes:

```css
.card { background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); padding: var(--space-5); }
.badge { display: inline-flex; align-items: center; padding: 0.125rem var(--space-2); border-radius: var(--radius-pill); font-size: var(--font-size-xs); font-weight: var(--font-weight-semibold); }
.btn { display: inline-flex; align-items: center; gap: var(--space-2); padding: var(--space-2) var(--space-4); border-radius: var(--radius-md); border: 1px solid transparent; font: inherit; font-weight: var(--font-weight-medium); cursor: pointer; transition: background var(--transition-fast); }
.btn-primary { background: var(--color-primary); color: var(--color-primary-text); }
.btn-primary:hover { background: var(--color-primary-hover); }
```

Use these only where a view already has the same pattern. Do not force a shared class onto a component that differs in behavior.

## 5. Verification
- `npm run build` passes.
- Re-run the Grep counts. Hardcoded hex should drop in the files that were migrated. The total will not reach zero, and that is acceptable.
- Visual comparison of each migrated view before and after at 1440px width. Note any visible change and confirm it is intended.
- Check every status badge and status color still reads with the same meaning.
- Check dark mode only if the app ships it.
- Check text contrast for any token that changed (muted text on surface is the usual failure).
- Confirm no views lost keyboard focus styles or `aria-*` attributes.

## 6. Report
In the final summary, list: views migrated, views left unchanged and why, literals intentionally kept, and the before/after hex count.
