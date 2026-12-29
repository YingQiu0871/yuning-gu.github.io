# Design System — yingqiu.me

## 1. Visual Direction & System Architecture

`yingqiu.me` pairs **Apple HIG layout & accessibility discipline** (clear hierarchy, generous readable measure, ≥44×44 px touch targets, WCAG AA contrast, restrained motion) with a **Constructivist space-poster brand identity** reserved for the **homepage Hero** and **404 page**.

- **Homepage Hero & 404**: Diagonal bottom cut, tilted display headline, flat-tone SVG poster illustration (portrait cut-out, red disc, rising diagonal bars, rocket).
- **Inner pages** (`/about`, `/education`, `/experience`, `/research`, `/publications`, `/contact`): Flat editorial layout aligned to the `1120px` content container — no diagonal clips, no rotated titles, no repeated header illustrations, no pill badges or decorative stars.

## 2. Color Palette & Single-Accent Budget

Built on a 60–30–10 dark-surface palette (deep navy sky/paper, warm cream ink, vermilion red accent). No secondary gold/neon accents, no pure black/white, no drop shadows or glassmorphic cards.

| Token | Value | Role |
| --- | --- | --- |
| `--color-sky` | `oklch(14% 0.028 236)` | Poster canvas (Hero, 404, portrait cutout) |
| `--color-paper` | `oklch(19% 0.035 232)` | Primary page background |
| `--color-paper-2` | `oklch(24% 0.04 232)` | Subtle editorial surface (status/seeking blocks, research items) |
| `--color-paper-3` | `oklch(30% 0.045 232)` | Secondary button surface |
| `--color-rule` | `oklch(40% 0.045 232)` | Hairline dividers & borders |
| `--color-ink` | `oklch(93% 0.075 96)` | Primary headings & emphasized text |
| `--color-ink-2` | `oklch(88% 0.055 96)` | Body copy |
| `--color-muted` | `oklch(72% 0.045 228)` | Dates, metadata, footer copy (≥ 5.5:1 on all dark surfaces) |
| `--color-accent` | `oklch(54% 0.205 33)` | Primary CTA buttons, Hero accent word (`.hot`), closing contact band |
| `--color-accent-deep` | `oklch(48% 0.19 33)` | Primary button hover / active state |
| `--color-accent-text` | `oklch(67% 0.2 36)` | Inline emphasis on dark surfaces (current research status, hover links) |
| `--color-accent-ink` | `oklch(95% 0.065 96)` | Text on `--color-accent` (≥ 4.85:1 WCAG AA) |

**Red usage rule**: Red is reserved strictly for primary actions (`.button-primary`), the single Hero accent word (`.hot`), active nav indicators, the closing contact band, and the "Current focus" status label. Dates, categories, and index numbers use `--color-muted`.

## 3. Typography & Six-Step Scale

- **English display**: `Anton` (headings & poster display); **English body**: `Public Sans`.
- **Chinese display**: `Noto Sans SC` (900) with PingFang SC / Microsoft YaHei fallback; **Chinese body**: `--font-body` overridden to `--font-body-zh` under `html:lang(zh)` so all controls and copy share consistent CJK glyphs.
- **Line height**: EN body `1.6`, ZH body `1.75`; EN item titles `1.25` (no all-caps on cards), ZH item titles `1.3`.
- **Measure**: Long-form reading columns capped at `36–38em` (~35–45 Chinese characters / ~65 English characters per line).

| Token | Size | Usage |
| --- | --- | --- |
| `--text-sm` | `0.875rem` (14px) | Metadata, dates, nav links, footer (no UI text below 13px) |
| `--text-md` | `1rem` (16px) | Body paragraphs, lists, buttons |
| `--text-lead` | `clamp(1.125rem, 0.4vw + 1rem, 1.25rem)` | Hero subhead, page leads, homepage intro |
| `--text-h3` | `1.25rem` (20px) | Item/card headings (`h3` and list item `h2`) |
| `--text-h2` | `clamp(1.625rem, 1.2vw + 1.25rem, 2rem)` | All section `h2` headings (single shared token) |
| `--text-h1` | `clamp(2.25rem, 3.2vw + 1rem, 3.25rem)` | Inner page `h1` (36–52px) |
| `--text-hero` / `--text-hero-zh` | `clamp(2.5–2.75rem, 4–4.2vw, 4.25–4.5rem)` | Homepage poster `h1` only |

## 4. Spacing, Container & Breakpoints

- **Spacing tokens**: 4/8px scale (`4, 8, 12, 16, 24, 40, 64, 96px`).
- **Unified container**: `width: min(calc(100% - 2 * var(--gutter)), 1120px)` shared by header, main sections, inner pages, and footer so all left edges align.
- **Three breakpoints only**:
  - `1200px`: Homepage Hero stacks poster illustration above headline/actions (prevents overlap at 1024px).
  - `1000px`: Desktop nav collapses to mobile menu; `--gutter: 24px`; homepage intro stacks above 2-column side cards; About & Contact become single-column.
  - `720px`: `--gutter: 20px`; `--header-height: 64px`; editorial stack lists, research grid, and skills collapse to single column.

## 5. Accessibility & Motion

- **Touch targets**: All interactive controls (`.brand`, `.language-link`, `.menu-toggle`, nav links, `.text-link`, footer links, 404 links, full-row `.contact-detail-link`) enforce `min-height: 44px` (and `min-width: 44px` for icon/compact buttons), with `8px` minimum gap between adjacent header controls.
- **Keyboard & focus**: Unclipped 2px `:focus-visible` rings (`--color-focus` on dark surfaces, `--color-ink` on red surfaces); closed mobile navigation is `inert` and `aria-hidden="true"`.
- **Motion**: Interactive hover/focus transitions use `120ms ease-out`, mobile drawer uses `200ms ease-out`. No infinite decorative loops. The Hero rocket climb runs once (`900ms ease-out`), and all motion respects `prefers-reduced-motion: reduce`.
