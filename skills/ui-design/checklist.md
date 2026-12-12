# Craft checklist (every build, both platforms)

Correctness, not taste: passing this does not make a screen good, failing it makes a good screen broken. Platform
specifics are in `ui-web` and `ui-mobile`.

## States
- Every screen ships loading (a skeleton shaped like the content, appearing after ~200ms), empty (says what's
  missing and offers the next action), error (says what failed, what still works, and has Retry), and success.
- Every control has pressed, focus-visible, disabled (with a reason when it isn't obvious) and, on web, hover.
- Long and short content both work: long titles, zero items, one item, hundreds; 200% text size.

## Hierarchy
- One focal point per screen (the one number or object). One primary action per region.
- One spacing scale (4/8 based); equal things get equal sizes; nested corner radii add up.
- Lists live inside one pane or a sheet, not as stacked opaque slabs on the canvas.

## Type
- A display face with character for the one big moment, a workhorse for everything else. Tight tracking at display
  sizes, never on small text. Tabular figures for numbers that change.
- Sentence case. Curly quotes and real dashes (`’ “ ” –`), an ellipsis on actions that open more ("Rename…").

## Colour and contrast
- Measure with numbers: text 4.5:1, large text and UI parts 3:1. Over images, measure against the brightest area the
  text can land on, and give text a halo or a calm patch to sit on.
- Colour carries meaning (track, state), chrome stays neutral. No hue gradients on chrome, gradient text, coloured
  glows or shadows unless taste.md says that project wants them.

## Motion
- Animate only what has a purpose (feedback, continuity, state, explanation). Nothing on high-frequency or keyboard
  actions. UI motion under ~300ms; interruptible; transform and opacity only.
- Reduced motion has its own path (fade or nothing, loops stopped).

## Touch and access
- Targets at least 44px/48dp. Labels on icon-only controls. Keyboard reaches everything on web, focus is visible,
  modals trap and return focus. Screen readers get plain buttons for custom gestures (a hold also works as a tap).

## Copy
- Plain and specific, like a person. No exclamation marks, no praise words, no greeting headlines, no invented
  claims. Pace, not shame ("2h to go this week", not "you're behind").

## Performance is design
- Big images have a small preview until decoded. No layout shift on load. Nothing animates layout properties.
