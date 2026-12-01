---
name: frontend
description: Use when building, editing, or reviewing any OpoNex UI — a screen (app/), a component (src/features/**/components/), styling, navigation, or layout in this React Native + Expo app. Enforces the non-negotiable product design rules and the house code conventions before and while writing front-end code.
---

# OpoNex front-end skill

Guides UI work so every screen/component matches the product design rules and the
house style. Sources of truth: `CLAUDE.md` (App root) and `src/core/theme/`.
This skill is the actionable checklist; when in doubt, defer to CLAUDE.md.

## Step 1 — Design-rules gate (run BEFORE writing code)

These 5 rules are non-negotiable. Evaluate the proposed change against each and
state the verdict briefly. If a rule fails, propose the fix (or a smaller scope)
before implementing.

1. **Core function** — does it serve *physical training* or *study* tracking? If
   not, it's accessory: push it to a collapsed/secondary spot, don't foreground it.
2. **Core loop (reward)** — if the user records progress (session, hours, test),
   they MUST get immediate reward: visual feedback (animation, color change, bar
   fill, confetti) **and** `expo-haptics`. Never show progress without celebrating it.
3. **Active challenge** — a screen without an active/pending challenge is
   incomplete (Fit: community challenges; Study: timed focus / beat-your-mark).
4. **Accessory features** — history, evolution charts, streaks are useful but never
   at the cost of added complexity; they live in collapsible/secondary sections.
5. **Minimal surface area** — before adding a screen, ask: can it be a modal? a
   section of an existing screen? is it truly needed for core function/loop? Prefer
   fewer screens.

## Step 2 — Code conventions (while writing)

- **Language**: code in English, comments in Spanish.
- **Colors**: import from `@/core/theme/colors` — never hardcode (only exception:
  literals StyleSheet won't accept as a variable). Module accents: Fit `Colors.orange`
  `#E8651A`, Study `Colors.teal` `#00D4A8`, Connect violet `#A78BFA` (future).
- **Dark theme everywhere**: background `Colors.bgDark` `#020B18`, cards `Colors.surface`.
  `StudyColors` (light) exists but is NOT used — Study is dark too.
- **StyleSheet**: always `const s = StyleSheet.create(...)` — never `styles`
  (historical exception: `app/(onboarding)/index.tsx` uses `styles`).
- **Icons**: `@tabler/icons-react-native` only (except `FitIcon`/`StudyIcon`/`ConnectIcon`
  from `ServiceIcons.tsx`).
- **Brand**: import `OponexLogo`/`OponexMark` from `@/features/onboarding/components/OpoNexLogo`
  — the `assets/brand/` copy is obsolete. Brand orange `#ff6a2b` ≠ UI `Colors.orange` — don't swap.
- **SafeAreaView**: from `react-native-safe-area-context`; `edges={['top']}` in tabs,
  `edges={['top','bottom']}` in modals/stack screens.
- **useRef in strict mode**: `useRef<T | undefined>(undefined)` — never `useRef<T>()`.
- **Fonts**: only `BarlowCondensed-Bold`, `Barlow-Regular`, `Barlow-Medium`, `Barlow-SemiBold`.
- **Reuse first**: Study UI is composed from `src/features/study/components/`
  (`SectionCard`, `SegmentedControl`, `Dropdown`, etc.). Extend/compose these before
  writing new primitives.

## Step 3 — Navigation & structure

- New feature logic goes in the pre-scaffolded `src/features/<x>/{components,hooks,screens,services}`
  — don't invent new folders.
- Tab with its own `_layout.tsx` (Stack): register as `name="fit"` / `name="study"` in
  the tabs layout (expo-router v5 resolves to `index.tsx`), not `name="study/index"`.
- Screens without a tab bar (e.g. planner) live in `app/` root and register in `app/_layout.tsx`.
- Typed routes are on: prefer `router.push({ pathname: '/study/test', params: {...} })`.
  New routes only appear in the generated types after Metro restarts.

## Step 4 — Verify before finishing

Run and report results honestly (don't claim done if either fails):

```bash
npm run type-check
npm run lint
```

For visual confirmation of a UI change, use the built-in `run`/`verify` skills or
`npm run web`. Reminder: `app/index.tsx` has `DEV_START` — leave it as the user set
it; only flip to `'onboarding'` for a release build (see CLAUDE.md).
