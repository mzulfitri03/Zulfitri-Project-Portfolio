# Muhamad Zulfitri Sufian — Engineering Portfolio

Live address: https://mzulfitri03.github.io/Zulfitri-Project-Portfolio/
(Custom domain muhamadzulfitriportfolio.com to be connected later.)

Static website (HTML/CSS/JS, no build step). Deploy by uploading this folder to
GitHub Pages, Netlify, Vercel or any web host.

- Edit content in `js/data.js` (projects, skills, experience, certificates).
- Images live in `assets/img/` (`name.webp` full size, `name-thumb.webp` thumbnail).
- CV: `assets/Muhamad_Zulfitri_Sufian_CV.pdf`.

## Contact form
Uses FormSubmit (https://formsubmit.co) to deliver messages to m.zulfitri03@gmail.com.
The first message sent from the live site triggers a one-time activation email
from FormSubmit — click the link in it to start receiving messages.
If sending fails, the form offers a pre-filled email link instead.

## Adding the remaining projects
PatrolBot, AI Game and AI Website are listed with `documented: false`.
Add `summary`, `thumb`, `gallery` and the detail fields (see the first project
for the full structure), then set `documented: true`.

## Where to edit
| To change | Edit this file |
|---|---|
| Name, introduction, About text, contact details, page title | `index.html` |
| Projects, skills, experience, achievements, certificates | `js/data.js` |
| Colours, fonts, spacing (light and dark theme) | `css/style.css` (colour tokens at the top) |
| Photos and project images | `assets/img/` (keep the same file names, or update them in `js/data.js`) |
| CV | replace `assets/Muhamad_Zulfitri_Sufian_CV.pdf` (keep the same name) |

Open `index.html` in a browser to preview changes before uploading.
