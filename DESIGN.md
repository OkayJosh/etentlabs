# EtentLabs — Design Specification (`DESIGN.md`)

Modeled directly on the visual restraint of `sindresorhus.com` — zero AI-SaaS fluff, zero eyebrow pills, zero numbered section kickers, zero KPI boxes.

## Core Rules
- **System UI Typography:** `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` + system monospace for the home subtitle and inline code.
- **Pure White Canvas:** `#ffffff` canvas with `#f5f5f7` whisper-quiet rounded surfaces (`18px–22px` radius) and hairline `rgba(0,0,0,0.07)` borders (`[data-theme="dark"]` ready).
- **Minimal Navigation:** Plain brand wordmark on the left, calm text links (`Apps`, `Guides`, `Now`, `About`) with a soft pill on the active page, vertical hairline divider, `Pilot`, mail icon, and magnifying-glass trigger for the native `<dialog closedby="any">` search palette.
- **Separation of Home & Apps:**
  - `/` (`index.html`) is a serene full-viewport portrait + name + role + two rounded pill CTAs (`Apps` | `Code`).
  - `/apps` (`apps.html`) holds the soft pastel ambient header, inline stats, filter pills, squircle-icon app cards (name + 5–7 word tagline + tiny tags only), and `Better Together` pairings.
- **Borderless Guides & Calm Now/About:** 2-column borderless guide rows, single newest-release card + stacked GitHub list on `/now`, and 3 direct paragraphs + beliefs + quiet 7-day Sentinel pilot note on `/about`.
