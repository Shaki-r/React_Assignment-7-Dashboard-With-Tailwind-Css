# CRM Dashboard — React & Tailwind CSS

[![Live Demo](https://img.shields.io/badge/Live_Demo-Surge-B453F4?style=for-the-badge&labelColor=1B1B32)](https://dashboard-withreact.surge.sh/)

A dark-themed, responsive **CRM Dashboard** built with **React**, **Vite**, and **Tailwind CSS** as part of **React Assignment 7** (SMIT / Saylani). It recreates a modern neon-gradient analytics interface with custom interactive SVG charts, hover tooltips, responsive sidebar navigation, a summary modal, and report export—with zero heavy charting libraries required.

> **Live Demo:** [dashboard-withreact.surge.sh](https://dashboard-withreact.surge.sh/)

---

## Features

- **Responsive Sidebar Navigation**
  - Organized sections: `PROFILE`, `REPORT` (`Graphs`, `Texts`), `CHANNELS` (`Email`, `Phone Call`, `Online Chat`), and `TICKETS STATUS` (`Created`, `Open`, `Responded`, `Solved` with `new` badge, `Other`, `Deleted`).
  - Active gradient highlight bar and indicator arrow, plus a slide-over drawer menu on mobile and tablet screens.
- **KPI Summary Cards**
  - **Avg First Reply Time:** `30h 15min`
  - **Avg Full Resolve Time:** `22h 40min`
  - **Messages:** `20%` | **Emails:** `+33%`
- **Custom Interactive SVG Charts**
  - **Tickets Created vs Tickets Solved** — Dual smooth line chart (Jan–Jul) featuring a `Max - 68 ↑` peak callout and interactive hover crosshair tooltip.
  - **Tickets By Type** — Donut chart (`Bug 44%`, `Setup 25%`, `Features 19%`, `Sales 12%`) with hover focus across slices and legend items.
  - **New Tickets vs Returned Tickets** — Dual concentric progress ring chart (`Returned Tickets: 1,200` / `62.8%`, `New Tickets: 37.2%`).
  - **First Reply and Full Resolve Time** — Overlapping gradient area chart highlighting the `06 October` peak (`2.5 hours`) with a **View full statement** modal.
  - **Number of Tickets / Week Day** — Vertical gradient bar chart (Mon–Sat) with hover value tooltips.
- **Report Export**
  - Sidebar **Full Tickets Report** download button exports the weekly ticket dataset as `full-tickets-report.csv`.

---

## Tech Stack

- **React** (with `useState` for interactive UI state)
- **Vite** (dev server & production bundler)
- **Tailwind CSS** (responsive layout, dark theme styling, and spacing)
- **Custom Inline SVG** (charts, gradients, and crisp icons)

---

## Getting Started

Run the project locally:

```bash
git clone [https://github.com/Shaki-r/React_Assignment-7-Dashboard-With-Tailwind-Css.git](https://github.com/Shaki-r/React_Assignment-7-Dashboard-With-Tailwind-Css.git)
cd React_Assignment-7-Dashboard-With-Tailwind-Css
npm install
npm run dev
```

Open the local URL shown in your terminal to view the dashboard.

### Build & Deploy (Surge)

```bash
npm run build
surge ./dist
```

---

## Project Structure

```text
React_Assignment-7-Dashboard-With-Tailwind-Css/
├── index.html
├── src/
│   ├── App.jsx       # Complete dashboard layout, state, SVG charts, modal & CSV export
│   └── index.css     # Tailwind CSS entry and base styles
├── package.json
└── vite.config.js
```

---

## Author

**Muhammad Shakir**

- **GitHub:** [@Shaki-r](https://github.com/Shaki-r)
- **LinkedIn:** [Muhammad Shakir](https://www.linkedin.com/in/shakir-afridi-356721404/)
