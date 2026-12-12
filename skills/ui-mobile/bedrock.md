# Bedrock (default system)

**Source of truth:** `docs/GUIDE.md` in github.com/Redfox-OSS/bedrock (every value and rule). Read it, and the
KDoc in `bedrock/src/main/java/dev/redfox/bedrock/`, before relying on this summary (it may lag the library).
Catalog app: `catalog/`.

## Identity

- Dark, frosted, calm. Warm-graphite surfaces, frosted glass with a **lit rim** (1dp hairline bright at
  the top, fading down), colour that lives **inside** surfaces as auras (light on a wall), never glows.
- Accents are **mid-bright** ("lively, never neon") — soft/pastel-leaning tones (`soft`) on deep auras.
- Motion arrives and rests: every spring is critically damped, nothing overshoots or bounces.
- Sentence case everywhere, tabular figures, concentric corners, plain human copy.
- Bedrock is the only design system for new app work. It is being improved; when the GUIDE and this summary
  disagree, the GUIDE wins.
- **Always dark.** There is no light theme; `BedrockTheme` installs `darkColorScheme` underneath.

## Consuming it

- Artifact `dev.redfox:bedrock`, package `dev.redfox.bedrock`, current version **0.2.0**
  (`bedrock/build.gradle.kts`). Licence GPL-3.0.
- Repo in `settings.gradle.kts`: `maven("https://redfox-oss.github.io/bedrock/maven") { content { includeGroup("dev.redfox") } }`
- `libs.versions.toml`: `bedrock = "0.2.0"`, `bedrock = { group = "dev.redfox", name = "bedrock", version.ref = "bedrock" }`;
  `implementation(libs.bedrock)`. Compose BOM, Material 3 and Haze come as `api`.
- Toolchain pinned: AGP 9.2.1, Kotlin 2.2.10, Compose BOM 2026.02.01, Haze 1.7.2,
  compileSdk 36.1, **minSdk 31** (glass blur needs Android 12). Don't upgrade: Haze 2.x needs Compose
  1.12 + Kotlin 2.4.
- Pattern for apps: keep a thin app theme adapter mapping a persisted domain enum → `BedrockAccent` /
  `BedrockNeutrals`; screens read `BedrockTheme.*` directly.

## Theme entry and tokens

```kotlin
BedrockTheme(accent = BedrockAccent.Ember, neutrals = BedrockNeutrals.Basalt /*default*/, typography = BedrockTypography.Default) { … }
BedrockTheme(colors = bedrockColors(accent, neutrals), typography = bedrockTypography(fontFamily = …)) { … }
// host must provide glass: val haze = rememberHazeState(); CompositionLocalProvider(LocalHazeState provides haze) { … }
```

- **Colours** `BedrockTheme.colors: BedrockColors` — `background surface surfaceRaised surfaceHigh`,
  `textPrimary textSecondary textTertiary textDisabled` (#F3F2EF @ 100/64/42/26%, never pure white),
  `accentMain accentSoft onAccent accentContainer(16%) accentContainerStrong(24%)`, `ink onInk`
  (light high-contrast pill), `line lineStrong divider`, `glass(58%) glassStrong(78%)`,
  `rimLight rimShade`, `scrim`, `positive caution critical`; also `accent: BedrockAccent`, `neutrals`.
- **Accents** `BedrockAccent.{Ember (default), Tide, Moss, Red, Iris, Sand}`, list `BedrockAccent.Presets`.
  Fields `main soft deep onMain partner` (`deep` = aura floor, `partner` = neighbouring hue).
  `Rose` is a deprecated alias for `Red` (0.2.0). Custom: `BedrockAccent(name, main, soft, deep, onMain, partner)`.
- **Neutrals** `BedrockNeutrals.{Basalt (warm, default), Slate (cool), Pitch (OLED)}`, `.Presets`.
- **Type** `BedrockTheme.typography: BedrockTypography` (Inter, `BedrockFontFamily`, cv05/cv08/cv11):
  `numeral` 56 Light tnum · `display` 40 Light · `title` 28 Medium · `headline` 19 Medium ·
  `bodyLarge` 17 · `body` 15 · `label` 15 Medium · `labelSmall` 13 Medium · `caption` 13 ·
  `figure` 15 tnum · `figureLarge` 32 Light tnum. No uppercase/tracked labels.
- **Shapes** `BrShapes.XSmall 8 · Small 12 · Medium 16 (tiles, fields) · Large 22 (cards) · XLarge 30
  (hero cards, sheets, dialogs) · Pill`; radii `SmallRadius MediumRadius LargeRadius XLargeRadius`;
  `BrShapes.concentric(outerRadius, padding)` for anything inset in a rounded parent.
- **Spacing** `BrSpacing.XXS 2 · XS 4 · S 8 · M 12 · L 16 · Gutter 20 (every page edge) · XL 24 · XXL 32 · Section 40`.
- **Elevation / effects** (package `effects`): `Modifier.glassSource()`, `Modifier.glass(shape, tint = colors.glass,
  blurRadius = 28.dp, rim = true)`, `Modifier.rim(shape, width = 1.dp)`, `GlassBackdrop(backdrop = {…}) {…}`,
  `Modifier.aura(aura, drift = false)` with `Aura.of(accent)`, `Aura.blend(a, b)`, `rememberAura(accent)`
  (`Aura(base, lights: List<AuraLight>, shade = 0.28f)`), `Modifier.floatShadow(shape, radius = 28.dp,
  offsetY = 10.dp, alpha = 0.42f)` — the **only** shadow, neutral black. `Modifier.pressable(enabled, role,
  pressedScale = 0.97f, haptic, onLongClick) { }`, `Modifier.breathe()`, `Placeholder(shape = BrShapes.XSmall)`.
  No elevation scale beyond `surface → surfaceRaised → surfaceHigh`.

## Components (`dev.redfox.bedrock.components` / `.navigation`)

| Component | Use for · key params |
|---|---|
| `BrButton(text, onClick, variant, size, icon: Painter?, enabled, loading, haptic)` | pill CTA. `ButtonVariant.Primary/Ink/Tonal/Glass/Plain/Critical`; `ButtonSize.Large 54/Medium 46/Small 36`; `loading` → spinner without resizing |
| `BrIconButton(icon, contentDescription, onClick, variant, size = 44.dp, enabled, tint, haptic)` | round icon action. `IconButtonVariant.Glass(default)/Tonal/Plain/Ink/Primary` |
| `BrFab(icon, contentDescription, onClick)` | 56dp accent rounded square on `floatShadow` |
| `BrChip(label, selected, onClick, count, icon)` | filter/choice chip; selected = `ink` |
| `BrDayChip(label, selected, onClick, contentDescription)` | 40dp round day toggle (repeat pickers) |
| `BrSwitch / BrCheckbox(checked, onCheckedChange, enabled)`, `BrRadio(selected, onClick, enabled)` | toggles; 50×30 switch, 32dp checkbox/radio |
| `SegmentedControl(options: List<String>, selectedIndex, onSelect)` | 2–4 way switch; rimmed pill glides |
| `BrCard(shape = Large, color, contentPadding, onClick, onLongClick)` | default solid card with hairline |
| `GlassCard(shape, tint, contentPadding, onClick)` | frosted card (only over content/imagery) |
| `AuraCard(aura, shape = XLarge, drift, contentPadding = XL, onClick)` | the one hero colour card per region |
| `IconTile(icon, tint, container, size = 34.dp, iconSize = 18.dp)`, `BrDivider(inset)`, `SectionHeader(title, actionLabel, onAction)` | building blocks |
| `ListGroup(shape = Large, color) { ListRow(title, subtitle, leading, value, trailing, chevron, divider, onClick) }` | grouped settings/list rows |
| `BrTextField(value, onValueChange, placeholder, label, supportingText, isError, singleLine, leadingIcon, keyboardOptions, keyboardActions)` | form field; edge warms to accent on focus |
| `BrSearchField(query, onQueryChange, placeholder = "Search", onSearch)` | frosted search pill |
| `BrSlider(value, onValueChange, valueRange, steps, style = SliderStyle.Thin/Thick, icon, onValueChangeFinished)` | value picker; Thick = filling pill with icon |
| `BrProgressBar(progress, color, trackColor, height = 6.dp)`, `BrProgressRing(progress, size = 64.dp, strokeWidth, …) { center }`, `BrSpinner(size = 28.dp)` | determinate / indeterminate progress |
| `BrToastState().show(message, actionLabel): Boolean` (suspend) + `BrToastHost(state, bottomPadding = 24.dp)` | one-at-a-time frosted toast |
| `BrBadge(count, max = 99)`, `BrTag(text, tone = TagTone.Neutral/Accent/Positive/Caution/Critical, icon)`, `BrAvatar(name, size = 40.dp, image)`, `initials(name)` | status/meta; avatar tint is stable per name |
| `StatTile(label, value, unit, caption, icon, accent, onClick)` | metric card, value rolls |
| `EmptyState(icon, title, message, actionLabel, onAction)` | empty screens, plainly worded |
| `BrSheet(visible, onDismiss, title) { }` + `SheetAction(label, onClick, icon, destructive)` | bottom sheet in its own window (covers nav bar), drag/flick to dismiss; **solid** since 0.1.1 |
| `BrDialog(visible, onDismiss, title, message, confirmLabel, onConfirm, dismissLabel = "Cancel", destructive)` / `BrDialogFrame(visible, onDismiss) { }` | confirm / custom dialog; keep composed and drive `visible` so exits play |
| `BrMenu(expanded, onDismissRequest, offset) { BrMenuItem(text, onClick, icon, selected, destructive, enabled) }` | anchored overflow menu |
| `BrPage(title, subtitle, onBack, state, bottomPadding = XXL, actions) { LazyListScope }` | standard screen: large title in list, glass top bar fades in; already `glassSource()` |
| `BrTopBar(title, collapse: State<Float>, onBack, actions)` + `BrLargeTitle(title, collapse, subtitle)` + `rememberTopBarCollapse(LazyListState \| ScrollState, span = 56.dp)` + `topBarClearance()`, `TopBarHeight` | hand-built page with its own scrolling |
| `BrNavBar(items: List<BrNavItem>, selectedIndex, onSelect, accessory: BrNavItem?, onAccessory, compact: State<Boolean>)` | icon-only frosted tab capsule, hold-and-scrub pill; `BrNavItem(@DrawableRes icon: Int, label /*a11y only*/, badge = 0)`; pad content with `brNavClearance()` |
| `rememberCompactNavState(resetKey, threshold = 24.dp)` → `.compact`, `.connection` | put `Modifier.nestedScroll(state.connection)` on the screen container |

Note: most icon params are `Painter`, but `BrNavItem.icon` is a `@DrawableRes Int`.

## Motion (`dev.redfox.bedrock.motion`)

- Springs, all `dampingRatio = 1f`: `BrMotion.quick()` 700 (press, toggles, colour), `BrMotion.settle()` 320
  (pills, indicators, layout), `BrMotion.glide()` 170 (sheets, pages, large surfaces). Take optional `visibilityThreshold`.
- Easing: `BrMotion.Calm` = cubic(0.22, 1, 0.36, 1) for timed motion; `BrMotion.Soft` = cubic(0.45, 0, 0.25, 1) for loops.
- `BrDurations.Fade 150 · Swap 230 · Enter 360 · Linger 520 · Ambient 16000` (ms). Stagger
  `BrMotion.StaggerMillis = 38`, capped at `MaxStaggerIndex = 8`.
- `RevealScope(enabled)` + `Modifier.revealOnEnter(index, offsetY = 14.dp)`: rise + fade, **no scale**, only in a
  screen's first 700ms; `enabled = false` on pop. `RevealColumn { }` staggers children automatically.
- `BrTransitions.push() / pop() / predictivePop() / tab(forward) / sharedBounds` (new screen glides 1/14 width, old
  drifts 1/40), plus `expandIn / collapseOut / revealStart / concealStart / swap`.
- `SwapText(text, style, color)` (label lifts away, new rises), `RollingNumber(text, style, color)` (odometer).
- Press scales via `pressable`: rows 0.99, cards 0.98, buttons 0.97, chips/icon buttons 0.94; dims 12%.
- Haptics: switch/checkbox `ToggleOn/ToggleOff`; chip/segment/radio/tab/slider step `SegmentTick`; scrub
  `GestureThresholdActivate`/`SegmentFrequentTick`; Primary/Ink/Critical `Confirm`; long press `LongPress`.

## Hard rules

- Tokens only: `BedrockTheme.colors/typography`, `BrShapes`, `BrSpacing`, `BrMotion`, `BrDurations`. No hex
  colours, no `MaterialTheme.*` in screens.
- **No glows.** Colour goes inside surfaces (aura, accent containers). Only shadow = `floatShadow`.
- **Nothing overshoots.** Never add a bouncy spring (damping < 1); timed motion uses `BrMotion.Calm`.
- One loud thing per region: one Primary/Ink button, one aura card, **at most one drifting aura per screen**.
- No `Modifier.clickable` / ripples on visible controls — `Modifier.pressable { }`.
- Glass is earned (only things floating over content). Scrolling content is `glassSource()`; a glass surface is
  a **sibling**, never inside it; inside scrolling content use `GlassBackdrop`. No `LocalHazeState` → glass falls
  back to its tint.
- Sentence case; numbers in `figure/figureLarge/numeral`; nested corners `BrShapes.concentric`.
- Tap targets ≥ 44dp (≥ 32dp inside tappable rows); content descriptions on icon-only controls; semantics on custom controls.
- Per-frame animation read in layout/draw (`graphicsLayer {}`, `Modifier.layout`, `drawBehind`); pass fast values as `State<T>`/lambdas.
- Icons: hand-drawn line set, 24dp grid, 1.75 stroke, round caps/joins, tinted at use. Library ships only
  `br_ic_back/check/chevron_right/close/search`; apps bring the rest (catalog drawables follow the rules).
- Copy like a person ("Nothing planned for Saturday", not "No data").

## Gaps (derive from tokens when needed)

No light theme · no tabs/tab row (only `SegmentedControl` and `BrNavBar`) · no swipe-to-act rows · no media
grid / zoom / full-screen viewer · no keypad · no date/time picker (only `BrDayChip`) · no snackbar distinct
from `BrToastHost` · no tooltip, stepper, accordion component (use `BrTransitions.expandIn/collapseOut`), carousel/pager
indicator, or bottom app bar with labels · no icon set beyond 5 glyphs · no elevation/z tokens beyond the three
surfaces · no copy pill / clipboard helper · no accent picker component (build from `BrDayChip`-style circles).
When one is needed, build it from Bedrock tokens and calm springs, and consider adding it to Bedrock itself.

## Ambiguities / doc drift

- GUIDE §3 still lists `glassStrong` "for sheets and dialogs", but since 0.1.1 `BrSheet`/`BrDialog` are solid (own window can't blur).
- GUIDE's `BrIconButton` row omits `size`, `enabled`, `tint`, `haptic` params that exist in code.
- The user calls Bedrock "pastel/vibrant"; the docs say "mid-bright, never neon" on dark surfaces — pastel
  reads through `accentSoft` and auras, not light backgrounds.
