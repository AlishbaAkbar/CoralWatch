# CoralWatch

**AI-Based Coral Reef Detection, Classification and Monitoring Using Deep Learning and Vision Transformers**

CoralWatch is a final-year project that aims to help marine researchers assess coral reef health from underwater images. The proposed health categories are **Healthy**, **Bleached**, **Dead** and **Diseased**, and the research focus is a comparison of CNN-based models (ResNet50) and Vision Transformers (ViT).

> **Project status:** frontend phase only. There is no backend, database or trained model yet. All dashboard data is sample data, and analysis results are demonstration output, not real predictions. Detection and segmentation are planned and not implemented.

## Repository structure

```
coralwatch/
├── coralwatch-website/     Public website (React + Vite), port 5173
└── coralwatch-dashboard/   Internal dashboard (React + Vite + Recharts), port 5174
```

### `coralwatch-website`
Public-facing site: hero, problem, solution, technology, coral health classes, research direction, workflow, about and contact. The **Launch Dashboard** button opens the dashboard.

### `coralwatch-dashboard`
Internal application with:
- Overview
- AI Analysis (upload, configure, analyze, results)
- Analysis History
- Model Management

Reef Monitoring, Dataset Management, Reports & Analytics and Settings are planned.

## Getting started

Requires [Node.js](https://nodejs.org) 18 or newer. Run each app in its own terminal.

**Website**
```bash
cd coralwatch-website
cp .env.example .env
npm install
npm run dev
```
Opens at http://localhost:5173

**Dashboard**
```bash
cd coralwatch-dashboard
npm install
npm run dev
```
Opens at http://localhost:5174

## Configuration

The website reads the dashboard address from `coralwatch-website/.env`:

```
VITE_DASHBOARD_URL=http://localhost:5174
```

For deployment, set this to the dashboard's public URL. Restart the dev server after changing `.env`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Connecting a real backend later

Dashboard pages fetch data only through `coralwatch-dashboard/src/services/api.js`, which currently returns mock data from `src/data/mock.js`. Replacing the functions in `api.js` with real API calls connects a backend without changing the UI.

## Tech stack

React, Vite, Recharts, Lucide icons, plain CSS with design tokens.

## Notes

- Class images on the website are illustrative placeholders. Replace them with labelled dataset samples in `coralwatch-website/src/assets/`.
- The category names are proposed and should be adapted to the final dataset labels.
- Metrics, charts and results shown in the dashboard are illustrative until real experiments are completed.