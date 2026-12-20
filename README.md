# Ish Singh — Selected Works

V105 static portfolio. No build step or dependencies.

## Local preview

Run `python3 -m http.server 8000` in this directory and open http://localhost:8000/.

## Deployment

GitHub Pages / Vercel: serve this repository root. All site asset references are relative. The production branch remains main until the V105 preview is approved.

- index.html: HTML with original ordered CSS and JavaScript references
- css/: ordered styles
- js/: ordered classic scripts
- assets/: original and V105 media, including lazy-loaded compressed interactive product snapshots
- assets-manifest.json: asset sizes and SHA-256 hashes

Do not reorder CSS or scripts: later layers intentionally override earlier layers. Live product previews load on demand over HTTP(S). The telecom deck retains its original embedded media for nested preview compatibility. Demo financial and hospital records are simulated.

The original V74 version remains in Git history on main. Review preview deployment before merging. Previously documented research and outcome metrics should be confirmed before public release.
