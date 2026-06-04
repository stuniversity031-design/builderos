import React, { useState } from 'react';
import { ProjectCard } from './components.jsx';
import { STATUSES, CATEGORIES } from './data.js';

export default function ProjectsView({ projects, onSelectProject }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("name");

  const filtered = projects
    .filter(p => filter === "all" || p.status === filter || p.category === filter)
    .filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()) || p.tags.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => 
      sort === "name" ? a.name.localeCompare(b.name) :
      sort === "completion" ? b.completion - a.completion :
      sort === "revenue" ? (b.monthlyRevenue || 0) - (a.monthlyRevenue || 0) :
      new Date(b.created) - new Date(a.created)
    );

  const FILTERS = [
    { id:"all", label:"All Projects" },
    { id:"live", label:"Live" },
    { id:"building", label:"Building" },
    { id:"revenue", label:"Revenue" },
    { id:"broken", label:"Broken" },
    { id:"idea", label:"Ideas" },
  ];

  return (
    <div>
      <div style={{ display:"flex", gap:8, marginBottom:16, flexWrap:"wrap" }}>
        {FILTERS.map(f => (
          <button key={f.id} onClick={() => setFilter(f.id)}
            style={{ padding:"5px 14px", borderRadius:999, border: filter === f.id ? "1px solid var(--accent)" : "1px solid var(--border2)",
              background: filter === f.id ? "var(--accent)22" : "transparent", color: filter === f.id ? "var(--accent)" : "var(--muted)",
              fontSize:12, cursor:"pointer", whiteSpace:"nowrap", fontFamily:"'Syne',sans-serif", fontWeight:500, transition:"all .15s" }}>
            {f.label}
          </button>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:14 }}>
        {filtered.map(p => (
          <ProjectCard key={p.id} project={p} onClick={() => onSelectProject(p)} />
        ))}
        {filtered.length === 0 && (
          <div style={{ gridColumn:"1/-1", textAlign:"center", padding:60, color:"var(--muted)", fontFamily:"'DM Mono',monospace" }}>
            No projects match your filter.
          </div>
        )}
      </div>
    </div>
  );
}
