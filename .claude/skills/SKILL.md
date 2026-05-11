# Kuwar Nanda Portfolio — Design System

This file defines the design language for this portfolio. Follow it precisely for every visual change. These rules exist to prevent the site from looking like a generic AI-generated template.

---

## Spacing — 8px Grid

Every margin, padding, and gap must be a multiple of 8px. No exceptions.

| Token | Value | Tailwind |
|---|---|---|
| `space-1` | 8px | `p-2`, `m-2`, `gap-2` |
| `space-2` | 16px | `p-4`, `m-4`, `gap-4` |
| `space-3` | 24px | `p-6`, `m-6`, `gap-6` |
| `space-4` | 32px | `p-8`, `m-8`, `gap-8` |
| `space-6` | 48px | `p-12`, `m-12` |
| `space-8` | 64px | `p-16`, `m-16` |
| `space-12` | 96px | `py-24` (sections) |

Section vertical padding is always `py-24` (96px). Never use arbitrary pixel values for spacing — reach for the nearest grid multiple.

---

## Color Tokens

### Base palette

| Token | Hex | Usage |
|---|---|---|
| `--bg` | `#0d0d0d` | Page background, default surface |
| `--bg-raised` | `#161616` | Cards, modals, elevated surfaces |
| `--bg-subtle` | `#1a1a1a` | Alternating section backgrounds |
| `--border` | `rgba(79,195,247,0.1)` | Default border on cards |
| `--border-active` | `#4fc3f7` | Hover/focus border |
| `--accent` | `#4fc3f7` | Primary accent — use sparingly |
| `--accent-light` | `#81d4fa` | Accent on hover states only |
| `--text-primary` | `#ffffff` | Headings, labels |
| `--text-secondary` | `#b0b0b0` | Body text, descriptions |
| `--text-muted` | `#666666` | Placeholders, footnotes |

### Rules for accent (`#4fc3f7`)

- Use it on interactive elements (links, tags, icons, buttons) and structural highlights (timeline line, section title underline, card left border).
- Never fill large background areas with it. A full-bleed accent background reads as amateur.
- When in doubt, use `rgba(79,195,247,0.05–0.1)` tints instead of the solid color.
- One accent element per visual group is enough — don't pile accent-colored icons, borders, and text in the same card.

### What NOT to do with color

- No gradients on backgrounds (a background gradient is the fastest way to look like a template).
- No colored shadows unless they are `rgba(79,195,247,0.2–0.3)` on hover — never colored shadows at rest.
- No white or light backgrounds anywhere — this is a dark-only palette.
- Do not add new colors. If a new color feels necessary, use an opacity variant of an existing token.

---

## Typography

### Fonts

- **Space Grotesk** — headings, labels, nav logo, stat numbers, job titles. Use `font-space-grotesk`.
- **Inter** — all body text, descriptions, tags, buttons, form fields. Use `font-inter` (default on `body`).

Never use Inter for headings. Never use Space Grotesk for body copy.

### Type scale

| Role | Size | Weight | Font | Tailwind |
|---|---|---|---|---|
| Hero name | clamp(2.5rem, 8vw, 5rem) | 700 | Space Grotesk | `text-[clamp(2.5rem,8vw,5rem)] font-bold` |
| Section title | 2.5rem / 40px | 700 | Space Grotesk | `text-[2.5rem] font-bold` |
| Card title | 1.3rem / 20.8px | 700 | Space Grotesk | `text-[1.3rem] font-bold` |
| Category label | 1.2rem / 19.2px | 600 | Space Grotesk | `text-[1.2rem] font-semibold` |
| Timeline role | 1.1rem / 17.6px | 700 | Space Grotesk | `text-[1.1rem] font-bold` |
| Body / description | 0.95rem / 15.2px | 400 | Inter | `text-[0.95rem]` |
| Small / metadata | 0.85–0.9rem | 400–500 | Inter | `text-[0.85rem]` |
| Tags / badges | 0.75rem / 12px | 500 | Inter | `text-[0.75rem] font-medium` |

### Letter spacing and line height

- Headings: `tracking-tight` (`letter-spacing: -0.025em`). Tight tracking signals confidence.
- Body: `leading-[1.7–1.8]`. Generous line height for readability in long descriptions.
- Tags/badges: default tracking is fine.
- Never use `tracking-wide` or `tracking-widest` — spaced-out uppercase is a generic AI tell.

---

## Component Patterns

### Cards

Cards have one job: contain information without visual noise. Follow this pattern exactly:

```
bg-card-bg                          ← #161616 surface
border border-[rgba(79,195,247,0.1)] ← subtle default border
rounded-lg                          ← 8px radius (not xl, not none)
p-8                                 ← 32px padding, consistent on all cards
```

**Hover state** (via Framer Motion `whileHover`):
```js
whileHover={{
  y: -10,
  borderColor: '#4fc3f7',
  boxShadow: '0 20px 40px rgba(79,195,247,0.2)',
}}
```

Rules:
- The lift is `y: -10` for project cards, `y: -5` for smaller cards (cert, stat). Don't mix.
- Box shadow appears ONLY on hover, never at rest. A permanent glow looks cheap.
- Border transitions from the subtle rgba to solid `#4fc3f7` — this is the primary hover signal.
- Never add a background color change as an additional hover signal on top of the border + shadow. Pick one or two signals, not all three.
- Card radius is always `rounded-lg` (8px). Not `rounded-xl`, not `rounded-2xl`.

### Buttons

Two variants only. Do not invent new button styles.

**Primary** — solid accent fill:
```
px-8 py-3 bg-accent-blue text-dark-bg font-semibold rounded-[5px]
```
Hover: `y: -2` lift + `boxShadow: '0 10px 30px rgba(79,195,247,0.3)'`

**Secondary** — ghost with accent border:
```
px-8 py-3 bg-transparent border-2 border-accent-blue text-accent-blue font-semibold rounded-[5px]
```
Hover: `y: -2` lift + `backgroundColor: 'rgba(79,195,247,0.1)'`

Rules:
- Border radius is `5px` on buttons, not `rounded-full`, not `rounded-lg`. The slight rounding reads as engineering precision, not bubbly.
- Font weight is always `font-semibold` (600). Not bold, not medium.
- Padding is always `px-8 py-3` for standard buttons, `px-8 py-4` for contact-size buttons.
- Icon + label buttons use `inline-flex items-center gap-2`.
- No gradient fills. No `bg-gradient-to-r` on any button, ever.

### Tags / Badges

Two variants:

**Skill tag** (filled):
```
px-5 py-2 bg-accent-blue text-dark-bg rounded-[20px] text-[0.9rem] font-medium
```

**Project tag** (outlined):
```
px-3 py-1 bg-[rgba(79,195,247,0.1)] border border-[rgba(79,195,247,0.3)] rounded-sm text-accent-blue text-[0.75rem] font-medium
```

Never use `rounded-full` on rectangular tags — pill shapes without enough horizontal padding look crowded.

### Section titles

Always use the `.section-title` CSS class (defined in `globals.css`). It applies the blue 60px underline via `::after`. Do not replicate this with Tailwind `after:` utilities inline — the class exists for this exact purpose.

```tsx
<h2 className="section-title">Section Name</h2>
```

### Timeline

The vertical line is `bg-accent-blue` at exactly `w-[2px]`, positioned `left-[30px]`. The dot is `w-9 h-9` with `border-[3px] border-accent-blue`. The content block has `border-l-[3px] border-accent-blue`. These three elements create the visual system — changing any one of them breaks the alignment.

---

## Animation Principles

### Entrance animations (Framer Motion)

All scroll-triggered entrances use this pattern:
```js
initial={{ opacity: 0, y: 30 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
transition={{ duration: 0.6 }}
```

- `once: true` — elements animate in once, never on scroll back up.
- `y: 30` — 30px vertical offset. Not 50, not 10. Subtle movement signals refinement.
- Stagger children with `delay: i * 0.1` where `i` is the index. Cap stagger at 4 items — beyond that the last item waits too long.
- Duration: `0.6s` for most elements, `0.8s` for larger blocks (paragraphs, forms).

### Hover animations

- Lift values: `-10` for large cards, `-5` for small cards, `-2` for buttons and links.
- Hover `transition` duration: `0.2s`. Faster than entrance — snappy hover feels premium.
- Scale (`1.02`) only on stat cards — not on project cards, not on buttons. One type of motion per component.

### What to avoid

- Do not use `animate-bounce`, `animate-spin`, or `animate-ping` anywhere. Looping animations on a portfolio are distracting.
- Do not add entrance animations to text inside cards — only the card itself animates in.
- Do not use `AnimatePresence` or layout animations unless explicitly requested. Keep it simple.
- The grid background animation (`animate-grid-move`) and cursor blink are the only looping animations on the page.

---

## Anti-patterns — What Makes It Look Like an AI Template

Avoid these specifically:

1. **Gradient text** (`bg-clip-text text-transparent bg-gradient-to-r`) — overused in every generated portfolio.
2. **Glassmorphism cards** (`backdrop-blur` on content cards) — the nav uses it because it's functional; cards should not.
3. **Emoji in headings or section titles** — looks playful, not professional.
4. **"Let's work together" CTAs with a rocket emoji** — cliché.
5. **Progress bars for skills** — they imply a quantified proficiency that can't be substantiated and look dated.
6. **Animated counters** (numbers counting up on scroll) — a common template feature, not a design choice.
7. **Floating blurred orbs/blobs** as background decoration — the grid is the background motif; don't add to it.
8. **All-caps section labels with wide letter spacing** — a heavy-handed way to signal "design thinking."
9. **Icon grids** where every skill has its own logo icon — the pill tag system is cleaner and less noisy.
10. **Generic stock-photo or unsplash hero images** — this is an engineering portfolio; keep it text-driven.

---

## Responsive Breakpoints

| Breakpoint | Value | Use case |
|---|---|---|
| `sm` | 640px | Single-column stacks for small phones |
| `md` | 768px | Hamburger → desktop nav switch |
| `lg` | 1024px | (rarely needed — auto-fit grids handle this) |

The projects and certifications grids use CSS `auto-fit` with `minmax` — they collapse responsively without breakpoint overrides. Only override with a breakpoint when `auto-fit` produces a bad layout (e.g., a single card stretching to full width when there are 2 items).

On mobile (`< 768px`): section padding drops to `py-16`, horizontal padding to `px-4`. The timeline left margin compresses from `100px` to `70px`.

---

## Voice — Copy Tone

When writing or editing text content on this portfolio:

- Specific over vague: "35% increase in load capacity" not "significantly improved performance."
- Active and direct: "Designed a three-stage filtration system" not "A system was designed."
- No filler adjectives: not "innovative," "cutting-edge," "passionate," or "dynamic."
- Numbers when available — they anchor credibility.
- Sentence fragments are fine for bullet metrics. Full sentences for descriptions.
