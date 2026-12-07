# Nazanin's CV Project

A bilingual, single-author portfolio presented as a cozy pixel-art desktop. It introduces Nazanin, provides downloadable CVs, showcases projects with searchable details, and collects frontend development notes.

## Contents

- [Project overview](#project-overview)
- [Capstone brief coverage](#capstone-brief-coverage)
- [Features](#features)
- [Pages and routes](#pages-and-routes)
- [Projects](#projects)
- [Technology](#technology)
- [How the app is organized](#how-the-app-is-organized)
- [Run locally](#run-locally)
- [Run with Docker](#run-with-docker)
- [Continuous integration](#continuous-integration)
- [Build and deploy](#build-and-deploy)
- [AI-use disclosure](#ai-use-disclosure)
- [Known follow-up work](#known-follow-up-work)
- [Contact and license](#contact-and-license)

## Project overview

The site is a personal frontend portfolio built for the Gang of Forty capstone. Its desktop-inspired interface links to a profile, CV, project catalogue, and writing. Each project and article has its own route, so the content can be opened and shared directly.

The app is static and client-side: profile, project, article, and translation content lives in the repository. It does not require a backend or environment variables to run.

## Capstone brief coverage

| Brief area | How this project handles it |
| --- | --- |
| Introduction and shared navigation | Home page introduces the author; a shared desktop shell and site navigation appear throughout the app. |
| Team member cards and individual CVs | Adapted for one person: `/team` contains the author's profile card and `/team/nazanin` contains the CV and downloadable PDFs. |
| Project catalogue and project details | `/projects` supports search and filters; each project has a detail page with its problem, solution, tools, learning, creator, source repository, and live site. |
| Writing index and article pages | `/blog` lists three notes; `/blog/:slug` opens each article with its title, lead, publication date, and reading time. The site has one author, but articles do not currently show a separate byline. |
| Persian and English | A language switch updates page copy, document direction and metadata, and remembers the selection in browser storage. |
| Persistent theme | A light/dark theme switch saves the chosen theme in browser storage and restores it after refresh. |
| Responsive and accessible interface | Layouts adapt to smaller screens and use semantic landmarks, labelled controls, and a skip link. This is not a formal WCAG audit. |
| Unknown routes | The router displays a not-found page for unsupported addresses. |
| Collaboration and contribution records | Solo adaptation: the repository has one author, so team roles and pull-request collaboration are not fabricated. |

The brief also describes quality and delivery items beyond the app pages. Their current status is listed under [Known follow-up work](#known-follow-up-work) so the README does not imply they already exist.

## Features

- **English and Persian interface:** translation dictionaries are kept in `src/i18n/en.ts` and `src/i18n/fa.ts`.
- **Right-to-left support:** Persian sets the document language to `fa` and direction to `rtl`; English sets `en` and `ltr`.
- **Remembered language choice:** the app saves the selected locale in `localStorage` and falls back safely if browser storage is unavailable.
- **Persistent light and dark themes:** the selected color theme is saved separately from the language preference and restored on the next visit.
- **URL-based navigation:** TanStack Router maps each page and project or article slug to its own route.
- **Searchable projects:** search by title, description, topic, tools, or tags. Tag and creator filters are reflected in the URL, so a filtered list can be bookmarked or shared.
- **Project case-study details:** project pages explain the problem, solution, tools, and lessons learned, then link to the repository and live site.
- **Downloadable CVs:** English and Persian PDF versions are included in `public/cv/`.
- **Writing section:** three articles cover TanStack Router, decisions made while building the site, and how its bilingual flow works.
- **Responsive layout:** project detail cards and page layouts adapt for narrow screens.
- **Dockerized production build:** a multi-stage image builds the app and serves the static site with Nginx, including fallback routing for direct links.
- **GitHub Actions:** pushes and pull requests build the app and Docker image; pushes to `main` also publish the portfolio to GitHub Pages.
- **No runtime service required:** the portfolio can be built and served as static files.

## Pages and routes

| Route | Page |
| --- | --- |
| `/` | Introduction, featured projects, and recent notes |
| `/team` | Author profile card, role, skills, and CV link |
| `/team/nazanin` | CV, education, skills, languages, projects, writing, and PDF downloads |
| `/projects` | Project catalogue with search, creator filter, and tag filters |
| `/projects/:slug` | Detailed view of one project |
| `/blog` | Writing index |
| `/blog/:slug` | Full article |
| Any unmatched path | Not-found page |

## Projects

### F1-HUB

A solo Formula 1 site that organizes its home page, teams, drivers, circuits, and 2026 calendar behind a shared navigation.

- **Problem:** Formula 1 information is spread across pages and sources, making it harder to explore the season in one place.
- **Solution:** A multi-page hub brings the main sections together behind consistent navigation.
- **Tools:** HTML, CSS, JavaScript
- **What I learned:** How to structure a multi-page site and make related content easier to navigate with a consistent layout.
- **Creator:** [Nazanin Narges Zhaleh](https://github.com/ravenblark) (solo project)
- **Source:** [GitHub repository](https://github.com/ravenblark/F1-HUB)
- **Live site:** [ravenblark.github.io/F1-HUB](https://ravenblark.github.io/F1-HUB/)

### Gang of Forty Shop

A bootcamp grocery storefront with product categories, search, special offers, and a shopping cart. Its products are loaded from an API. The project detail page describes Nazanin's learning and links to the project repository and deployment.

- **Problem:** Shoppers need a clear way to find products across grocery categories and move from browsing toward a purchase.
- **Solution:** An API-backed storefront combines category browsing, search, offers, and a cart in one interface.
- **Tools:** React, TypeScript, REST API
- **What I learned:** React components and hooks, TypeScript, and presenting API data in an interactive storefront.
- **Creator/contributor:** Nazanin contributed as part of the Gang of Forty bootcamp project. The portfolio does not claim an individual percentage or task split for this shared project.
- **Source:** [GitHub repository](https://github.com/ravenblark/rate-limit-shop)
- **Live site:** [rate-limit-shop.vercel.app](https://rate-limit-shop.vercel.app/)

## Technology

- React 19
- TypeScript 7
- Vite 8
- TanStack Router
- CSS
- Browser `localStorage` for the language preference

## How the app is organized

```text
src/
  components/       Shared windows, layout, CV, project, and note components
  context/          Locale Context
  data/             Profile and project records
  hooks/            Locale access and project filtering
  i18n/             English and Persian interface copy
  lib/              Project search and matching
  pages/            Route-level pages
  styles/           Global, page, responsive, and print styles
  router.ts         Route definitions
  main.tsx          App entry point
public/
  cv/               Downloadable English and Persian CV PDFs
  fonts/            Vazirmatn font and license
```

The language flow is:

```text
Language switch
  -> LocaleProvider updates locale state
  -> translation dictionary changes
  -> Context consumers render the selected copy
  -> useLayoutEffect updates lang, dir, title, and description
  -> localStorage remembers the choice
```

## Run locally

### Requirements

- Node.js `^20.19.0` or `>=22.12.0` (the versions supported by the installed Vite release)
- npm

### Install and start the development server

```sh
npm install
npm run dev
```

Open the local URL printed by Vite.

### Available scripts

```sh
npm run dev      # Start the Vite development server
npm run build    # Type-check with TypeScript and create a production build
npm run preview  # Serve the production build locally
```

The production files are written to `dist/`.

## Run with Docker

Docker Engine and the Docker Compose plugin are required.

Build the production image and start the portfolio:

```sh
docker compose up --build
```

Open [http://localhost:8080](http://localhost:8080). The Nginx configuration serves the client-side routes directly, so pages such as `/projects/f1-hub` also work when opened or refreshed. Stop the container with `Ctrl+C`, or run `docker compose down` from the project directory.

## Continuous integration

The [CI workflow](.github/workflows/ci.yml) runs on pushes, pull requests, and manual dispatch. It installs the locked npm dependencies, runs the production build, and builds the Docker image. The [deployment workflow](.github/workflows/deploy.yml) publishes the site to GitHub Pages when changes are pushed to `main`, or when manually started from the Actions tab. The repository does not have a test suite yet, and the CI workflow does not publish a Docker image.

## Build and deploy

After the first successful deployment, the GitHub Pages site will be available at [https://ravenblark.github.io/Nazanin-s-CV-project/](https://ravenblark.github.io/Nazanin-s-CV-project/). In the repository settings, choose **Settings → Pages → Build and deployment → Source → GitHub Actions**. The deployment workflow builds the app with its repository base path and adds a fallback for client-side routes, so links such as `/projects/f1-hub` continue to work after refresh. For local preview, run `npm run build` and `npm run preview`; for container hosting, `docker compose up --build` creates and serves the production build through Nginx.

No environment variables are required by the portfolio. The third-party project live-site links are listed on their detail pages and above; they are separate deployments from this portfolio.

## AI-use disclosure

AI assistance was used while preparing project documentation and implementation changes, including this README. See [AI-USAGE.md](AI-USAGE.md) for the disclosure and review notes. The final project decisions and submitted work remain the author's responsibility.

## Known follow-up work

These brief-related delivery items are not currently present in this repository:

- An automated test suite (the current `build` script type-checks and bundles the app, but does not run tests).
- A separate author byline on each article page.
- A recorded accessibility or Lighthouse performance audit.

## Contact and license

- **Author:** [Nazanin Narges Zhaleh](https://github.com/ravenblark)
- **Email:** [nanazhaleh728@gmail.com](mailto:nanazhaleh728@gmail.com)
- **CV PDFs:** [English](public/cv/nazanin-narges-zhaleh-cv-en.pdf) · [فارسی](public/cv/nazanin-narges-zhaleh-cv-fa.pdf)
