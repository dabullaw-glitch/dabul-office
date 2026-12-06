Built bundles of the portal's server functions (fol-api, fol-portal), made with esbuild from fn/<name>/index.ts.
The deployed edge function is a one-line loader that imports the bundle from this folder at a fixed commit, so the
deployed code can never change without a new deploy. Rebuild: see fn/fol-portal/index.ts header.
