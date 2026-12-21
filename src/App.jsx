import { useEffect, useMemo, useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { WORKOUTS } from "./data/workoutsData";
import {
  loadFromStorage,
  saveToStorage,
  getTodayISO,
  calculateStreak
} from "./utils/storage";
import AuthPage from "./pages/AuthPage";
import WorkoutCatalog from "./components/WorkoutCatalog";
import DailyLogSection from "./components/DailyLogSection";

function FitCheckWorkspace() {
  const { currentUser, logout } = useAuth();
  const storageKey = currentUser ? `fitcheck_logs_${currentUser.id}` : null;
  const todayISO = getTodayISO();

  const [logs, setLogs] = useState([]);

  useEffect(() => {
    if (!storageKey) {
      setLogs([]);
      return;
    }
    setLogs(loadFromStorage(storageKey, []));
  }, [storageKey]);

  useEffect(() => {
    if (storageKey) {
      saveToStorage(storageKey, logs);
    }
  }, [storageKey, logs]);

  const stats = useMemo(() => {
    const completedLogs = logs.filter((entry) => entry.completed);
    const todayCompleted = completedLogs.filter((entry) => entry.date === todayISO).length;
    const activeMinutes = completedLogs.reduce(
      (sum, entry) => sum + Number(entry.durationMin || 0),
      0
    );
    const streak = calculateStreak(logs);
    return {
      streak,
      todayCompleted,
      totalCompleted: completedLogs.length,
      activeMinutes
    };
  }, [logs, todayISO]);

  if (!currentUser) {
    return <AuthPage />;
  }

  function handleAddToLog(workout) {
    const newEntry = {
      id: Date.now().toString(),
      title: workout.title,
      durationMin: workout.durationMin,
      date: todayISO,
      completed: false
    };
    setLogs((prev) => [newEntry, ...prev]);
  }

  function handleAddCustomLog({ title, durationMin }) {
    const newEntry = {
      id: Date.now().toString(),
      title,
      durationMin,
      date: todayISO,
      completed: false
    };
    setLogs((prev) => [newEntry, ...prev]);
  }

  function handleToggleComplete(id) {
    setLogs((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  }

  function handleDeleteLog(id) {
    setLogs((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-left">
          <div className="brand-badge">FitCheck</div>
          <span className="topbar-title">Daily Workout & Streak Tracker</span>
        </div>
        <div className="topbar-right">
          <span className="user-greeting">Hi, {currentUser.name}</span>
          <button type="button" className="btn-ghost" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      <main className="container">
        <section className="stats-grid">
          <div className="stat-card accent">
            <span className="stat-label">Current Streak</span>
            <strong className="stat-value">
              {stats.streak} {stats.streak === 1 ? "day" : "days"}
            </strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Completed Today</span>
            <strong className="stat-value">{stats.todayCompleted}</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Total Completed</span>
            <strong className="stat-value">{stats.totalCompleted}</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Active Minutes</span>
            <strong className="stat-value">{stats.activeMinutes} min</strong>
          </div>
        </section>

        <DailyLogSection
          logs={logs}
          todayISO={todayISO}
          onAddCustomLog={handleAddCustomLog}
          onToggleComplete={handleToggleComplete}
          onDeleteLog={handleDeleteLog}
        />

        <WorkoutCatalog workouts={WORKOUTS} onAddToLog={handleAddToLog} />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <FitCheckWorkspace />
    </AuthProvider>
  );
}
