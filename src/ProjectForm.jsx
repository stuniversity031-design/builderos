import { useState } from 'react';
import { BLANK, CATEGORIES, HOSTING_PROVIDERS, PAYMENT_PROCESSORS, ENVIRONMENTS, PRIORITIES, STATUSES, uid, pct } from './data.js';
import { Field, Input, Select, Toggle } from './components.jsx';

function FormSection({ title, children }) {
  return (
    <div style={{ marginBottom:24 }}>
      <div style={{ fontSize:11, fontFamily:"'DM Mono',monospace", color:"var(--muted)", textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:14, paddingBottom:8, borderBottom:"1px solid var(--border)" }}>{title}</div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"12px 16px" }}>{children}</div>
    </div>
  );
}

export default function ProjectForm({ project, onSave, onClose, onDelete }) {
  const [form, setForm] = useState({ ...BLANK, ...project });
  const set = (key) => (val) => setForm(f => ({ ...f, [key]: val }));
  const isNew = !project.id;

  return (
    <div style={{ position:"fixed", inset:0, background:"#000C", zIndex:100, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background:"var(--surface)", border:"1px solid var(--border2)", borderRadius:"var(--radius-lg)", width:"100%", maxWidth:780, maxHeight:"90vh", overflow:"hidden", display:"flex", flexDirection:"column" }}>

        <div style={{ padding:"18px 24px", borderBottom:"1px solid var(--border)", display:"flex", justifyContent:"space-between", alignItems:"center", background:"var(--bg)" }}>
          <div>
            <div style={{ fontSize:18, fontWeight:700 }}>{isNew ? "New Project" : "Edit Project"}</div>
            <div style={{ fontSize:12, color:"var(--muted)", fontFamily:"'DM Mono',monospace" }}>Crestivo BuilderOS</div>
          </div>
          <div style={{ display:"flex", gap:8 }}>
            {!isNew && <button onClick={() => { if(window.confirm("Delete this project?")) onDelete(form.id); }} style={{ padding:"7px 14px", borderRadius:"var(--radius)", background:"var(--red)22", border:"1px solid var(--red)44", color:"var(--red)", fontSize:12, 
cursor:"pointer", fontFamily:"'Syne',sans-serif" }}>Delete</button>}
            <button onClick={onClose} style={{ padding:"7px 14px", borderRadius:"var(--radius)", background:"var(--surface2)", border:"1px solid var(--border2)", color:"var(--muted)", fontSize:12, cursor:"pointer", fontFamily:"'Syne',sans-serif" }}>Cancel</button>
            <button onClick={() => onSave({ ...form, id: form.id || uid() })} style={{ padding:"7px 16px", borderRadius:"var(--radius)", background:"var(--accent)", border:"none", color:"#fff", fontSize:12, fontWeight:700, cursor:"pointer", 
fontFamily:"'Syne',sans-serif" }}>Save Project</button>
          </div>
        </div>

        <div style={{ overflowY:"auto", padding:"20px 24px" }}>
          <FormSection title="Project Info">
            <Field label="Project Name" span={2}><Input value={form.name} onChange={set("name")} placeholder="My Awesome Project" /></Field>
            <Field label="Description" span={2}><Input value={form.description} onChange={set("description")} placeholder="Short description…" /></Field>
            <Field label="Category"><Select value={form.category} onChange={set("category")} options={CATEGORIES} /></Field>
            <Field label="Subcategory"><Input value={form.subcategory} onChange={set("subcategory")} placeholder="e.g. Real Estate" /></Field>
            <Field label="Project Type"><Input value={form.projectType} onChange={set("projectType")} placeholder="Product / Client…" /></Field>
            <Field label="Owner"><Input value={form.owner} onChange={set("owner")} placeholder="Me" /></Field>
            <Field label="Client Name"><Input value={form.client} onChange={set("client")} placeholder="Client name" /></Field>
            <Field label="Priority"><Select value={form.priority} onChange={set("priority")} options={PRIORITIES} /></Field>
            <Field label="Creation Date"><Input type="date" value={form.created} onChange={set("created")} /></Field>
            <Field label="Target Launch"><Input type="date" value={form.launch} onChange={set("launch")} /></Field>
            <Field label="Revenue Goal"><Input type="number" value={form.revenueGoal} onChange={set("revenueGoal")} placeholder="0" /></Field>
            <Field label="Tags" span={2}><Input value={form.tags} onChange={set("tags")} placeholder="saas,ai,client…" /></Field>
            <Field label="Notes" span={2}><textarea value={form.notes || ""} onChange={e => set("notes")(e.target.value)} placeholder="Additional notes…" style={{ background:"var(--surface2)", border:"1px solid var(--border2)", borderRadius:"var(--radius)", 
color:"var(--text)", padding:"8px 12px", fontSize:12, fontFamily:"'DM Mono',monospace", width:"100%", outline:"none", resize:"vertical", minHeight:72 }} /></Field>
          </FormSection>

          <FormSection title="Completion & Status">
            <Field label="Status"><Select value={form.status} onChange={set("status")} options={STATUSES.map(s => ({value:s.id, label:s.label}))} /></Field>
            <Field label="Completion %"><Input type="number" value={form.completion} onChange={v => set("completion")(pct(v))} placeholder="0–100" /></Field>
          </FormSection>

          <FormSection title="Development">
            <Field label="Local Files"><Toggle value={form.localFiles} onChange={set("localFiles")} label="Saved locally" /></Field>
            <Field label="Environment"><Select value={form.environment} onChange={set("environment")} options={ENVIRONMENTS} /></Field>
            <Field label="Repository Name"><Input value={form.repoName} onChange={set("repoName")} placeholder="my-repo" /></Field>
            <Field label="Branch"><Input value={form.branch} onChange={set("branch")} placeholder="main" /></Field>
            <Field label="Repository URL" span={2}><Input value={form.repoUrl} onChange={set("repoUrl")} placeholder="https://github.com/…" /></Field>
            <Field label="Latest Commit"><Input value={form.latestCommit} onChange={set("latestCommit")} placeholder="feat: …" /></Field>
            <Field label="Push Status"><Input value={form.pushStatus} onChange={set("pushStatus")} placeholder="Up to date" /></Field>
            <Field label="Deployment Status"><Input value={form.deploymentStatus} onChange={set("deploymentStatus")} placeholder="Success" /></Field>
            <Field label="Version"><Input value={form.version} onChange={set("version")} placeholder="1.0.0" /></Field>
          </FormSection>

          <FormSection title="Hosting & Deployment">
            <Field label="Hosting Provider"><Select value={form.hosting} onChange={set("hosting")} options={HOSTING_PROVIDERS} /></Field>
            <Field label="Deployment Health"><Input value={form.deploymentHealth} onChange={set("deploymentHealth")} placeholder="Healthy" /></Field>
            <Field label="Deployment URL" span={2}><Input value={form.deploymentUrl} onChange={set("deploymentUrl")} placeholder="https://…" /></Field>
            <Field label="Production URL" span={2}><Input value={form.productionUrl} onChange={set("productionUrl")} placeholder="https://…" /></Field>
            <Field label="Domain"><Input value={form.domainUrl} onChange={set("domainUrl")} placeholder="myapp.com" /></Field>
            <Field label="Last Deployment"><Input type="date" value={form.lastDeployment} onChange={set("lastDeployment")} /></Field>
          </FormSection>

          <FormSection title="Revenue">
            <Field label="Revenue Active"><Toggle value={form.revenueActive} onChange={set("revenueActive")} label="Generating revenue" /></Field>
            <Field label="Payment Processor"><Select value={form.paymentProcessor} onChange={set("paymentProcessor")} options={PAYMENT_PROCESSORS} /></Field>
            <Field label="Monthly Revenue ($)"><Input type="number" value={form.monthlyRevenue} onChange={set("monthlyRevenue")} placeholder="0" /></Field>
            <Field label="Annual Revenue ($)"><Input type="number" value={form.annualRevenue} onChange={set("annualRevenue")} placeholder="0" /></Field>
            <Field label="Client Value ($)"><Input type="number" value={form.clientValue} onChange={set("clientValue")} placeholder="0" /></Field>
            <Field label="Projected Revenue ($)"><Input type="number" value={form.projectedRevenue} onChange={set("projectedRevenue")} placeholder="0" /></Field>
            <Field label="Subscription Status"><Input value={form.subscriptionStatus} onChange={set("subscriptionStatus")} placeholder="Active" /></Field>
          </FormSection>
        </div>
      </div>
    </div>
  );
}
