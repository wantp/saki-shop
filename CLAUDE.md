# ร้านของซากิ (Saki's Shop): phone-app copy

The game lives in two places. Every change to the game goes to **both**, with no need to ask first:

1. **The Claude artifact "ร้านของซากิ"**, slug `85d34779-cc75-43eb-838b-d545c8f70f79`.
   Edit it with the claude-artifacts tools (`edit_version`). Its save syncs to the account cloud.
2. **This repo** (`index.html` here = the installed phone app, served by GitHub Pages from `main`).
   Apply the same change to `index.html`, bump `VERSION` in `sw.js`, commit and push to `main`.

Notes
- The repo's `index.html` = the artifact's page plus phone-app extras (manifest link, service-worker
  registration, icons). Keep those extras; copy game changes as targeted edits, not as a whole-file overwrite.
- The phone app saves only in the phone's browser storage (💾), not in the cloud. Never change the
  save key (`saki-shop-v1`) or the state format in a way `migrate()` cannot read, or the player loses progress.
- After editing, run a syntax check on the main `<script>` (e.g. extract it and `node --check`).
- Talk to the owner in Thai.
