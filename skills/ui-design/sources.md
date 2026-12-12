# Shared sources (web and mobile)

Four sources, each for one job. Whole-product references are in `real-products.md`.

| Source | Use it for | Rules |
|---|---|---|
| **recent.design** | Whole-screen screenshots of recent apps and sites, when `real-products.md` has nothing for the genre | Note the mechanism you take; never copy a layout |
| **Lucide** (lucide.dev) | Icons on web (lucide-react), and as a base for Compose line icons | One set, one size, one stroke per app. Bedrock apps: 24dp grid, 1.75 stroke, round caps |
| **SVGL** (svgl.app) | Brand logos (GitHub, Kotlin, Play…) | Logos only, as the brand ships them; trademark caution, no recolouring a mark into a new logo |
| **Fontshare** (fontshare.com) | Display and text faces with character | ITF Free Font Licence: app and web embedding allowed, but no subsetting, no format conversion, no redistribution. Never commit a Fontshare font to a public repo without asking. OFL fonts (e.g. Instrument Serif, Inter via @fontsource) have no such limits |
