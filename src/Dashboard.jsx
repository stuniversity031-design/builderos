import { statusColor, statusLabel, fmtMoney, fmtDate, ringColor } from './data.js';
import { StatCard, ProgressRing } from './components.jsx';

export default function Dashboard({ projects }) {
  const live        = projects.filter(p => ["live","revenue","deployed","domain"].includes(p.status)).length;
  const inProgress  = projects.filter(p => ["building","testing","planning"].includes(p.status)).length;
  const broken      = projects.filter(p => p.status === "broken").length;
  const notStarted  = projects.filter(p => p.status === "idea").length;
  const genRev      = projects.filter(p => p.revenueActive).length;
  const readyToLaunch = projects.filter(p => p.completion >= 90 && !["live","revenue"].includes(p.status)).length;
  const avgCompletion = projects.length ? Math.round(projects.reduce((a, p) => a + p.completion, 0) / projects.length) : 0;
  const totalMRR = projects.reduce((a, p) => a + (p.revenueActive ? (p.monthlyRevenue || 0) : 0), 0);
  const totalARR = projects.reduce((a, p) => a + (p.revenueActive ? (p.annualRevenue || 0) : 0), 0);

  const breakdownStatuses = ["live","building","testing","planning","idea","broken"];

  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(155px,1fr))", gap:12, marginBottom:24 }}>
        <StatCard label="Total Projects" value={projects.length} accent="var(--accent)" />
        <StatCard label="Live" value={live} accent="var(--green)" />
        <StatCard label="In Progress" value={inProgress} accent="var(--yellow)" />
        <StatCard label="Broken" value={broken} accent="var(--red)" />
        <StatCard label="Not Started" value={notStarted} accent="var(--muted)" />
        <StatCard label="Generating Revenue" value={genRev} accent="var(--green)" />
        <StatCard label="Ready To Launch" value={readyToLaunch} accent="var(--blue)" />
        <StatCard label="Avg Completion" value={`${avgCompletion}%`} accent={ringColor(avgCompletion)} />
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:24 }}>
        <div style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:"var(--radius-lg)", padding:20 }}>
          <div style={{ fontSize:11, color:"var(--muted)", fontFamily:"'DM Mono',monospace", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:12 }}>Monthly Recurring Revenue</div>
          <div style={{ fontSize:32, fontWeight:800, color:"var(--green)" }}>{fmtMoney(totalMRR)}</div>
          <div style={{ fontSize:12, color:"var(--muted)", fontFamily:"'DM Mono',monospace", marginTop:4 }}>
            {fmtMoney(totalARR)} ARR across {genRev} project{genRev !== 1 ? "s" : ""}
          </div>
        </div>
        <div style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:"var(--radius-lg)", padding:20 }}>
          <div style={{ fontSize:11, color:"var(--muted)", fontFamily:"'DM Mono',monospace", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:10 }}>Status Breakdown</div>
          {breakdownStatuses.map(s => {
            const count = projects.filter(p => p.status === s).length;
            return (
              <div key={s} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
                <div style={{ width:7, height:7, borderRadius:"50%", background: statusColor(s), flexShrink:0 }} />
                <div style={{ flex:1, height:4, background:"var(--border)", borderRadius:2, overflow:"hidden" }}>
                  <div style={{ width:`${projects.length ? (count/projects.length)*100 : 0}%`, height:"100%", background: statusColor(s), borderRadius:2, transition:"width .4s" }} />
                </div>
                <span style={{ fontSize:11, color:"var(--muted)", fontFamily:"'DM Mono',monospace", minWidth:130 }}>
                  {statusLabel(s)} ({count})
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:"var(--radius-lg)", padding:20 }}>
        <div style={{ fontSize:11, color:"var(--muted)", fontFamily:"'DM Mono',monospace", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:12 }}>Recent Activity</div>
        {[...projects].sort((a, b) => new Date(b.created) - new Date(a.created)).slice(0, 6).map(p => (
          <div key={p.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"8px 0", borderBottom:"1px solid var(--border)" }}>
            <div style={{ width:6, height:6, borderRadius:"50%", background: statusColor(p.status), flexShrink:0 }} />
            <div style={{ flex:1, minWidth:0 }}>
              <span style={{ fontSize:13, fontWeight:600 }}>{p.name}</span>
              <span style={{ fontSize:11, color:"var(--muted)", fontFamily:"'DM Mono',monospace", marginLeft:8 }}>{p.latestCommit || "No commits yet"}</span>
            </div>
            <span style={{ fontSize:11, color:"var(--muted)", fontFamily:"'DM Mono',monospace", flexShrink:0 }}>{fmtDate(p.created)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
