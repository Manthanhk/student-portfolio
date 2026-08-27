# Manthan — Personal Portfolio

A fully responsive, production-ready personal portfolio website for **Manthan** — BCA Student, Developer, and Cybersecurity Enthusiast. It features a premium dark technology aesthetic with glassmorphism cards, smooth animations, and a fully client-side routed single-page application.

## Project

This portfolio showcases Manthan's projects, skills, education, and contact information across four routes (`/`, `/about`, `/projects`, `/contact`). It is built as a React SPA and is ready to deploy directly to Vercel.

## Technologies

- React
- Vite
- JavaScript
- React Router DOM
- Plain CSS

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

The app runs locally on the Vite dev server (default: `http://localhost:5173`).

## Production Build

```bash
npm run build
```

The production output is generated in the `dist/` directory. You can preview the production build locally with:

```bash
npm run preview
```

## Deployment (Vercel)

1. Push this project to a Git repository (GitHub, GitLab, or Bitbucket).
2. Import the repository into [Vercel](https://vercel.com/new).
3. Vercel auto-detects the Vite framework. Confirm the settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy.

The included `vercel.json` adds an SPA rewrite so that direct navigation and refreshes on `/about`, `/projects`, and `/contact` all correctly serve the app instead of returning a 404.

## Project Structure

```text
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── ProjectCard.jsx
│   ├── ContactForm.jsx
│   └── Footer.jsx
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Projects.jsx
│   └── Contact.jsx
├── App.jsx
├── main.jsx
└── index.css
public/
└── projects/            # project preview images
index.html
vercel.json
package.json
README.md
```

## Customization

- **Social links & email:** update the arrays in `src/components/Footer.jsx` and the details in `src/pages/Contact.jsx`.
- **Projects:** edit the `projects` array in `src/pages/Projects.jsx`.
- **Skills:** edit the `skills` array in `src/pages/About.jsx`.
- **Theme colors:** adjust the CSS variables in `:root` inside `src/index.css`.
