# Instructions for Coding Agents

These instructions apply to the entire repository.

## Project context

- This is Nazanin Narges Zhaleh's solo frontend portfolio, built as an individual version of the Gang of Forty capstone.
- Do not invent additional team members, project roles, contribution shares, credentials, or deployment URLs. Ask for project-specific facts when they cannot be verified from the repository or a public source.
- `README.md` describes the current app and its known follow-up work. Keep it accurate when features or project status change.
- `AI-USAGE.md` records the project's AI-use disclosure. Update it if the nature of AI assistance changes materially.

## Stack and commands

- React 19, TypeScript 7, Vite 8, TanStack Router, and CSS.
- Use the installed Node.js version supported by Vite (currently `^20.19.0` or `>=22.12.0`) and npm.
- `npm run dev` starts the local development server.
- `npm run build` runs `tsc --noEmit` and creates the production build in `dist/`.
- `npm run preview` serves the production build locally.
- There is no test script or configured test suite in this repository. Do not claim tests passed unless a test suite is added and actually run.

## Source layout

- `src/router.ts`: application routes.
- `src/pages/`: route-level pages.
- `src/components/`: shared layout, project, CV, and article components.
- `src/data/`: profile and project records.
- `src/i18n/en.ts` and `src/i18n/fa.ts`: user-facing copy in English and Persian.
- `src/context/` and `src/hooks/`: locale/theme Context and shared hooks.
- `src/lib/project-search.ts`: project filtering and matching.
- `src/styles.css` and `src/styles/`: style imports and page, responsive, and print styles.
- `public/`: public assets, CV PDFs, and fonts.

## Localization and right-to-left layout

- Put user-facing text in the translation dictionaries instead of hard-coding it in components.
- `src/i18n/fa.ts` is typed as `typeof english`. Keep the English and Persian dictionaries structurally in sync.
- Use `useLocale()` to read the current locale, theme, setters, and copy. `LocaleProvider` owns document `lang`, `dir`, title, description, and persistence for both locale and theme.
- Preserve the `nazanin-portfolio-language` storage key unless there is a migration plan.
- Persist the visual theme under `nazanin-portfolio-theme`; do not combine it with the language preference.
- Theme palettes are selected with `:root[data-theme="dark"]`; prefer existing semantic CSS variables so both palettes stay consistent.
- Use logical CSS properties such as `margin-inline` and `padding-block` where appropriate. Avoid forcing left-to-right layout on Persian content; mark technical strings with `dir="ltr"` or `<bdi>` when needed.

## Routes and content

- Register new routes in `src/router.ts` and update the relevant navigation or content index so they can be reached.
- Project records live in `src/data/projects.ts`. Keep their slugs, tools, tags, repository links, and live links consistent with `projectDetails` in both locale dictionaries and with project search/filter behavior.
- Article slugs are handled by `src/pages/NoteArticlePage.tsx`; the listing is in `src/pages/NotesPage.tsx` and `src/components/NotesPreview.tsx`. Keep routes, links, and translated article content aligned.
- Preserve the single-author scope unless the author supplies verified team information.
- Links to external project sites and repositories should use the URLs recorded in project data and should not be replaced with guesses.

## UI, accessibility, and verification

- Build on the existing desktop-window visual system and CSS organization; avoid adding dependencies for small presentation changes.
- Keep layouts usable on narrow screens and preserve semantic landmarks, labelled controls, keyboard interaction, and the skip link.
- Do not edit generated `dist/` output by hand.
- For code changes, run `npm run build` when practical and report its result accurately. For UI changes, inspect both English and Persian layouts, including right-to-left behavior.
- Keep unrelated working-tree changes untouched. Do not add a test framework, deployment workflow, Docker setup, or other project scope unless the user asks for it.

## Deployment

This is a static client-side app. A hosting provider must serve `index.html` for app routes so direct links and browser refreshes work. No environment variables are currently required by the portfolio.
