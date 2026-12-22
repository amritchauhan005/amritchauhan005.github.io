# Amrit Lal: two sides, one person
`/` choose a side · `/work/` professional · `/offbeat/` creative · `/edit/` editor. Content lives in `assets/data.js`.

## Publish on GitHub Pages
1. Unzip. Create a public repository (`USERNAME.github.io` gives the shortest address).
2. Add file > Upload files: drag in everything inside the folder (keep the folders), then Commit.
3. Settings > Pages > Deploy from a branch > `main` / root. Wait a few minutes.
If `.nojekyll` is hidden on your computer and gets skipped, the site still works.

## Contact form (FormSubmit, external free service)
Send a test from the live site, click the activation link emailed to amritchauhan005@gmail.com (check spam), then test again.

## Editing
Create a token: GitHub > Settings > Developer settings > Fine-grained tokens, only this repository, **Contents: Read and write**. Keep it private.
Open `/edit/` on your live site, make changes, Save draft, Preview, then fill in the publishing fields and Publish.
Photos are resized. Videos and PDF résumé: under 20 MB each. Instagram or YouTube links open in a new tab.
Everything published is public, and removed files stay in the repository until you delete them from `assets/media`.

## Previewing on your computer
Double-click `index.html`, then open `work/index.html` or `offbeat/index.html` if your browser does not follow folder links. For the full experience run `python -m http.server` in the folder and visit `http://localhost:8000`. The form and publishing need the live site.

## What needs what
No backend: both sides, animations, editor, drafts, backups.
External: form (FormSubmit), publishing and hosting (GitHub).

## Updating from the old site
The data format changed: re-enter earlier edits. Old backups cannot be imported.
