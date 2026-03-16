# LockedIn — Design Revision Spec v2
## Hand this to Claude Code. Rebuild from scratch.

---

## The Problem With v1

The app looks like it was designed for adults and sounds like a school counselor. No teenager would open this twice. We need to rebuild with a clear identity: this is a game prep tool for young athletes, not a wellness app. Every screen should feel like it belongs in the same universe as Nike Training Club, Overtime, and Spotify — not Headspace or a health insurance portal.

---

## Visual Identity

### Color
- **Primary background:** Near black (#0A0A0A or #0D0D0D). Dark mode everywhere. No light blue. No pastels.
- **Accent color:** Electric orange (#FF6B2B) — used sparingly for primary CTAs, active states, and emphasis. Never as a background fill.
- **Secondary accent:** Cool white (#F0F0F0) for primary text.
- **Muted text:** Medium gray (#888888) for secondary info.
- **Surface cards:** Dark gray (#1A1A1A or #141414) with subtle border (#2A2A2A). Not white. Not light.
- **Mood colors (subtle, background tints only):**
  - Nervous: amber/orange tint
  - Overthinking: purple tint
  - Confident: green tint
  - Tired: blue tint
  - Frustrated: red tint

### Typography
- **Headlines:** Bold, large, uppercase or semi-uppercase tracking. Minimum 28px for screen titles. Should feel like a scoreboard, not a journal.
- **Body:** Clean sans-serif, 16px, regular weight. High contrast on dark background.
- **Accent text:** Mono or condensed font for labels like "YOUR FOCUS" or "PRE-GAME." Small caps, letter-spacing 2-3px.
- **Hierarchy matters:** Every screen should have ONE thing that's visually loudest. If everything is the same size, nothing matters.

### Icons
- **No emoji. Period.** Replace all emoji with custom SVG icons or consistent icon set (Lucide icons work).
- **Logo:** Replace basketball emoji with a clean SVG mark — a stylized lock or a combination lock + basketball silhouette. Simple, one color, works at any size.
- **Mood icons:** Simple line illustrations or abstract shapes, not emoji faces. Each mood gets a unique icon with its mood color.

### Motion
- **Screen transitions:** Slide up for forward progress, slide down for back. Not fade. Movement should feel like momentum.
- **Tap feedback:** Scale down slightly on press (0.95 transform), spring back on release.
- **Breathing circle:** Keep the expanding/contracting animation but add a subtle glow pulse on the accent color. This is the hero animation of the whole app.
- **Progress indicators:** Animated fill, not static dots. The dots at the top should fill with accent color as you move through steps.
- **Lock screen:** Slide-up reveal animation, like an actual iOS notification appearing.

---

## UX Flow Revisions

### PRE-GAME — Reduce to 3 screens max before breathing starts

**Screen 1: Mood Check**
- Full dark screen
- "HOW YOU FEELING?" in large bold text at top
- 4 mood options as large tappable cards (not small buttons), each with:
  - Custom icon
  - One word label: "Nervous" / "Overthinking" / "Confident" / "Low"
  - Subtle color tint on the card
- Single tap selects and auto-advances (no "next" button needed)

**Screen 2: One Intention (not three)**
- "LOCK IN ON ONE THING" as the header
- 4 options as tappable cards:
  - "Play my hardest"
  - "Stay calm under pressure"
  - "Have fun with it"
  - "Be there for my team"
- Single tap selects and auto-advances
- We cut the other two intention questions. One intention is enough.

**Screen 3: Breathing + Audio**
- Full dark screen, this is the centerpiece
- Breathing circle centered, large, with glow animation
- Duration selector at top: "1 MIN" / "3 MIN" / "10 MIN" as pill buttons
- Timer countdown below circle
- "End session" text link at bottom (subtle, not prominent)
- After timer ends, auto-transition to Ready screen

**Screen 4: Ready**
- Dark background
- Large bold text: "YOU'RE LOCKED IN."
- Below: their intention in accent color
- One button: "LET'S GO" — tapping returns to home
- Minimal. Charged. Confident.

### POST-GAME — Fix the lock screen and reorder the flow

**Screen 5: Lock Screen**
- Must look like an actual phone lock screen
- Dark background with time and date at top
- Frosted glass card slides up from bottom with:
  - Lock icon (SVG, not emoji)
  - "GAME'S NOT OVER YET."
  - Smaller text: "2 minutes. Then you're free."
  - Button: "LET'S GO"
- No X button to dismiss
- Subtle animation: the card slides up, slight bounce at the end

**Screen 6: How'd It Go**
- "HOW'D IT GO?" in large bold
- 5 mood options as tappable cards:
  - "Crushed it" / "Pretty good" / "It was aight" / "Tough one" / "Don't wanna talk about it"
- Single tap, auto-advance

**Screen 7: Quick Reflection**
- ONE question, not three. Conditional on mood:
  - Positive mood: "WHAT HIT DIFFERENT TODAY?"
  - Negative mood: "WHAT WAS THE HARDEST PART?"

**Screen 8: Athlete Story**
- Dark card with athlete photo, quote, moment
- Story matched to mood
- Button: "NEXT"

**Screen 9: Optional Journal**
- "ANYTHING ON YOUR MIND?"
- Dark input field, placeholder: "Say what you need to say..."
- Submit: "SEND IT" / Skip: "I'm good"
- Response in chat-bubble style, teammate voice

**Screen 10: Unlock**
- "YOU DID THE WORK."
- "Now go be a kid."
- Button: "UNLOCK" with lock-opening animation

---

## Copy Guide

### THE VOICE IS:
A teammate who's been through it. Not above you. Not coaching you. Just there. Direct, warm, no fluff.

### DO:
- "How you feeling?" not "How are you feeling today?"
- "Lock in on one thing" not "Set your intention"
- "How'd it go?" not "How did your game go?"
- "It was aight" not "It was okay"
- "Game's not over yet" not "Before you scroll, take 2 minutes to reflect"

### DON'T:
- Never say "reflect" or "reflection" — say "break it down" or "run it back"
- Never say "debrief"
- Never say "you owe yourself that"
- Never say "mindfulness" or "wellness" or "self-care"
- Never use more than 8 words in a button label

---

## Technical Notes
- Dark mode is the ONLY mode
- Every tappable element: `active:scale-[0.95]` press state
- Screen transitions: CSS slide-up/slide-down
- Progress indicator: horizontal dots, fill with accent
- Cards: #1A1A1A surface, #2A2A2A border, rounded-xl
- Font: "Plus Jakarta Sans" or "Outfit" from Google Fonts
- All screens centered in mobile viewport (max-width 390px, centered on desktop)
