# Aryan Srivastava — futuristic portfolio

A responsive, dependency-free portfolio made with HTML5, modern CSS and vanilla JavaScript. It works without a framework, npm install, API, backend or external CDN. The original interactive orbital visual is drawn with Canvas.

## 1. Run locally in VS Code

1. Extract the ZIP and open the extracted `aryan-futuristic-portfolio` folder in VS Code using File → Open Folder.
2. Open `index.html` directly in any modern browser, or install the **Live Server** extension and select **Open with Live Server** by right-clicking `index.html`.
3. Alternatively, in the VS Code terminal, run:

   ```sh
   python -m http.server 8000
   ```

   Then visit http://localhost:8000. Keep the terminal running; press Ctrl+C to stop. On Windows, use `py -m http.server 8000` if `python` is not recognized.

## 2. Personalize before publishing

- **profile.js**: enter your real public email, GitHub profile, LinkedIn profile and individual project demo/source URLs. Empty fields don't produce broken links.
- **index.html**: review your name spelling, location, bio, degree, availability, internship timeline and achievements. The degree dates are 2022–2026 from your known background. Update if needed; no unverified final CGPA is claimed.
- **resume.html**: review the editable, print-friendly résumé and update it with your latest confirmed academic results and achievements. The Print / Save PDF button uses your browser's print dialog.
- To link an existing résumé PDF, add it as `assets/resume.pdf` and set `resumePdf: "assets/resume.pdf"` in profile.js.
- **styles.css**: adjust the design tokens under `:root` to change palette and typography.
- **script.js**: interactions, accessible project filters/dialog, theme, navigation, Canvas visual.
- Project card art is an original illustrative representation, not actual project screenshots. Replace it with your screenshots if desired.
- Do not publish confidential DRDO code, datasets, internal material, personal identifiers, or information you don't have permission to share. Internship description is intentionally high-level. The site has no tracking or backend.
- AI Interview Analyzer is labeled a planned prototype, and speaker-diarization fine-tuning is labeled exploratory/incomplete. Update only if you have actually completed more work.

## 3. Deploy free (recommended: GitHub Pages)

1. Sign in at https://github.com/ and create a new **public** repository named `YOUR-USERNAME.github.io`.
2. Upload the **contents** of this project folder (not the ZIP) to the root of the repository. `index.html` should be at the root. Include the assets folder.
3. Open **Settings → Pages**, and select **Deploy from a branch**. Choose **main** and **/(root)**, then Save.
4. Wait for the deployment to complete. Open `https://YOUR-USERNAME.github.io/`.
5. For updates, edit your files and push/commit the changes. The site rebuilds automatically.

Official instructions: https://docs.github.com/en/pages/quickstart

### Alternative: Netlify Drop

1. Create/sign in to a free Netlify account at https://app.netlify.com/.
2. Go to https://app.netlify.com/drop and drag the extracted portfolio folder onto the page.
3. Netlify provides a `.netlify.app` URL. Make the site publicly visible in project settings if needed.
4. To update a manual deploy, drop the updated folder again.

Free hosting is subject to the host's plan limits and terms. No paid domain is required. Netlify documentation: https://docs.netlify.com/start/quickstarts/netlify-drop-quickstart/

## Files

```
aryan-futuristic-portfolio/
├── index.html       Portfolio sections and layout
├── styles.css       Responsive design, visual effects and themes
├── profile.js       Editable skills, project catalogue, contact links
├── script.js        Interactions and animations
├── resume.html      Printable résumé page
├── assets/
│   └── favicon.svg
└── README.md
```
