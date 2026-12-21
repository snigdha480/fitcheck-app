import { useMemo, useState } from "react";
import { CATEGORIES } from "../data/workoutsData";

export default function WorkoutCatalog({ workouts, onAddToLog }) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return workouts.filter((w) => {
      const matchesCategory = category === "All" || w.category === category;
      const matchesQuery =
        !q ||
        w.title.toLowerCase().includes(q) ||
        w.steps.toLowerCase().includes(q) ||
        w.level.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [workouts, category, search]);

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>Workout Catalog</h2>
          <p className="muted">Browse routines and add them straight to today&apos;s log.</p>
        </div>
        <input
          type="text"
          className="search-input"
          placeholder="Search workouts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="pill-row">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`pill ${category === cat ? "active" : ""}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="empty-state">No workouts match your search.</p>
      ) : (
        <div className="workout-grid">
          {filtered.map((w) => (
            <article key={w.id} className="workout-card">
              <div className="card-top">
                <span className="tag">{w.category}</span>
                <span className="meta">
                  {w.durationMin} min · {w.level}
                </span>
              </div>
              <h3>{w.title}</h3>
              <p className="steps">{w.steps}</p>
              <button
                type="button"
                className="btn-secondary full-width"
                onClick={() => onAddToLog(w)}
              >
                + Add to Today&apos;s Log
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
