# GameDay Ready — Visual & UX Fix List
## Paste this into Claude Code. Fix all of these across the entire app.

---

## DESIGN DIRECTION — Headspace-inspired, built for young athletes

Use Headspace's design principles as the structural foundation, but adapt the energy for youth athletes. Here's what that means in practice:

**From Headspace — adopt these patterns:**
- Generous whitespace everywhere. Every screen should feel like it's breathing. When in doubt, add more space.
- One primary action per screen. Don't overwhelm. Each screen has one job.
- Progress indicator (dots or a slim step bar at the top) on every flow screen so the user always knows where they are and how many steps remain. Headspace does this on every guided session.
- Card-based UI with soft rounded corners (rounded-2xl), subtle shadows (shadow-sm or shadow-md), and slight background elevation so cards float above the background.
- Large, friendly tap targets with plenty of internal padding. Nothing should feel small or fiddly.
- Smooth, simple transitions between screens — fade or gentle slide. Nothing abrupt.
- Illustrations/icons that feel warm and human, not stock or generic. Use rounded icon containers with soft background fills (like Headspace's colored circles behind icons).
- Minimal text per screen. If there's a paragraph, it's too much. Short, direct, scannable.

**Adapt for youth athletes — NOT a meditation app:**
- Typography should be bolder and more confident than Headspace. Headspace uses light/thin fonts. Use semi-bold to bold weights — these are athletes, not monks.
- The orange accent should pop on CTAs and key moments. Headspace is muted pastels — you can be brighter and more energetic with accent hits.
- Copy stays coach-like and direct ("You're ready. Go get it." not "Take a moment to center yourself").
- The breathing screen can borrow Headspace's centered, minimal, immersive feel — but the rest of the app should feel more active and alive than Headspace's sleepy calm.
- Think: Headspace's structure and spacing + Nike Training Club's confidence and energy.

---

## GLOBAL FIXES (apply to every screen)

### Padding & Spacing
- Add consistent horizontal padding to ALL screens: `px-6` minimum (24px) on mobile. No content should ever touch the screen edge.
- Add vertical spacing between all UI elements. Nothing should feel stacked on top of each other. Use `space-y-6` or greater between major sections.
- All content should be centered horizontally on the screen unless there's a specific reason to left-align.

### Navigation
- Add a back arrow/button to the top-left of every screen except the Home Screen. The user should always be able to go back.
- The back button should be subtle (gray/muted, no background) but always visible.
- Add a progress indicator (dots or a slim step bar) at the top of every screen within a flow. Pre-Game has ~4 steps, Post-Game has ~5 steps. The user should always know where they are. Style it like Headspace — small, clean, not distracting.

### Breathing Exercise — Skip/Exit
- Add a "Skip" or "End early" text button below the breathing timer. The user should NEVER be locked into a timer with no escape. This is a mental health app — trapping someone in a screen is the opposite of calming.

### Typography & Hierarchy
- Section labels (like "PRE-GAME CHECK-IN") should be small, uppercase, letter-spaced, and muted (gray, not white).
- Primary headings ("How are you feeling right now?") should be large, bold, white.
- There should be clear visual distance between the label and the heading.

### Tap Targets
- All tappable elements (mood options, intention answers, buttons) should be full-width cards with at minimum 56px height, rounded corners (rounded-xl), and visible borders or background differentiation.
- Tap feedback: add a subtle scale or background color shift on press (active:scale-[0.98] or similar).

---

## SCREEN-BY-SCREEN FIXES

### 1. Home Screen
- Add more vertical space between the Pre-Game and Post-Game buttons (at least 16px gap).
- Post-Game button needs more visual presence — give it a visible border or a dark-but-distinct background so it doesn't disappear. It should look like a real button, not a ghost.
- Add vertical space between "What's up, Jeff" and the first button.
- "Change name" should be smaller and further below the buttons with clear separation.
- Center the entire content block vertically on the screen (it should sit in the middle, not drift).

### 2. Pre-Game: Mood Check
- Fix the left-alignment issue. All content must be centered with proper horizontal padding.
- Mood options should be styled as tappable cards, not plain list items:
  - Full-width within the padded container
  - Rounded corners (rounded-xl)
  - Subtle border or slightly lighter background (#1A1A1A or similar against the main background)
  - Emoji should be larger (text-2xl or bigger) with more space between the emoji and the label text
  - When selected, the card should visually change (accent border, background shift, or subtle glow)
- Add spacing between each mood card (space-y-3 minimum).

### 3. Pre-Game: Intention Setting
- Same card styling as mood check — all tap options should be full-width rounded cards, not plain text.
- Each question should have clear visual separation from the next (a divider line or significant vertical space).
- The question text should be bold/prominent. The answer options below each question should be slightly smaller.
- Selected answers should show a checkmark or filled state so the user knows what they picked.

### 4. Pre-Game: Breathing Exercise
- CENTER everything on screen — the breathing circle, the timer, the progress bar, the audio player. Everything is currently left-aligned.
- The breathing circle should be centered both horizontally and vertically in the upper portion of the screen.
- Replace "No audio loaded" with something graceful: either hide the audio player entirely when no file is present, or show a muted music note icon with "Add music in settings" or similar. It should not look like a broken state.
- Add a "Skip" or "End session" text link below the timer. Not prominent, but available.
- The progress bar should be full-width (within padding) and styled to match the accent color.
- Add more vertical space between the breathing circle and the timer/progress section.

### 5. Pre-Game: Ready Screen
- Add significantly more vertical spacing between every element:
  - Icon at top → generous gap → headline
  - Headline → generous gap → "YOUR FOCUS" label
  - Label → small gap → focus text box
  - Focus text box → generous gap → button
- The focus text box should have internal padding (py-4 px-6) so the text isn't pressed against the border.
- The "Let's Go" button should be full-width (matching the focus box width), not a small pill.
- Center everything vertically on the screen.

### 6. Post-Game: Lock Screen
- This should feel distinct from the rest of the app — like an actual lock screen overlay.
- Full screen, slightly different background (maybe a subtle gradient or overlay).
- The message should be large, centered, and feel intentional.
- No visible navigation — the only path forward is through the debrief.

### 7. Post-Game: Reflection & Questions
- Same card styling fixes as the pre-game mood check and intention screens.
- Full-width tappable cards, proper padding, proper spacing.

### 8. Post-Game: Athlete Story
- The story card should feel like a card — rounded corners, subtle border or elevated background, internal padding.
- Athlete name should be bold. The quote should be in a slightly different style (italic or lighter weight) to feel like a real quote.
- The placeholder image area should be a clean circle or rounded square, not a broken image icon.

### 9. Post-Game: Journal + Response
- The text input should be a large, comfortable textarea — not a single-line input. Minimum 4 rows.
- The pre-written response should appear in a visually distinct container (different background, rounded, with padding) so it feels like a message from someone, not just more UI text.
- Add a subtle delay or fade-in when the response appears so it feels like someone is responding, not just rendering.

### 10. Post-Game: Unlock Screen
- Same spacing principles as the Ready Screen. Give every element room to breathe.
- The dismissal should feel rewarding — maybe a subtle animation or the "lock" visually opening.

---

## COLOR NOTE (lower priority, address last)
- The current all-black (#0A0A0A) background is too stark for a mental health app. When ready to address color, shift to a light sky blue base — think open sky, calm, airy. Something like #D6EEFF or #E3F2FD as the main background, with white or near-white cards floating on top (like Headspace's card-on-background pattern). Text should shift to dark gray/near-black for contrast.
- The orange accent can stay for primary CTA buttons but use it sparingly. Secondary elements and borders should use soft grays or muted blues.
- The breathing exercise screen is the ONE screen that can go darker/more immersive — a deeper blue (#1A3A5C or similar) to create contrast and signal "focus mode." Every other screen stays light and airy.
- The overall vibe should feel like stepping outside on a clear day — light, breathable, optimistic. Not clinical white, not dark and heavy.
- For now, focus on spacing, alignment, and card styling first. Color can be a final pass.
