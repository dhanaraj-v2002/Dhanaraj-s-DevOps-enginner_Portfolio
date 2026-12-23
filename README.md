# Dhanaraj V — DevOps Portfolio

A responsive portfolio built with plain HTML, CSS, and JavaScript. It includes resume-based experience and project case studies, a downloadable resume, and a GitHub-to-Vercel delivery overview.

## Run locally

Install Node.js if it is not already installed. In the project folder, run:

```bash
npm start
```

Open `http://localhost:4173` in a browser. No package installation or build step is needed.

You can also open `index.html` directly, though running the local server is the better way to preview module scripts and deployment paths.

## Update the portfolio

Edit `src/data.js` to update your profile, contact details, impact figures, projects, skills, certifications, or education. The layout and interactions are in `src/main.js` and `src/styles.css`.

Replace `assets/Dhanaraj-V-DevOps-Resume.pdf` when you have a newer resume. Keep the same filename or update both resume links in `index.html`.

## Publish with GitHub and Vercel

Use GitHub for the source repository and Vercel for hosting and automatic deployments:

1. Create a GitHub repository and push this folder's contents to it.
2. In Vercel, import that GitHub repository and deploy it as a static site. The project root is the repository root; no build command or output folder is required.
3. Vercel can create preview deployments for pull requests and update the production deployment when changes reach the production branch.
4. Edit the files locally, then commit and push. Vercel will publish the connected branch automatically.
5. Share the resulting public URL on LinkedIn. Add a short description that mentions the source repo and the GitHub-to-Vercel preview/production flow.

`vercel.json` keeps the deployment's clean URL and response header settings with the source. This is a static portfolio, so Vercel serves the files directly without a separate build pipeline.

## Project structure

```text
assets/          Resume and favicon
src/data.js      Editable portfolio content
src/main.js      Content rendering and small interactions
src/styles.css   Responsive visual design
scripts/serve.mjs  Local preview server
vercel.json      Hosting and response header configuration
```
