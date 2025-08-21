# Habit Tracker (React + Redux Toolkit)

A lightweight, client-side habit tracker with calendar toggles, summary chart, filters/sorting and localStorage persistence.

## Features
- Add / delete habits, color labels
- Monthly calendar grid (prevent future-date marking)
- Dashboard with 14-day line chart (Chart.js)
- Filter & sort habits
- Redux Toolkit state + localStorage persistence
- React Router pages

## Quick Start
```bash
npm install
npm run dev
```

## Tech
- React 18, Vite
- Redux Toolkit, React Redux
- React Router
- Chart.js + react-chartjs-2
- date-fns

## Notes
- Data is stored locally in your browser (no backend). 
- If you want a backend later, replace localStorage calls in `slices/habitsSlice.js` with API requests.
# habit-tracker
# habit-tracker
