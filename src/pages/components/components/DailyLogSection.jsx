import { useState } from "react";

export default function DailyLogSection({
  logs,
  todayISO,
  onAddCustomLog,
  onToggleComplete,
  onDeleteLog
}) {
  const [title, setTitle] = useState("");
  const [durationMin, setDurationMin] = useState(20);

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    onAddCustomLog({
      title: title.trim(),
      durationMin: Number(durationMin) || 0
    });
    setTitle("");
    setDurationMin(20);
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>Daily Workout Log</h2>
          <p className="muted">Check off completed sessions to keep your streak alive.</p>
        </div>
        <span className="muted-sm">Today: {todayISO}</span>
      </div>

      <form className="custom-log-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Log a custom workout (e.g., Evening Jog)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="number"
          min="1"
          max="300"
          placeholder="Minutes"
          value={durationMin}
          onChange={(e) => setDurationMin(e.target.value)}
          required
        />
        <button type="submit" className="btn-primary">
          Add Log
        </button>
      </form>

      {logs.length === 0 ? (
        <p className="empty-state">
          No workouts logged yet. Add one above or pick from the catalog below.
        </p>
      ) : (
        <ul className="log-list">
          {logs.map((entry) => (
            <li key={entry.id} className={`log-item ${entry.completed ? "done" : ""}`}>
              <label className="log-label">
                <input
                  type="checkbox"
                  checked={entry.completed}
                  onChange={() => onToggleComplete(entry.id)}
                />
                <span>
                  <span className="log-title">{entry.title}</span>
                  <span className="log-meta">
                    {entry.durationMin} min · {entry.date}
                  </span>
                </span>
              </label>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => onDeleteLog(entry.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
