# Aashmin Rawal — Personal Portfolio (React)

A responsive, single-page portfolio built with React + Vite, filled in with
real content from Aashmin's resume. No UI libraries — all layout and styling
is hand-written CSS (Grid/Flexbox).

**Design concept:** the site is framed as a developer's own tools — the hero
is a typed terminal boot sequence, the nav sidebar reads like a file tree,
and the projects section is laid out as a git commit log, with two of the
projects (Budget Tracker, Multilingual Chatbot) rendered as **live, working
demos** you can actually use inline. Dark mode is the default, with a light
theme available via the toggle in the nav.

## ⚠️ Before you push this anywhere

Your uploaded `app.py` had a real OpenAI API key hardcoded in it. That key is
now exposed in plain text — **revoke/regenerate it in your OpenAI dashboard
immediately** and never commit API keys directly into code (use an `.env`
file that's git-ignored instead). This portfolio does not use or include
that key anywhere.

## Still to fill in

A few things couldn't be pulled from your resume/files — search
`portfolioData.js` for `TODO`:

- **GitHub repo names** — each of the 4 projects points to
  `github.com/aashmin20/<guessed-repo-name>`. The username is real, but the
  repo names are guesses — update each one to match what you actually named
  the repo when you push it.

Your **GitHub profile** and **LinkedIn URL** are both filled in and correct.

Your **LinkedIn URL** and **resume PDF** were both recovered automatically —
LinkedIn from the hyperlink embedded in your resume PDF, and the resume file
itself is already sitting in `public/resume.pdf` so the "Download Resume"
button works as-is.

## Tech

- React 18 (functional components + hooks only)
- Vite
- Plain CSS with a small design-token file (`src/styles/variables.css`)
- No React Router — single scrolling page, anchor-based nav with
  `IntersectionObserver` for scroll-spy highlighting

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

```bash
npm run build
npm run preview   # preview the production build locally
```

## Interactive project demos

- **Personal Budget Tracker** — a browser recreation of the original Python
  CLI tool: add an expense, filter by category, see the running total. State
  lives in React only (no backend), so it resets on refresh — that's
  expected for a demo.
- **Multilingual University Chatbot** — a browser recreation of the chatbot,
  matching your questions against the real FAQ dataset
  (`src/data/faq.json`) across English, Hindi, Garhwali, Punjabi, and
  Telugu. Runs entirely client-side — no API calls, no key required.

Both are toggled open with a "Try Live Demo" button on their project cards
in `src/components/Projects/Projects.jsx`.

The other two projects (Smart Medicine Recommendation System, Fake News
Detection System) are listed with the descriptions from your resume — no
demo widget, since their source code wasn't part of what you uploaded.

## Making further edits

Almost everything lives in **one file**:

```
src/data/portfolioData.js
```

Name, title, intro, education, experience, certifications, skills,
projects, and contact info are all here.

- **Photo:** `public/profile-photo.jpg` (from your uploaded IMG_8487).
  Swap the file and update `profile.avatar` if you want a different one.
- **Resume:** already at `public/resume.pdf` — replace the file to update
  the "Download Resume" button.
- **Contact form:** in `src/components/Contact/Contact.jsx`. It validates
  input client-side but doesn't send anywhere yet — wire it to a form
  service (Formspree, EmailJS) or your own API route before relying on it.

## Project structure

```
src/
 ├── components/
 │   ├── Navbar/
 │   ├── Hero/
 │   ├── About/
 │   ├── Skills/
 │   ├── Projects/
 │   │   ├── Projects.jsx          # project list + demo toggle
 │   │   ├── BudgetTrackerDemo.jsx # live Budget Tracker widget
 │   │   └── ChatbotDemo.jsx       # live FAQ chatbot widget
 │   ├── Contact/
 │   ├── Footer/
 │   ├── ScrollToTop/
 │   └── SectionHeading/
 ├── pages/
 │   └── Home.jsx
 ├── hooks/
 │   ├── useTheme.js
 │   ├── useScrollSpy.js
 │   └── useScrollPosition.js
 ├── data/
 │   ├── portfolioData.js   # <- edit this to customize the whole site
 │   └── faq.json           # chatbot demo dataset
 ├── styles/
 │   ├── variables.css
 │   └── global.css
 ├── App.jsx
 └── main.jsx
```

## Features

- Fully responsive: fixed sidebar nav on desktop, slide-in panel on mobile
- Dark/light theme toggle (persisted across visits)
- Smooth-scrolling nav with active-section highlighting
- Scroll-to-top button
- Two working, embedded project demos
- Client-side contact form validation
- Respects `prefers-reduced-motion`

## Deployment

**Vercel**
1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → New Project → import the repo.
3. Framework preset: Vite. Build command `npm run build`, output dir `dist`.
4. Deploy — Vercel will give you a live URL.

**Netlify**
1. Push this project to a GitHub repository.
2. Go to [netlify.com](https://netlify.com) → Add new site → import the repo.
3. Build command: `npm run build`. Publish directory: `dist`.
4. Deploy — Netlify will give you a live URL.
