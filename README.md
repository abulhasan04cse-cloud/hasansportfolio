# Abul Hasan — Developer Portfolio

A responsive personal portfolio built with React, Vite, Tailwind CSS v4, Framer Motion and Lucide React. The visual direction follows the supplied Sawad Framer reference: restrained typography, generous spacing, muted paper background, editorial section headings, project previews and a compact contact form.

## Requirements
- Node.js 20.19+ (or a current Node.js LTS release)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```
The production site is generated in `dist/`.

## Personalise before publishing
1. Open `src/data.js`.
2. Replace `your.email@example.com` with your real email.
3. Verify your LinkedIn and GitHub URLs.
4. Update project links to the exact repositories and demos you want employers to see.
5. Edit the project descriptions so they accurately reflect what is implemented today.
6. Add a real profile photo only if you want one; the current hero uses an initials-based graphic, so no portrait asset is required.

## Contact form
The form uses a `mailto:` action. On submit it opens the visitor's default email application with the message prefilled. It does not silently send email and does not require a backend. For a production form that submits directly from the website, connect EmailJS or a backend endpoint and add the required credentials securely.

## Deploy
- **Vercel:** import the repository; framework preset Vite; build command `npm run build`; output directory `dist`.
- **Netlify:** build command `npm run build`; publish directory `dist`.
- **GitHub Pages:** configure Vite's `base` if deploying under a repository subpath, then use a GitHub Actions workflow to publish `dist`.

## Project structure
```text
src/
  components/
    ContactForm.jsx
    Navbar.jsx
    ProjectCard.jsx
    SectionHeading.jsx
  App.jsx
  data.js
  index.css
  main.jsx
index.html
vite.config.js
```

## Notes
- The timeline is intentionally framed around education, projects and learning rather than inventing employer history.
- The stats describe education and technology focus, not fabricated years of experience, client counts or project totals.
- The project thumbnails are CSS illustrations; replace the links and visuals with real screenshots when available.
