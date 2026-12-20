# Portfolio Web

[![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vite.dev/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![Jenkins](https://img.shields.io/badge/Jenkins-D24939?style=for-the-badge&logo=jenkins&logoColor=white)](https://www.jenkins.io/)

Mario Martín Morilla's personal portfolio, built with **React 19 + Vite**, **TypeScript** and **Tailwind CSS**. It showcases six projects across web development, Android and self-hosted systems.

**Live site:** [mariomartinmorilla.es](https://mariomartinmorilla.es)

## Features

- **Responsive, bilingual site** with Spanish and English versions, a profile and contact links.
- **Project gallery and list views** with detailed case studies, screenshots and links to public demos or source code where available.
- **Interactive Mini PC model** drawn with Canvas 2D. Drag or use the arrow keys to rotate it, press Home to reset the view, and click or press Space to toggle the light.
- **Three infrastructure diagrams** you can explore with a keyboard, mouse or touch: the public website, the private dashboard and the vehicle data flow.
- **Self-contained demos** that use local images, fonts and examples. They run without connecting to the private systems or the vehicle.

## Projects Included

| Project | What it does |
| --- | --- |
| **Mini PC** | A home server dashboard with resource monitoring, a Linux Mint update checker and Atlas, a map built from Obsidian notes and Docker status. The portfolio includes an interactive replica and an Atlas demo that simulates a tunnel outage and shows its effect on the dashboard, this site and RouteMaster. |
| **Viajes Vehiculo** | An Android app for logging trips and fuel stops, with a local MCP server for exploring driving history. The case study shows how the car, phone and Mini PC connect and documents 39 OBD-II readings without exposing trip records. |
| **RouteMaster** | A road-trip planner with stops, fuel prices and weather forecasts. The case study includes an illustrated route from Cercedilla to Rascafría. [Live demo](https://routemaster.mariomartinmorilla.es) · [Source code](https://github.com/IHoracio/TFG-RouteMaster) |
| **Gesco** | A Discord bot that posts alerts for Twitch Drops, free games, Pick’em and AI usage limit resets. The case study includes three examples of its notifications. |
| **Orpheus · ZOWIE** | A Windows utility that detects games and reminds the user to switch the ZOWIE EC2-CW between 125 and 1000 Hz using the mouse button. |
| **Portfolio** | This site, from adapting the Mini PC model for the browser to serving the site from a home server. |

## Installation

Use **Node.js 24**, the same version used in the Docker build.

```bash
git clone https://github.com/IHoracio/portfolio.git
cd portfolio
npm ci
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run lint` | Run ESLint. |
| `npm run build` | Check TypeScript types and generate the production build in `dist/`. |
| `npm run preview` | Preview the production build locally after building it. |

Project descriptions and public links are defined in [`src/data/projects.ts`](src/data/projects.ts). The rest of the site copy lives in [`src/translations/`](src/translations/), and the infrastructure diagrams have their own copy in [`src/components/infra/infraCopy.ts`](src/components/infra/infraCopy.ts).

## Hosting and CI/CD

Originally hosted on Cloudflare Pages, the portfolio now runs on a self-hosted Mini PC. Cloudflare handles DNS, and Caddy on a VPS terminates HTTPS and forwards requests to Nginx on the Mini PC over Tailscale.

The [`Jenkinsfile`](Jenkinsfile) checks out the repository and runs `docker compose up -d --build portfolio-frontend`. The multi-stage [`Dockerfile`](Dockerfile) builds the static site with Node.js and serves `dist/` with an unprivileged Nginx image.

## Credits

- **RouteMaster map:** Cercedilla–Rascafría route calculated with [OSRM](https://project-osrm.org/) and [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Hillshade and contour lines are derived from [Mapzen Terrain Tiles](https://github.com/tilezen/joerd/blob/master/docs/attribution.md). Produced using Copernicus data and information funded by the European Union – EU-DEM layers.
- **Fonts:** Archivo and IBM Plex Mono, distributed by Fontsource under the SIL Open Font License.
