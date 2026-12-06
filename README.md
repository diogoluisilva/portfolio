# Portfolio — Diogo Silva

Personal website built with React (Vite). Black/red theme, bilingual (EN/PT), responsive
(percentage-based layout, `rem`/`em` units).

The language defaults to the visitor's browser language (Portuguese or English, falling back
to English). A language chosen with the EN/PT switch is remembered and takes priority.

## Development

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run lint       # ESLint
npm run format     # Prettier
npm run build      # outputs to /dist
npm run preview    # serves the production build locally
```

## Structure

```
src/
  components/
    ui/        Button, TagList, Pill, Icons        (generic building blocks)
    layout/    Header, Footer, Section, Container, SkipLink
    features/  LanguageSwitcher, ProjectCard
    sections/  Hero, About, Skills, Experience, Projects, Contact
  context/     LanguageContext (language state, <html lang>, title, meta description)
  hooks/       useLanguage, useActiveSection, useEscapeKey
  i18n/        index.js, detectLanguage.js, locales/en.js, locales/pt.js  (all copy)
  data/        profile.js, projects.js, sections.js  (language-independent data)
  styles/      tokens.css (colours, spacing, breakpoints), base.css
  utils/
```

Each component lives in its own folder: `Name.jsx`, `Name.module.css`, `index.js`.
