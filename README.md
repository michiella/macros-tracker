# Macro Tracker

An interactive meal planning dashboard that pulls nutritional data from the USDA FoodData Central API. Search foods, plan meals, track macros against daily targets, and compare foods to find better alternatives.

## Features

- **Food Search** -- Search the USDA database for nutritional info on thousands of foods with per-100g and per-serving breakdowns
- **Meal Planner** -- Add foods to breakfast, lunch, dinner, and snack slots with adjustable portion sizes
- **Macro Targets** -- Set daily calorie, protein, fat, and carb goals with progress bars (toggle between grams and % of calories)
- **Dashboard** -- Visualize your day with a calorie breakdown pie chart, target vs actual bar chart, and per-meal stacked bar chart
- **Compare & Swap** -- Select any food in your meal plan to compare it side-by-side with alternatives, with auto-suggested swaps that better fit your macro targets

All meal plans and targets are persisted in browser localStorage.

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS 4
- Zustand (state management with localStorage persistence)
- Recharts (charts/visualizations)
- USDA FoodData Central API

## Getting Started

### Prerequisites

- Node.js 18+
- A free USDA FoodData Central API key ([sign up here](https://fdc.nal.usda.gov/api-key-signup.html))

### Setup

```bash
git clone https://github.com/michiella/macros-tracker.git
cd macros-tracker
npm install
```

Create a `.env` file in the project root:

```
VITE_USDA_API_KEY=your_api_key_here
```

### Run

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

### Build

```bash
npm run build
```

Output goes to `dist/`.
