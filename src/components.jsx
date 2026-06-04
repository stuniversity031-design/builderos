import { ringColor, statusColor, statusLabel, fmtMoney, fmtDate, pct } from './data.js';

export function ProgressRing({ value, size = 56, stroke = 5 }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (value / 100) * circ;
  const color = ringColor(value);
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)", flexShrink: 0 }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#25252F" strokeWidth={stroke} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={`${dash} ${circ - dash}`} strokeLinecap="round"
        style={{ transition: "stroke-dasharray 0.6s cubic-bezier(.4,0,.2,1)" }} />
      <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle"
        style={{ transform:"rotate(90deg)", transformOrigin:"center", fill: color, fontSize: size < 48 ? 9 : 11, fontFamily: "'DM Mono', monospace", fontWeight: 500 }}>
        {value}%
      </text>
    </svg>
  );
}

export function Badge({ color, label }) {
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:5, padding:"2px 9px", borderRadius:999, background:`${color}18`, border:`1px solid ${color}40`, color, fontSize:11, fontFamily:"'DM Mono',monospace", whiteSpace:"nowrap" }}>
      <span style={{ width:5, height:5, borderRadius:"50%", background:color, flexShrink:0 }} />
      {label}
    </span>
  );
}

export function StatCard({ label, value, sub, accent }) {
  return (
    <div style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:"var(--radius-lg)", padding:"18px 20px", display:"flex", flexDirection:"column", gap:4, position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:0, left:0, width:3, height:"100%", background: accent || "var(--accent)", borderRadius:"4px 0 0 4px" }} />
      <span style={{ fontSize:11, color:"var(--muted)", fontFamily:"'DM Mono',monospace", textTransform:"uppercase", letterSpacing:"0.08em" }}>{label}</span>
      <span style={{ fontSize:26, fontWeight:700, lineHeight:1 }}>{value}</span>
      {sub && <span style={{ fontSize:11, color:"var(--muted)", fontFamily:"'DM Mono',monospace" }}>{sub}</span>}
    </div>
  );
}

export function Field({ label, children, span }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:6, gridColumn: span ? `span ${span}` : undefined }}>
      <label style={{ fontSize:11, color:"var(--muted)", fontFamily:"'DM Mono',monospace", textTransform:"uppercase", letterSpacing:"0.07em" }}>{label}</label>
      {children}
    </div>
  );
}

const baseInp = {
  background:"var(--surface2)", border:"1px solid var(--border2)", borderRadius:"var(--radius)", color:"var(--text)", padding:"8px 12px", fontSize:13, fontFamily:"'Syne',sans-serif", width:"100%", outline:"none", transition:"border-color .15s"
};

export function Input({ value, onChange, type="text", placeholder="" }) {
  return (
    <input type={type} value={value ?? ""} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={baseInp}
      onFocus={e => e.target.style.borderColor = "var(--accent)"}
      onBlur={e => e.target.style.borderColor = "var(--border2)"} />
  );
}

export function Select({ value, onChange, options }) {
  return (
    <select value={value ?? ""} onChange={e => onChange(e.target.value)}
      style={{ ...baseInp, appearance:"none", cursor:"pointer", backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%237070A0' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`, 
backgroundRepeat:"no-repeat", backgroundPosition:"right 10px center" }}>
      {options.map(o => (
        <option key={typeof o === "string" ? o : o.value} value={typeof o === "string" ? o : o.value}>
          {typeof o === "string" ? o : o.label}
        </option>
      ))}
    </select>
  );
}

export function Toggle({ value, onChange, label }) {
  return (
    <label style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer", fontSize:13 }}>
      <div onClick={() => onChange(!value)} style={{ width:36, height:20, borderRadius:10, background: value ? "var(--accent)" : "var(--border2)", position:"relative", transition:"background .2s", flexShrink:0, cursor:"pointer" }}>
        <div style={{ position:"absolute", top:2, left: value ? 18 : 2, width:16, height:16, borderRadius:"50%", background:"#fff", transition:"left .2s", boxShadow:"0 1px 4px #0006" }} />
      </div>
      {label}
    </label>
  );
}

export function ProjectCard({ project, onClick }) {
  const sc = statusColor(project.status);
  return (
    <div onClick={onClick} style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:"var(--radius-lg)", padding:20, cursor:"pointer", transition:"border-color .2s, transform .15s", position:"relative", overflow:"hidden" }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = sc; e.currentTarget.style.transform = "translateY(-2px)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = ""; }}>
      <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:`linear-gradient(90deg, ${sc}, transparent)` }} />
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:12, marginBottom:10 }}>
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ fontSize:15, fontWeight:700, marginBottom:2, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{project.name}</div>
          <div style={{ fontSize:12, color:"var(--muted)", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{project.description}</div>
        </div>
        <ProgressRing value={project.completion} size={50} stroke={4} />
      </div>
      <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:12 }}>
        <Badge color={sc} label={statusLabel(project.status)} />
        <Badge color="var(--muted)" label={project.category} />
        {project.priority === "Critical" && <Badge color="var(--red)" label="Critical" />}
        {project.priority === "High" && <Badge color="var(--orange)" label="High Priority" />}
      </div>
      <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:"var(--muted)", fontFamily:"'DM Mono',monospace" }}>
        <span>{project.revenueActive ? <span style={{ color:"var(--green)" }}>💰 {fmtMoney(project.monthlyRevenue)}/mo</span> : fmtDate(project.launch) !== "—" ? `Launch: ${fmtDate(project.launch)}` : "No launch date"}</span>
        <span>{project.environment}</span>
      </div>
    </div>
  );
}
