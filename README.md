# מערכת ניהול המשרד

האתר של מערכת המשרד. הנתונים עצמם לא נמצאים כאן, רק הקוד של המסכים.

מאז 7.12.2026 הקוד של השרת (פונקציות, בסיס הנתונים, מסמכים וטיוטות) שמור במאגר פרטי של המשרד, ולא כאן.

## Code moved to a private repository (7.12.2026)

The server code no longer lives in this public repo. These folders were removed here and are kept, with the same
paths, in the office's private repository `dabullaw-glitch/dabul-office-code`:
`fn/` (edge function sources), `fn-dist/` (built function bundles), `sql/`, `docs/`, `drafts/`, `content/`, `app-patches/`.
Edit them there, not here. Deployed edge functions are not affected: each one was bundled when it was deployed.

What stays public, and why (GitHub Pages of a private repo needs a paid plan, and the workflows' OIDC
identity is checked against this repo):
- `app/`, root html pages, `fit/`, `academy/`, `media/`, `podcast/`: served live by GitHub Pages (the office app
  loads `app/*` from here; `academy/` is also used by the course-lesson renderer).
- `.github/workflows/`, `tools/`: the Actions workflows and the tools they run; edge functions accept only
  this repo's workflows.
- `sites/` and their build output (`folivus/`, `bli-hovot/`, `teamofone/`, `kids/`, `go/`): built and published from
  here. They stay until each site moves to Cloudflare Pages (free, can build from a private repo).
