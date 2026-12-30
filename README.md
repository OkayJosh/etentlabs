# EtentLabs (`etentlabs.com`)

Minimal, local-first personal studio hub by Joshua Olatunji (`@OkayJoshDev`), modeled on the restraint and catalog structure of `sindresorhus.com`.

## Structure
- `index.html` — Centered portrait, name, role line, and two pill links (`Apps` | `Code`)
- `apps.html` — Filterable catalog of all 5 apps (`GravPulse`, `Hotpath`, `Sentinel`, `Voice Paraphraser`, `Sprout Studio`) + `Better Together` pairings
- `guides.html` — Borderless 2-column how-to guides ("built-in way + app way")
- `now.html` — Active focus, newest release card, and recent releases log
- `about.html` — Solo founder story, beliefs, and 7-Day Sentinel Pilot inquiry
- `support.html` — Direct customer support (`company@etentlabs.com`), bug reporting, and billing policy
- `privacy.html` & `privacy-contract.json` — Store-compliant Privacy Policy (v1.0.0) + machine-readable privacy invariants for coding agents
- `llms.txt` — Machine-readable index for ChatGPT, Claude, and coding agents
- `assets/` — Portrait (`avatar.jpg`) and official app & project icons (`icon-gravpulse.png`, `icon-hotpath.png`, `icon-sentinel.png`, `icon-voice.png`, `icon-sprout.png`, `icon-yieldstack.png`, `icon-okayjosh.png`)
- `previews/` — 2× retina `.jpg` renders of all 6 views (excluded from edge deploys via `.assetsignore`)

## Local Preview
```bash
python3 -m http.server 4180 --directory /home/okayjosh/etentlabs
```

## Deploy to Cloudflare (`etentlabs.com`)
```bash
cd /home/okayjosh/etentlabs
npx wrangler deploy
```
