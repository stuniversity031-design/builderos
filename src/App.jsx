import { useState } from 'react';
import Dashboard from './Dashboard.jsx';
import ProjectsView from './ProjectsView.jsx';
import ProjectDetail from './ProjectDetail.jsx';
import ProjectForm from './ProjectForm.jsx';
import { DEMO_PROJECTS, uid } from './data.js';

export default function App() {
  const [projects, setProjects] = useState(DEMO_PROJECTS);
  const [view, setView] = useState("dashboard");
  const [selected, setSelected] = useState(null);
  const [editing, setEditing] = useState(null);
  const [creating, setCreating] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const saveProject = (p) => {
    setProjects(ps => ps.find(x => x.id === p.id) ? ps.map(x => x.id === p.id ? p : x) : [...ps, p]);
    setCreating(false);
    setEditing(null);
  };

  const deleteProject = (id) => {
    setProjects(ps => ps.filter(p => p.id !== id));
    setCreating(false);
    setEditing(null);
    setSelected(null);
  };

  const NAV = [
    { id: "dashboard", label: "Dashboard", icon: "⬡" },
    { id: "projects", label: "Projects", icon: "◈" },
  ];

  return (
    <div style={{ display:"flex", height:"100vh", overflow:"hidden", background:"var(--bg)" }}>
      {/* Sidebar */}
      <div style={{ width: sidebarOpen ? 220 : 58, flexShrink:0, background:"var(--surface)", borderRight:"1px solid var(--border)", display:"flex", flexDirection:"column", transition:"width .2s", overflow:"hidden" }}>
        <div style={{ padding: sidebarOpen ? "20px 18px" : "20px 14px", borderBottom:"1px solid var(--border)", cursor:"pointer" }} onClick={() => setSidebarOpen(s => !s)}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:30, height:30, borderRadius:8, background:"linear-gradient(135deg,var(--accent),var(--green))", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:800, color:"#fff", flexShrink:0 }}>B</div>
            {sidebarOpen && <div>
              <div style={{ fontSize:13, fontWeight:800, letterSpacing:"-0.02em" }}>BuilderOS</div>
              <div style={{ fontSize:9, color:"var(--muted)", fontFamily:"'DM Mono',monospace", textTransform:"uppercase", letterSpacing:"0.1em" }}>Crestivo</div>
            </div>}
          </div>
        </div>

        <div style={{ padding:"12px 10px", flex:1 }}>
          {NAV.map(n => (
            <div key={n.id} onClick={() => setView(n.id)} style={{ display:"flex", alignItems:"center", gap:10, padding: sidebarOpen ? "9px 10px" : "9px 0", borderRadius:"var(--radius)", marginBottom:2, cursor:"pointer", background: view === n.id ? 
"var(--accent)18" : "transparent", color: view === n.id ? "var(--accent)" : "var(--muted)", justifyContent: sidebarOpen ? "flex-start" : "center", transition:"background .15s,color .15s" }}>
              <span style={{ fontSize:16, flexShrink:0 }}>{n.icon}</span>
              {sidebarOpen && <span style={{ fontSize:13, fontWeight:600 }}>{n.label}</span>}
            </div>
          ))}
        </div>

        <div style={{ padding:"12px 10px", borderTop:"1px solid var(--border)" }}>
          <button onClick={() => setCreating(true)} style={{ width:"100%", padding:"9px", borderRadius:"var(--radius)", background:"var(--accent)", border:"none", color:"#fff", fontSize:12, fontWeight:700, cursor:"pointer", display:"flex", alignItems:"center", 
justifyContent:"center", gap:6, fontFamily:"'Syne',sans-serif" }}>
            <span>+</span>{sidebarOpen && "New"}
          </button>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
        <div style={{ background:"var(--surface)", borderBottom:"1px solid var(--border)", padding:"14px 24px", display:"flex", justifyContent:"space-between", alignItems:"center", flexShrink:0 }}>
          <div>
            <div style={{ fontSize:20, fontWeight:800, letterSpacing:"-0.02em" }}>{view === "dashboard" ? "Command Center" : "All Projects"}</div>
            <div style={{ fontSize:11, color:"var(--muted)", fontFamily:"'DM Mono',monospace" }}>{projects.length} projects · {new Date().toLocaleDateString("en-US", {weekday:"long", month:"long", day:"numeric"})}</div>
          </div>
          <button onClick={() => setCreating(true)} style={{ padding:"8px 16px", borderRadius:"var(--radius)", background:"var(--accent)", border:"none", color:"#fff", fontSize:12, fontWeight:700, cursor:"pointer", fontFamily:"'Syne',sans-serif" }}>+ New 
Project</button>
        </div>

        <div style={{ flex:1, overflowY:"auto", padding:24 }}>
          {view === "dashboard" ? (
            <Dashboard projects={projects} />
          ) : (
            <ProjectsView projects={projects} onSelectProject={p => setSelected(p)} />
          )}
        </div>
      </div>

      {selected && !editing && (
        <ProjectDetail project={selected} onEdit={() => setEditing(selected)} onClose={() => setSelected(null)} />
      )}

      {(editing || creating) && (
        <ProjectForm
          project={editing || { id: "" }}
          onSave={saveProject}
          onClose={() => { setEditing(null); setCreating(false); }}
          onDelete={deleteProject}
        />
      )}
    </div>
  );
}
