## Focus Timer — Design Template Brief

### Visual Identity

- **Mood:** Deep, immersive, minimal — like a quiet room designed for concentration
- **Color Palette (5 colors):**

- `#0D0D12` — Near-black page background (almost void)
- `#1A1A2E` — Card surface (dark navy-indigo, feels elevated)
- `#7C3AED` → `#4F46E5` — Purple-to-indigo gradient (primary accent, used on the card border glow and CTA button)
- `#E2E8F0` — Primary text (soft white, easy on the eyes)
- `#64748B` — Muted text / secondary labels (slate gray)





---

### Typography

- **Heading / Timer display:** `Inter` or `Space Grotesk` — bold weight, tabular numerals so digits don't shift width as time ticks
- **UI labels & buttons:** Same family, lighter weight (400–500)
- **Timer size:** Enormous — roughly `7xl` to `9xl`, dominating the card


---

### Layout

- Full-viewport height, centered both vertically and horizontally
- A single **frosted glass card** (~480px wide, ~320px tall) floating in the middle of the screen
- Subtle **purple gradient glow** radiating behind/around the card (like a bloom light source)
- Card has a `1px` border using the purple gradient, giving it a "glowing edge" effect


---

### Card Anatomy (top → bottom)

1. **Session Label** — small muted text: e.g. `"FOCUS SESSION"` in uppercase spaced tracking
2. **Countdown Display** — massive monospaced timer: `25:00` centered
3. **Progress arc or thin line** — optional thin circular ring or a slim horizontal bar beneath the time in purple
4. **Button Row** — 4 evenly spaced buttons at the bottom:

1. `New` — ghost/outline style (low emphasis)
2. `Reset` — ghost/outline style
3. `Pause` — filled muted (secondary, e.g. slate)
4. `Stop` — filled with purple gradient (primary/danger-adjacent)





---

### Buttons

- All buttons share the same height (`h-10`), rounded (`rounded-lg`)
- `Stop` has the purple gradient fill and glows slightly on hover
- `Pause` is a solid dark slate filled button
- `Reset` and `New` are transparent with a muted border


---

### Atmosphere

- Faint radial gradient on the page background centered behind the card (purple at center fading to near-black)
- The card itself uses a very subtle `backdrop-blur` and a semi-transparent background so the glow bleeds through slightly