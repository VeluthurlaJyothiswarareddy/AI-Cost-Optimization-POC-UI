# Cost Optimization POC

A React + Vite frontend for an AI cost optimization proof of concept. This app demonstrates three distinct strategies for reducing LLM spend with interactive dashboards and comparison views.

## What this project is

This repository contains the UI layer for a cost optimization proof of concept built with:

- React
- Vite
- Tailwind CSS
- Axios
- React Router

It is designed to work with a backend API that exposes the following endpoints:

- `/api/chat`
- `/api/history`
- `/api/metrics`
- `/api/prefix-cache/chat`
- `/api/prefix-cache/metrics`
- `/api/model-tiering/chat`
- `/api/model-tiering/metrics`
- `/api/model-tiering/history`

## Key features

- Compare token usage and estimated cost using different `max_tokens` settings.
- Demonstrate prompt prefix caching with cache hit vs miss behavior.
- Show model tiering decisions and savings when routing prompts to cheaper models.
- Track request history, usage metrics, and response details for each optimization flow.

## Project structure

```
Cost_Optimization_POC/
├── src/
│   ├── components/          # UI widgets and reusable components
│   ├── hooks/               # custom React hooks for metrics and history
│   ├── pages/               # page views for each optimization workflow
│   ├── services/            # Axios service clients for API calls
│   ├── App.jsx              # main app routes and layout
│   ├── main.jsx             # Vite entry point
│   └── index.css            # global styles
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── .gitignore
└── README.md
```

## Getting started

Install dependencies:

```bash
npm install
```

Run the frontend locally:

```bash
npm run dev
```

Open the app at `http://localhost:5173`.

## Backend configuration

This frontend expects a compatible backend API. Set the backend URL using `VITE_API_URL` in a `.env` file at the project root.

Example `.env`:

```env
VITE_API_URL=http://localhost:8000
```

If no environment variable is provided, the app defaults to `http://localhost:8000`.

## Pages overview

- **Dashboard** — overview of current usage and overall metrics.
- **Prompt Prefix Caching** — compare repeated prompt prefix behavior and cache efficiency.
- **Model Tiering** — route prompts to an appropriate model tier and compare actual vs premium cost.

## Notes

- This repository is the frontend/UI only. A backend must be running separately for the app to function.
- The application is built with modern React and Tailwind tooling for fast development.
- Use `VITE_API_URL` to point the frontend to the backend implementation.

## Useful commands

```bash
npm install
npm run dev
npm run build
```
