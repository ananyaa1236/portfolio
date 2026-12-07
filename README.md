# Ananya Singhal — Personal Developer Portfolio

A clean, responsive, light-themed personal developer portfolio built with **React**, **Vite**, **JavaScript**, **CSS**, **Lucide React**, and **Framer Motion**.

> *"Turning ideas into meaningful digital experiences."*

---

## Features

- **Light-First Minimal Design** with soft lavender and violet accents, plus an optional persistent dark mode toggle.
- **Custom `AS` Initials Identity** across the navigation bar, hero showcase, footer, and `public/favicon.png`.
- **Centralized Editable Data** in `src/data/` so projects, skills, hackathon achievements, profile info, and the 2026–2030 career roadmap can be updated without touching UI components.
- **Clear Status Separation** across completed/live projects (`Safar AI`, `Civic Resolved`), hackathon builds (`NeedNest`), prototypes (`Cupidly`), and product concepts (`Proofkeep`, `ReFind AI`).
- **Interactive Career Roadmap (2026–2030)** clearly labeled as future aspirations and planned milestones.
- **Editable Resume Template & PDF Support** with automatic detection when `public/resume.pdf` is added, plus a print-formatted resume view.
- **Accessible & Responsive** with keyboard navigation, `prefers-reduced-motion` support, skip-to-content link, client-side contact form validation, and zero horizontal overflow across mobile, tablet, and desktop breakpoints.

---

## Project Structure

```text
ananya-singhal-portfolio/
├── public/
│   └── favicon.png
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Footer.jsx
│   │   ├── Hackathons.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Projects.jsx
│   │   ├── Resume.jsx
│   │   ├── Roadmap.jsx
│   │   └── Skills.jsx
│   ├── data/
│   │   ├── achievements.js
│   │   ├── profile.js
│   │   ├── projects.js
│   │   ├── roadmap.js
│   │   └── skills.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## Local Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```
   Open the local URL printed by Vite (by default `http://localhost:5173`).

3. **Build for production**
   ```bash
   npm run build
   ```

4. **Preview the production build locally**
   ```bash
   npm run preview
   ```

---

## How to Customize Content

- **Personal Info & Education:** Edit `src/data/profile.js`.
- **Skills:** Add or update categories and skill items in `src/data/skills.js`.
- **Projects:** Edit `src/data/projects.js` to update descriptions, technologies, statuses, GitHub URLs, or live demo links. Leave `githubUrl` or `liveUrl` as `null` when unavailable.
- **Hackathons:** Edit `src/data/achievements.js` to populate optional event names, dates, organizers, team details, or certificate links when ready.
- **Career Roadmap:** Edit stages in `src/data/roadmap.js`.

### Adding Your Resume PDF

1. Export your resume as a PDF named `resume.pdf`.
2. Place it inside the `public/` folder (`public/resume.pdf`).
3. Both **Download Resume** and **View Resume** buttons will automatically detect `/resume.pdf` and serve the file directly. Until then, visitors can view and print/save the verified resume template from the **My Resume** section.

---

## Deploying to GitHub & Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Ananya Singhal developer portfolio"
git branch -M main
git remote add origin https://github.com/ananyaa1236/ananya-singhal-portfolio.git
git push -u origin main
```

### 2. Deploy on GitHub Pages (`https://ananyaa1236.github.io/portfolio/`)

This project is pre-configured with `base: '/portfolio/'` in `vite.config.js` and a `deploy` script using `gh-pages`.

1. Push your `main` branch to `https://github.com/ananyaa1236/portfolio`.
2. Build and publish the `dist/` folder to the `gh-pages` branch:
   ```bash
   npm run deploy
   ```
3. In your repository **Settings → Pages**, set **Source** to **Deploy from a branch**, select **`gh-pages`** and **`/ (root)`**, and click **Save**.

### 3. Deploy on Vercel (Alternative)

1. Sign in to [Vercel](https://vercel.com) with your GitHub account.
2. Click **Add New → Project** and select your repository.
3. If deploying at Vercel's root domain (`/`), remove `base: '/portfolio/'` from `vite.config.js`.
4. Confirm the build settings (`Vite`, Build Command `npm run build`, Output Directory `dist`) and click **Deploy**.
