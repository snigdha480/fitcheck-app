# FitCheck — Daily Workout & Streak Tracker

FitCheck is a responsive single-page web application built with **React** and **Vite** that helps users manage their fitness routines, log daily workouts, track active minutes, and maintain daily workout streaks.

## Live Demo & Repository
- **Live Deployment:** Add your Vercel URL here (e.g., `https://fitcheck-app.vercel.app`)
- **GitHub Repository:** `https://github.com/snigdha480/fitcheck-app`

## Features
- **User Authentication:** Client-side account registration, login, and logout flows with session persistence.
- **Workout Catalog:** Browse pre-built workout routines with category filtering (`All`, `Cardio`, `Strength`, `Mobility`) and real-time search by title, level, or steps.
- **Daily Workout Log:** Add routines directly from the catalog or log custom workouts with custom durations (in minutes).
- **Streak & Progress Tracking:** Mark daily sessions as completed to automatically calculate active minutes and daily workout streaks.
- **Persistent Data:** User accounts, active sessions, and workout logs are stored locally in the browser and persist across page refreshes.
- **Responsive UI:** Clean, mobile-friendly layout styled with custom CSS variables and responsive grid layouts.

## Tech Stack
- **Frontend:** React (JSX, Hooks: `useState`, `useEffect`, `useMemo`, `useContext`), JavaScript (ES6+)
- **Build Tool:** Vite
- **Styling:** Custom CSS (`src/index.css`)
- **State & Persistence:** React Context API (`AuthContext`) + Browser `localStorage`
- **Deployment:** Vercel

## Project Structure
fitcheck-app/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── DailyLogSection.jsx
    │   └── WorkoutCatalog.jsx
    ├── context/
    │   └── AuthContext.jsx
    ├── data/
    │   └── workoutsData.js
    ├── pages/
    │   └── AuthPage.jsx
    └── utils/
        └── storage.js

## Setup and Run Commands
To run this project locally:

1. Clone the repository:
   git clone https://github.com/snigdha480/fitcheck-app.git
   cd fitcheck-app

2. Install dependencies:
   npm install

3. Start the development server:
   npm run dev
   Open the local URL shown in your terminal (typically http://localhost:5173).

4. Build for production:
   npm run build
   This outputs the production bundle to the dist/ directory.

5. Preview the production build:
   npm run preview

## Environment Variables
This project does **not** require any environment variables (`.env` files) or API keys to run locally or deploy on Vercel.

## API & Database Notes
- **No external backend or database:** FitCheck is a fully client-side React application.
- **Data Storage:** All user accounts, login sessions, and workout logs are stored in the browser's `localStorage` using helper functions in `src/utils/storage.js`:
  - `fitcheck_users_v1`: Registered user accounts.
  - `fitcheck_session_v1`: Current logged-in user session.
- **Static Workout Data:** Pre-built workout routines and categories are loaded from `src/data/workoutsData.js`.
- **Note:** Because data is stored in `localStorage`, accounts and logs are specific to each user's browser and device.

## Team Member Contributions
- **Snigdha Kanoj (`@snigdha480`):** Solo developer — designed and implemented the React architecture, authentication flow (`AuthContext` & `AuthPage`), workout catalog with search/filtering (`WorkoutCatalog`), daily workout logging (`DailyLogSection`), streak calculation utilities (`storage.js`), responsive CSS styling, GitHub repository setup, and Vercel production deployment.
