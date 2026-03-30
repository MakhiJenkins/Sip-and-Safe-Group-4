# 🥂 Sip & Safe

**Sip & Safe** is a mobile-first web app that helps you track your drinking during a night out, stay hydrated, and stay safe.

## Features

- **🍺 Log Intake** — Search from 20+ drink options, add them to your nightly log, and remove entries as needed.
- **💧 Water Tracker** — Log water glasses alongside alcohol to stay hydrated.
- **🔄 Reset** — Clear your log for a fresh start on a new night.
- **📊 Overview** — See total drinks, high-ABV count, water glasses, and your progress toward your drink limit.
- **🗺️ Nearby Map** — View bars and venues in your area using OpenStreetMap.
- **🚨 Safety** — One-tap call to 911 and other emergency contacts plus safety tips.
- **⚠️ Warning Alert** — A modal pops up when you've had 5+ high-ABV drinks with no water logged.

## Tech Stack

- **React 19** + **Vite 8**
- **Leaflet** for the interactive map
- **React Context** for global drink state
- Color scheme: purple `#6c3fc5`, yellow `#f5c518`, blue `#3b82f6`
- Font: **Nunito** (Google Fonts)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
