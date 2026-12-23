# SpendFlow

A modern personal finance and expense tracking dashboard built with **React**, **Vite**, **Framer Motion**, and **Recharts**.

## Features

- **Overview & Telemetry:** Animated KPI cards, monthly spending trends (`Current` vs. `Previous`), and category breakdown donut chart.
- **Transactions Management:** Searchable and filterable transaction table with instant expense creation modal and deletion.
- **Theme Support:** Dirty White (`light`) default theme with Dark Mode toggle persisted in `localStorage`.
- **CSV Import & Export:** Export transactions to CSV, import existing CSV records, or reset demo data anytime.
- **Toast Notifications:** Live status feedback for expense updates, CSV actions, and demo resets.

## Tech Stack

- **Framework:** React + Vite
- **Charts:** Recharts
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start local development server
- `npm run build` — Build for production
- `npm run lint` — Run `oxlint`
