import { statusColor, statusLabel, fmtMoney, fmtDate } from './data.js';
import { Badge, ProgressRing } from './components.jsx';

export default function ProjectDetail({ project, onEdit, onClose }) {
  if (!project) return null;
  const sc = statusColor(project.status);

  const Row = ({ label, value, accent }) => value ? (
    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"7px 0", borderBottom:"1px solid var(--border)" }}>
      <span style={{ fontSize:11, color:"var(--muted)", fontFamily:"'DM Mono',monospace", textTransform:"uppercase", letterSpacing:"0.06em" }}>{label}</span>
      <span style={{ fontSize:12, color: accent || "var(--text)", fontFamily:"'DM Mono',monospace", fontWeight:500 }}>{value}</span>
    </div>
  ) : null;

  const Section = ({ title, children }) => (
    <div style={{ marginBottom:16 }}>
      <div style={{ fontSize:10, color:"var(--muted)", fontFamily:"'DM Mono',monospace", textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:8 }}>{title}</div>
      {children}
    </div>
  );

  return (
    <div style={{ position:"fixed", inset:0, background:"#000A", zIndex:90, display:"flex", justifyContent:"flex-end" }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background:"var(--surface)", width:"100%", maxWidth:460, height:"100%", overflowY:"auto", borderLeft:"1px solid var(--border2)", display:"flex", flexDirection:"column" }}>

        <div style={{ position:"sticky", top:0, background:"var(--bg)", borderBottom:"1px solid var(--border)", padding:"16px 20px", display:"flex", justifyContent:"space-between", alignItems:"center", zIndex:10 }}>
          <div>
            <div style={{ fontSize:16, fontWeight:700 }}>{project.name}</div>
            <div style={{ fontSize:11, color:"var(--muted)", fontFamily:"'DM Mono',monospace" }}>{project.category}</div>
          </div>
          <div style={{ display:"flex", gap:8 }}>
            <button onClick={onEdit} style={{ padding:"6px 14px", borderRadius:"var(--radius)", background:"var(--accent)", border:"none", color:"#fff", fontSize:12, fontWeight:700, fontFamily:"'Syne',sans-serif", cursor:"pointer" }}>Edit</button>
            <button onClick={onClose} style={{ padding:"6px 12px", borderRadius:"var(--radius)", background:"var(--surface2)", border:"1px solid var(--border2)", color:"var(--muted)", fontSize:12, cursor:"pointer" }}>✕</button>
          </div>
        </div>

        <div style={{ padding:20, flex:1 }}>
          <div style={{ background:"var(--surface2)", borderRadius:"var(--radius-lg)", padding:20, marginBottom:20, border:"1px solid var(--border)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
              <ProgressRing value={project.completion} size={72} stroke={6} />
              <div style={{ textAlign:"right" }}>
                <Badge color={sc} label={statusLabel(project.status)} />
                <div style={{ marginTop:6 }}><Badge color="var(--muted)" label={`${project.priority} Priority`} /></div>
              </div>
            </div>
            <div style={{ fontSize:12, color:"var(--muted)", lineHeight:1.6 }}>{project.description}</div>
            {project.tags && (
              <div style={{ marginTop:10, display:"flex", flexWrap:"wrap", gap:4 }}>
                {project.tags.split(",").map(t => t.trim()).filter(Boolean).map(t => (
                  <span key={t} style={{ fontSize:10, padding:"2px 8px", borderRadius:999, background:"var(--border)", color:"var(--muted)", fontFamily:"'DM Mono',monospace" }}>#{t}</span>
                ))}
              </div>
            )}
          </div>

          {project.revenueActive && (
            <div style={{ background:"#22D3A015", border:"1px solid #22D3A040", borderRadius:"var(--radius-lg)", padding:"14px 16px", marginBottom:20, display:"flex", justifyContent:"space-between" }}>
              <div>
                <div style={{ fontSize:10, color:"var(--green)", fontFamily:"'DM Mono',monospace", textTransform:"uppercase", letterSpacing:"0.1em" }}>Monthly Revenue</div>
                <div style={{ fontSize:22, fontWeight:700, color:"var(--green)" }}>{fmtMoney(project.monthlyRevenue)}</div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:10, color:"var(--green)", fontFamily:"'DM Mono',monospace", textTransform:"uppercase", letterSpacing:"0.1em" }}>Annual</div>
                <div style={{ fontSize:22, fontWeight:700, color:"var(--green)" }}>{fmtMoney(project.annualRevenue)}</div>
              </div>
            </div>
          )}

          <Section title="Project Info">
            <Row label="Owner" value={project.owner} />
            <Row label="Client" value={project.client} />
            <Row label="Created" value={fmtDate(project.created)} />
            <Row label="Launch Target" value={fmtDate(project.launch)} />
            <Row label="Revenue Goal" value={fmtMoney(project.revenueGoal)} />
            <Row label="Environment" value={project.environment} />
          </Section>

          <Section title="Development">
            <Row label="Repository" value={project.repoName} />
            <Row label="Branch" value={project.branch} />
            <Row label="Version" value={project.version} />
            <Row label="Latest Commit" value={project.latestCommit} />
            <Row label="Push Status" value={project.pushStatus} accent={project.pushStatus === "Up to date" ? "var(--green)" : "var(--yellow)"} />
            <Row label="Deployment" value={project.deploymentStatus} accent={project.deploymentStatus === "Success" ? "var(--green)" : "var(--yellow)"} />
          </Section>

          <Section title="Hosting">
            <Row label="Provider" value={project.hosting} />
            <Row label="Health" value={project.deploymentHealth} accent={project.deploymentHealth === "Healthy" ? "var(--green)" : project.deploymentHealth === "Warning" ? "var(--yellow)" : "var(--muted)"} />
            <Row label="Domain" value={project.domainUrl} />
            <Row label="Production URL" value={project.productionUrl} />
            <Row label="Last Deployed" value={fmtDate(project.lastDeployment)} />
          </Section>

          {!project.revenueActive && (
            <Section title="Revenue">
              <Row label="Projected" value={fmtMoney(project.projectedRevenue)} />
              <Row label="Client Value" value={fmtMoney(project.clientValue)} />
              <Row label="Payment Processor" value={project.paymentProcessor} />
            </Section>
          )}

          {project.notes && (
            <div style={{ background:"var(--surface2)", border:"1px solid var(--border)", borderRadius:"var(--radius)", padding:14 }}>
              <div style={{ fontSize:10, color:"var(--muted)", fontFamily:"'DM Mono',monospace", textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:6 }}>Notes</div>
              <div style={{ fontSize:12, color:"var(--text)", lineHeight:1.6, fontFamily:"'DM Mono',monospace" }}>{project.notes}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
