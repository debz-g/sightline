---
name: ui-mobile
description: Mobile rules for Android apps (Jetpack Compose, with the Bedrock design system by default). Load it from ui-design once the project is known to be a Compose app; it is not a starting point on its own. Covers Bedrock tokens and components, Compose hygiene, motion and gestures in Compose, verification on a device, and Play Store assets.
whenToUse: Inside a ui-design run on an Android/Compose project (build.gradle with Compose or dev.redfox:bedrock), or when reviewing a Compose screen's build quality.
---

# UI mobile

Run the `ui-design` process first (idea, real products, mockup, approval). This skill is only how to build it well in
Compose. Never apply web rules (Tailwind, CSS, Hallmark) to an app.

## Design system: Bedrock
Bedrock (github.com/Redfox-OSS/bedrock) is the default system for app work; a project that already has its own
system keeps it. `bedrock.md` summarises Bedrock; its `docs/GUIDE.md` is the source of truth, and its KDoc and catalog app show real usage. Bedrock supplies **materials** (tokens, glass,
auras, springs, components); the idea and the look come from the `ui-design` direction. When the direction needs
something Bedrock lacks, build it from Bedrock tokens and note it as a candidate for Bedrock itself (tell the user
rather than forking Bedrock inside an app).

Apps on another design system keep it; follow their own `CLAUDE.md`.

## Compose rules
`compose-rules.md` (from ui-ux-pro-max, MIT): stateless composables with state and callbacks passed in, a sealed
`UiState`, `remember` and `rememberSaveable` used correctly, stable keys in lazy lists, no work in composition,
previews for every state. Bedrock's hard rules (`bedrock.md`) win on conflict: tokens only, no glows, nothing
overshoots, `Modifier.pressable` instead of ripples, glass only for things floating over content.

## Motion and gestures
- Decide first: does it need to move at all (not on high-frequency actions), and what's its purpose.
- Bedrock motion: `BrMotion`, `BrDurations`, `BrTransitions`; critically damped springs, no bounce.
- Tools: `animate*AsState` and `updateTransition` for state, `AnimatedVisibility` and `AnimatedContent` for
  enter/exit and swaps, `Animatable` and `AnchoredDraggableState` for gestures that settle,
  `SharedTransitionLayout` for shared elements. Read animated values in `graphicsLayer {}` or `drawBehind {}`, not in
  composition.
- Interruptible, never from scale 0, exits shorter than entrances, a reduced-motion path (respect animator scale).
- Haptics: Bedrock components take a `haptic: HapticFeedbackType?` (Primary, Ink and Critical buttons default to `Confirm`). Use them on commit moments, not on every tap.

## Layout
Edge to edge with correct insets (status, navigation, IME); 48dp targets (Bedrock allows 44dp, 32dp inside tappable
rows); 200% font scale; small phones (360dp) and large ones; adaptive layouts for tablets and foldables where the
project supports them (the `adaptive` and `edge-to-edge` skills cover the details).

## Verify on a device
Build and install (`./gradlew :app:installDebug`), screenshot with `adb exec-out screencap -p`, and look at every
touched screen in each state. Judge motion in a release build on a mid-range phone; check frames with
`adb shell dumpsys gfxinfo` or Perfetto when anything animates continuously.

## Store and launch assets
- Raw screenshots at device resolution with a clean status bar (demo mode: fixed clock, full battery, no
  notifications) and realistic account data.
- The first two screenshots sell: one benefit line over the device, readable at thumbnail size, in the app's own type
  and colour. Check Google Play's current size and count requirements before exporting rather than trusting memory.
- Video: every store release gets one. Load the **`product-video`** skill for the film and the social cut.
- Device mockups: shots.so (the user drives the export in the browser; prepare the raw screenshots and the
  composition).
