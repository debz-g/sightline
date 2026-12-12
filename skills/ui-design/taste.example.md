# Taste: what you approved and rejected

Copy this file to `taste.md` (it stays local and out of git) and keep it current. It outranks every outside source:
the agent reads it before designing and never re-proposes anything under "Tried and rejected".

Format for an approved pattern:

```
## <name> (<YYYY-MM-DD>)
- Project / screen: …
- What: … (tokens, specs, code pointer)
- Why it worked: … (in the user's words if possible)
```

## Example: the scene is the page (study app, home screen)
- What: the user's own wallpaper fills the screen; one huge light numeral (minutes left today) with a serif italic
  greeting; one glass "next up" card with hold-to-start; the queue opens in a bottom sheet.
- Why it worked: atmosphere from images, one focal number, lists only inside glass. Replaced a rejected list layout.

## Tried and rejected (don't propose again)
- Example: **list-and-pane redesign** — three directions that were all opaque panes holding lists with different
  decoration. Rejected as "AI slop". Don't present variations of one layout as different directions.
