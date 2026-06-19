# Classroom Attendance Dashboard

A feature-rich classroom attendance tracking app built with **Vite + React** and **Tremor** for beautiful UI components and analytics visualizations.

## Features

- **Mark Attendance** — Mark students present/absent per date, with bulk-mark support
- **Student Search** — Filter by name, roll number, or section
- **Daily Summaries** — Per-session bar charts and per-student breakdowns
- **Percentage Calculation** — Individual and overall attendance percentages
- **Statistics Cards** — Live summary cards using Tremor with progress bars
- **Analytics** — Donut chart, area trend chart, and section breakdown visuals

## Tech Stack

- [Vite](https://vitejs.dev/) — blazing-fast build tool
- [React 18](https://react.dev/) — UI library
- [Tremor](https://www.tremor.so/) — dashboard UI components and charts
- [Tailwind CSS](https://tailwindcss.com/) — utility-first styling

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The app runs at `http://localhost:5173` by default.

## Project Structure

```
src/
├── components/
│   ├── StatsCards.jsx      # Tremor stat cards with progress bars
│   ├── AttendanceTable.jsx # Mark attendance table with search & filter
│   ├── DailySummary.jsx    # Bar chart + per-student summary table
│   └── AnalyticsChart.jsx  # Donut chart, area chart, section breakdown
├── App.jsx                 # Main layout with tabs
├── data.js                 # Student roster & attendance data helpers
├── main.jsx                # Entry point
└── index.css               # Tailwind base styles
```

## Notes

- All data is stored locally in React state (no backend required)
- Pre-seeded with 20 students (2 sections) and 6 days of sample attendance data
- Attendance can be marked for any date using the date picker
