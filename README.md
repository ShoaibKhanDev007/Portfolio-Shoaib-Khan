# Muhammad Shoaib Khan — Game Developer Portfolio

**Live site:** https://shoaibkhandev007.github.io/Portfolio-Shoaib-Khan/

A fast, single-page portfolio for a Senior Unity Game Developer. Plain HTML, CSS and JavaScript: no build step and no installs. It works by opening `index.html` and hosts free on GitHub Pages.

## Run it on your computer

Double-click `index.html`. That's it.

(Optional, for a local server: in this folder run `python -m http.server 8000` and open http://localhost:8000)

## Edit your content

All content lives in **`js/data.js`**. Change text there and refresh the page.

| What | Where in `js/data.js` |
| --- | --- |
| Name, email, LinkedIn, WhatsApp, phone, GitHub | `PROFILE` |
| The 3D keyboard keys | `KEYBOARD` |
| Stats (100M+, 5+ years…) | `STATS` |
| Skills | `SKILLS` |
| Services | `SERVICES` |
| Job history | `EXPERIENCE` |
| Game cards | `PROJECTS` |
| Studio game lists | `STUDIOS` |
| Recommendations | `TESTIMONIALS` |

### Add your photo
Save a square photo as `assets/img/profile.jpg`. Your initials show until it exists.

### Add game screenshots
1. Put an image (16:9 works best, e.g. 1280×720) in `assets/img/projects/`, e.g. `just-jump.jpg`.
2. In `js/data.js`, set that project's `image: "assets/img/projects/just-jump.jpg"`.
Cards without an image show a coloured gradient with an icon.

### Add a game
Copy one block inside `PROJECTS`, change the text, and pick:
- `tags`: any of `recent`, `scratch`, `sim`, `multiplayer`, `action` (these drive the filter buttons)
- `icon`: `car`, `truck`, `bike`, `plane`, `rickshaw`, `siren`, `flag`, `target`, `jump`, `tower`, `gamepad`
- `hue`: a number 0–360 for the card colour

### Update your resume
Replace `assets/Muhammad_Shoaib_Khan_Resume.pdf` with a new PDF of the same name.

## Put it live on GitHub Pages (free)

1. Create a GitHub account if you don't have one.
2. Create a new **public** repository. Name it **`<your-username>.github.io`** for the address `https://<your-username>.github.io`, or any name (e.g. `portfolio`) for `https://<your-username>.github.io/portfolio`.
3. Upload everything in this folder (drag and drop on the repo page, or use git):
   ```
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
4. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / root → Save**.
5. After a minute the site is live. Put the link in your LinkedIn Contact info, Featured section and resume.

To update later: edit files, then `git add . && git commit -m "Update" && git push`.

## Files

```
index.html          page structure
css/style.css       design
js/data.js          YOUR CONTENT (edit this)
js/icons.js         icons
js/main.js          renders the page from data.js
assets/             photo, screenshots, resume PDF
```
