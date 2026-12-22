# Your portfolio guide

## Files
`index.html` page and sharing text, `style.css` design, `data.js` your content, `app.js` draws the page, `editor.js` the editor, `favicon.svg` tab icon. `preview.html` is only for trying it out; do not upload it.

## Save and preview
1. Download all files into one folder called `portfolio`.
2. On a laptop, double-click `index.html`. To edit, add `#edit` to the end of the address.
3. On a phone, preview after publishing (phones often cannot open multi-file sites).

## Publish free with GitHub Pages
1. Create an account at github.com and turn on two-factor authentication.
2. New repository named `YOURUSERNAME.github.io`, set to Public.
3. "Add file" > "Upload files": upload the files (not the folder, not preview.html), then Commit.
4. Settings > Pages > Deploy from a branch > `main`, `/ (root)` > Save.
5. After a few minutes, open `https://YOURUSERNAME.github.io`.

## Create your publishing key (once)
GitHub > Settings > Developer settings > Personal access tokens > Fine-grained tokens > Generate. Choose "Only select repositories" (your site repository), and under Repository permissions set **Contents: Read and write**. Set an expiry and keep the token in a password manager. Never put it in any file. When it expires, make a new one.

## Update from phone or laptop
1. Open `https://YOURUSERNAME.github.io/#edit` and bookmark it.
2. Tap "Load live version".
3. Make changes:
   - Photo: Profile > photo.
   - Experience, skills, services, projects, education: open the section, use Add new, Move up/down or Delete.
   - Resume: Contact > resume (PDF under 1.5 MB).
   - Colours: Theme. Hide sections: Show.
4. Preview, then Save on this device (optional draft).
5. Open "Publish to live website", enter your username, repository name, `main` and the token, then Publish.

Visitors see no editing buttons. Someone who guesses `#edit` can only change their own screen, because publishing needs your token. Use it only on your own devices.

**Privacy:** everything you publish, including photo, resume and number, is public and stays in GitHub history. Remove your home address and other private details from your resume first.

## Backups and restoring
"Export backup" downloads your content (including unsaved edits); "Import backup" loads it. "Restore" brings back one of your recent saves on this device. Older published versions are in GitHub: open `data.js` > History. After restoring, Publish.

## Contact form (optional)
Sign up at formspree.io (it has a free tier; check its limits), create a form, copy its `https://formspree.io/f/...` address into Contact > formEndpoint, Publish, and send yourself a test. The form stays hidden until then.

## WhatsApp
Contact > whatsapp: number with country code (91...). Leave empty to hide the button.

## Custom domain later
Buy a domain (usually a yearly fee). In Settings > Pages > Custom domain, enter it, then add the DNS records GitHub's help page lists at your domain seller. Turn on "Enforce HTTPS". Then open `#edit` on the new address.

## Search and sharing text
The title and descriptions are at the top of `index.html`; these are not in the editor.
