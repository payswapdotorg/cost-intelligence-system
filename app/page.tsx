const NORTH_STAR =
  "Given the scope, specifications, quantity, location, deadline, available resources, historical performance and current market prices — what is the best way to execute this job, what will it actually cost us, and what is the lowest price we can confidently offer without violating our profitability and quality requirements?";

type ModuleSpec = {
  name: string;
  wave: number;
  summary: string;
};

const MODULES: ModuleSpec[] = [
  { name: "Dashboard", wave: 3, summary: "Cross-system KPIs: components, prices, approvals, profitability, learning activity." },
  { name: "Component Library", wave: 2, summary: "Atomic, composite and task components with pricing history and dependencies." },
  { name: "Recipe Library", wave: 2, summary: "Parameterized recipes, nested dependencies, alternative methods, version control." },
  { name: "Method Intelligence", wave: 4, summary: "Manual vs mechanical vs hybrid comparison, feasibility filtering, break-even quantities." },
  { name: "Research Centre", wave: 5, summary: "Sourced research tasks, findings, method proposals and trials." },
  { name: "Price Intelligence", wave: 3, summary: "Price observations, evolution, contextual pricing, staleness and anomaly alerts." },
  { name: "BOQ Studio", wave: 6, summary: "AI-assisted BOQ generation from natural language and documents, editing and exports." },
  { name: "Data Centre", wave: 1, summary: "Historical document ingestion, extraction review and source traceability." },
  { name: "Project Performance", wave: 7, summary: "Actual expenditure and productivity capture, estimate vs actual learning loop." },
  { name: "Profitability & Negotiation", wave: 4, summary: "Break-even, minimum acceptable bid, margin scenarios, negotiation simulator." },
  { name: "Change Management", wave: 2, summary: "Unified approval queue for components, recipes, prices and commercial rules." },
  { name: "Administration", wave: 8, summary: "Users, roles, tax profiles, commercial profiles, audit log." },
];

export default function Home() {
  return (
    <main className="container">
      <section className="hero">
        <h1>Cost &amp; Commercial Intelligence System</h1>
        <p className="lead">
          An AI-powered estimating, method optimization and commercial
          intelligence platform that turns historical quotations, BOQs and
          project records into a continuously improving institutional memory.
        </p>
        <blockquote className="north-star">
          <span className="north-star-label">The north star</span>
          {NORTH_STAR}
        </blockquote>
      </section>

      <section>
        <h2>Application modules</h2>
        <p className="muted">
          Wave 0 scaffold — the repository, architecture and stack are locked.
          Screens are delivered wave by wave per
          docs/IMPLEMENTATION_ROADMAP.md; every capability ships with working
          backend logic, persistent data and automated tests.
        </p>
        <div className="module-grid">
          {MODULES.map((m) => (
            <article key={m.name} className="module-card">
              <div className="module-head">
                <h3>{m.name}</h3>
                <span className="badge">Planned — Wave {m.wave}</span>
              </div>
              <p>{m.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
