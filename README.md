# Sightline

**A design process for AI coding agents that looks before it builds.**

Ask an agent to "make it look good" and you get the same thing every time: opaque cards stacked down the page,
lists inside them, a gradient somewhere, an eyebrow label over every heading. It's correct and generic. Rules
alone don't fix it, because the problem isn't missing rules, it's a missing *idea*.

Sightline makes the agent work the way a designer does:

1. **Ground it.** The feeling in your words, real imagery (your photos, wallpapers, the product's own data), and
   what you approved or rejected before.
2. **Look at real products.** Open 3–5 whole products in the same genre in the browser, and write down the one thing
   taken from each. Component galleries come later, for details only.
3. **Decide the idea before the layout.** The canvas, the one number or object each screen is about, where lists go,
   one signature moment.
4. **Show mockups, get a yes.** Two or three genuinely different HTML mockups. No app code before you approve.
5. **Build** a small shared kit, then one example screen, then the rest.
6. **Verify like a user** at phone and desktop sizes, measuring overflow and contrast instead of eyeballing.
7. **Review for slop and for an idea.** The `ui-reviewer` agent fails a screen with no idea, not only one with defects.

It came out of a real redesign: following a rule-heavy design skill produced screens the owner called "AI slop";
looking at real products and building from one idea produced the version that shipped. The story is in
[`skills/ui-design/case-studies/night-city.md`](skills/ui-design/case-studies/night-city.md).

## What's inside

| Part | What it does |
|---|---|
| **`ui-design`** | The entry point and the common process above, plus a craft checklist, real products by genre, four shared sources (recent.design, Lucide, SVGL, Fontshare) and unslop's catalogue of AI tells |
| **`ui-web`** | Web only (React, Vite, Next, Tailwind): Hallmark's 16 anti-slop rules and its 50 themes as materials, Vercel's interface guidelines, web motion and accessibility, 21st.dev for single components, Hairline line figures |
| **`ui-mobile`** | Android only (Jetpack Compose): the [Bedrock](https://github.com/Redfox-OSS/bedrock) design system by default, Compose rules, motion and gestures, checking on a device, Play Store assets |
| **`product-video`** | Product films in code with [Remotion](https://www.remotion.dev): one idea, a camera, headlines and an original soundtrack locked to the picture, as a film for YouTube and a short cut for social. Comes with a starter kit and a checker. Remotion has its own licence; companies may need a paid one |
| **`ui-reviewer`** agent | Reviews in this order: is there an idea, which AI tells are present, then craft. Verdict: Ship, Polish or Rework |

`ui-design` picks the platform first and loads only `ui-web` or `ui-mobile`, so web rules never leak into an
Android screen and the reverse.

## Install

### As a Claude Code plugin (easiest)

```bash
claude plugin marketplace add debz-g/sightline
```

```bash
claude plugin install sightline@sightline
```

Start a new session. The skills appear as `sightline:ui-design`, `sightline:ui-web`, `sightline:ui-mobile` and
`sightline:product-video`, and the
agent as `ui-reviewer`.

### With the skills CLI (Claude Code, Codex, Cursor and others)

```bash
npx skills add debz-g/sightline
```

### By cloning (if you want to edit the skills)

```bash
git clone https://github.com/debz-g/sightline.git ~/sightline
```

```bash
bash ~/sightline/install.sh
```

This links the four skills into `~/.claude/skills` and copies the agent into `~/.claude/agents`. Re-run it after
`git pull`.

## Use it

Just ask for design work; `ui-design` triggers on "design", "redesign", "polish", "make it look better", a new
screen or a landing page. To be explicit:

```text
Use ui-design to redesign the settings screen.
```

Then, when the build is done:

```text
Run the ui-reviewer agent on the settings screen.
```

Expect the agent to ask what it should feel like, ask for or find imagery, open real products in the browser, and
show you mockups **before** writing app code. That's the point.

### Make it yours: `taste.md`

Copy the template and keep it current:

```bash
cp skills/ui-design/taste.example.md skills/ui-design/taste.md
```

Every time you approve a design, add what it was and why it worked; every time you reject one, add it under "Tried
and rejected". The agent reads it before designing, never re-proposes a rejected idea, and lets it overrule any
third-party rule (for example, if you chose glass on purpose, the slop audit won't flag it). `taste.md` and your own
case studies are git-ignored, so they stay private.

## Works best with

- **A browser the agent can drive** (Claude Code's desktop app has one built in, or a browser MCP). Without it,
  step 2 falls back to screenshots you paste in.
- **For accessibility checks on the web:** the [AccessLint](https://github.com/AccessLint) `accessibility-inspect`
  skill (not bundled).
- **For Android:** Bedrock, or your own design system; `ui-mobile` treats whichever the project uses as the source of
  tokens and components.

## Credits and licence

Sightline is licensed under GPL-3.0 (see [LICENSE](LICENSE)). It includes text and theme files from unslop (CC BY 4.0, Damir Sokolovsky), Hallmark (MIT),
Hairline (MIT, Lucas Marques), Vercel's web interface guidelines (MIT) and ui-ux-pro-max's Compose rules (MIT), each
with its licence next to it. Details in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). None of their scripts are
included.
