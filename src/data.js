export const STATUSES = [
  { id: "idea",        label: "Idea",                color: "#7070A0" },
  { id: "planning",    label: "Planning",             color: "#38B2FF" },
  { id: "building",    label: "Building",             color: "#F5C842" },
  { id: "testing",     label: "Testing",              color: "#FF8C42" },
  { id: "local",       label: "Local Only",           color: "#A78BFA" },
  { id: "github",      label: "GitHub Connected",     color: "#7B5CFA" },
  { id: "pushed",      label: "Pushed to GitHub",     color: "#7B5CFA" },
  { id: "vercel",      label: "Vercel Connected",     color: "#38B2FF" },
  { id: "deployed",    label: "Deployed",             color: "#22D3A0" },
  { id: "domain",      label: "Domain Connected",     color: "#22D3A0" },
  { id: "live",        label: "Live",                 color: "#22D3A0" },
  { id: "revenue",     label: "Generating Revenue",   color: "#22D3A0" },
  { id: "maintenance", label: "Maintenance Mode",     color: "#F5C842" },
  { id: "archived",    label: "Archived",             color: "#7070A0" },
  { id: "broken",      label: "Broken",               color: "#F05060" },
];

export const CATEGORIES = [
  "AI Agent","Artifact","Static Website","SaaS","Mobile App","Automation",
  "Client Project","Internal Tool","Business","Content Asset","Landing Page",
  "Marketplace","Ecommerce","API","CRM","Dashboard","Portfolio","Other","Custom"
];

export const HOSTING_PROVIDERS = ["Vercel","Netlify","Railway","Render","AWS","Cloudflare","Digital Ocean","Custom"];
export const PAYMENT_PROCESSORS = ["Stripe","PayPal","LemonSqueezy","Gumroad","Square","Other"];
export const ENVIRONMENTS = ["Development","Staging","Production"];
export const PRIORITIES = ["Low","Medium","High","Critical"];

export const uid = () => Math.random().toString(36).slice(2, 9);
export const pct = (v) => Math.max(0, Math.min(100, parseInt(v) || 0));
export const fmtMoney = (v) => v ? `$${Number(v).toLocaleString()}` : "—";
export const fmtDate = (d) => d ? new Date(d).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}) : "—";
export const statusColor = (id) => STATUSES.find(s => s.id === id)?.color || "#7070A0";
export const statusLabel = (id) => STATUSES.find(s => s.id === id)?.label || id;
export const ringColor = (v) => v <= 25 ? "#F05060" : v <= 75 ? "#F5C842" : "#22D3A0";

export const BLANK = {
  id:"", name:"", description:"", category:"SaaS", subcategory:"",
  projectType:"", owner:"Me", client:"",
  created: new Date().toISOString().slice(0,10),
  launch:"", revenueGoal:0, notes:"", tags:"", priority:"Medium",
  completion:0, status:"idea", localFiles:false,
  repoName:"", repoUrl:"", branch:"main", latestCommit:"",
  pushStatus:"", deploymentStatus:"", version:"", environment:"Development",
  hosting:"Vercel", deploymentUrl:"", productionUrl:"", domainUrl:"",
  lastDeployment:"", deploymentHealth:"",
  revenueActive:false, monthlyRevenue:0, annualRevenue:0,
  clientValue:0, projectedRevenue:0, paymentProcessor:"Stripe", subscriptionStatus:""
};

export const DEMO_PROJECTS = [
  { id: "p1", name: "NexusAI Agent", description: "Multi-modal AI agent", category: "AI Agent", subcategory: "", projectType: "Product", owner: "Me", client: "", created: 
"2025-01-10", launch: "2025-03-01", revenueGoal: 10000, notes: "", tags: "ai", priority: "High", completion: 82, status: "deployed", localFiles: true, repoName: "nexus-ai", 
repoUrl: "", branch: "main", latestCommit: "feat: routing", pushStatus: "Up to date", deploymentStatus: "Success", version: "1.4.2", environment: "Production", hosting: 
"Vercel", deploymentUrl: "", productionUrl: "", domainUrl: "nexusai.io", lastDeployment: "2025-03-18", deploymentHealth: "Healthy", revenueActive: true, monthlyRevenue: 
3200, annualRevenue: 38400, clientValue: 0, projectedRevenue: 12000, paymentProcessor: "Stripe", subscriptionStatus: "Active" },
  { id: "p2", name: "CreatorFlow SaaS", description: "Content scheduling", category: "SaaS", subcategory: "", projectType: "Product", owner: "Me", client: "", created: 
"2024-11-20", launch: "2025-02-14", revenueGoal: 25000, notes: "", tags: "saas", priority: "Critical", completion: 65, status: "building", localFiles: true, repoName: 
"creatorflow", repoUrl: "", branch: "dev", latestCommit: "wip", pushStatus: "Behind", deploymentStatus: "Pending", version: "0.9.1", environment: "Staging", hosting: 
"Railway", deploymentUrl: "", productionUrl: "", domainUrl: "creatorflow.app", lastDeployment: "2025-03-10", deploymentHealth: "Warning", revenueActive: false, 
monthlyRevenue: 0, annualRevenue: 0, clientValue: 0, projectedRevenue: 25000, paymentProcessor: "Stripe", subscriptionStatus: "Inactive" },
  { id: "p3", name: "Apex Real Estate CRM", description: "Real estate CRM", category: "Client Project", subcategory: "Real Estate", projectType: "Client Work", owner: "Me", 
client: "Apex Realty", created: "2025-02-01", launch: "2025-04-30", revenueGoal: 8000, notes: "", tags: "crm", priority: "High", completion: 45, status: "building", 
localFiles: true, repoName: "apex-crm", repoUrl: "", branch: "main", latestCommit: "feat", pushStatus: "Up to date", deploymentStatus: "Not Deployed", version: "0.3.0", 
environment: "Development", hosting: "Custom", deploymentUrl: "", productionUrl: "", domainUrl: "", lastDeployment: "", deploymentHealth: "N/A", revenueActive: false, 
monthlyRevenue: 0, annualRevenue: 0, clientValue: 8000, projectedRevenue: 8000, paymentProcessor: "Stripe", subscriptionStatus: "Active" },
];
