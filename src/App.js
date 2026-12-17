import React from "react";
import "./App.css";

const systems = [
  {
    index: "01",
    title: "RemanejaSUS & Nova PPI Capixaba",
    domain: "Public healthcare planning",
    problem:
      "Allocating service quotas and financial ceilings across 78 municipalities depended on fragmented spreadsheets and slow manual reconciliation.",
    system:
      "A unified ETL and workflow architecture that turned the PPI into a living, auditable planning process with real-time decision dashboards.",
    outcome:
      "A single source of truth for regional governance, with faster and more transparent reallocation decisions.",
    stack: ["R", "ETL", "AppSheet", "Google Data Studio"],
    href: "https://solvethis.qzz.io/remanejasus.html",
    linkLabel: "Read the case study",
  },
  {
    index: "02",
    title: "SIGTAP Procedures Panel 2.0",
    domain: "Operational contingency",
    problem:
      "When the federal SIGTAP platform slows down or goes offline, procedure validation and administrative workflows can stop with it.",
    system:
      "A fast, independent procedures panel with structured filters for registration instruments, ICD-10, occupation, habilitation, bed type and operational rules.",
    outcome:
      "A practical fallback that keeps specialized teams working without waiting for a centralized external system to recover.",
    stack: ["Python", "Flask", "Data synchronization", "UX for operations"],
    href: "https://sigtap.solvethis.qzz.io/",
    linkLabel: "Open the live panel",
  },
  {
    index: "03",
    title: "Generative Media Operations Platform",
    domain: "AI workflow orchestration",
    problem:
      "Thousands of personalized video jobs had to be coordinated across generative AI APIs with different rate limits, costs and failure modes.",
    system:
      "A master-satellite orchestration platform using Google Sheets, asynchronous queues, intelligent throttling, webhooks and isolated error routing.",
    outcome:
      "Concurrent multinational campaigns across three continents, with operational visibility and no dedicated infrastructure cost.",
    stack: ["Google Sheets", "Apps Script", "Webhooks", "HeyGen", "ElevenLabs"],
    href: "https://solvethis.qzz.io/programmatic-media-pipeline.html",
    linkLabel: "Read the case study",
  },
  {
    index: "04",
    title: "Financial & Market Data Pipelines",
    domain: "Personal automation systems",
    problem:
      "Market indicators, exchange rates, commodities, inflation and interest-rate data are scattered across sources and formats.",
    system:
      "Automated pipelines that extract, normalize and publish financial data into dashboards and lightweight services for continuous analysis.",
    outcome:
      "Repeatable, low-maintenance visibility instead of one-off spreadsheets rebuilt by hand.",
    stack: ["Python", "yfinance", "Supabase", "Apps Script", "Data Studio"],
    href: "https://github.com/GilesAlonso",
    linkLabel: "Explore on GitHub",
  },
];

const capabilities = [
  {
    title: "Systems architecture",
    text: "Mapping how work actually happens, then redesigning the flow of data, decisions and responsibilities around it.",
  },
  {
    title: "Automation & ETL",
    text: "Pipelines that extract, clean, reconcile and distribute data from legacy systems, spreadsheets and APIs.",
  },
  {
    title: "Operational tools",
    text: "Focused internal applications and dashboards that replace manual workarounds without forcing teams into heavy platforms.",
  },
  {
    title: "Resilient workflows",
    text: "Fallbacks, queues, validation and error routing designed for the day an external dependency fails.",
  },
];

const principles = [
  "Understand the operation before choosing the technology.",
  "Prefer boring, maintainable systems over impressive complexity.",
  "Make the state of the work visible to the people responsible for it.",
  "Automate the repetitive parts; keep human judgment where it matters.",
];

function App() {
  return (
    <div className="site">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Giles Alonso, home">
          <span className="brand-mark">GA</span>
          <span>Giles Alonso</span>
        </a>
        <nav aria-label="Primary">
          <a href="#systems">Systems</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#about">About</a>
          <a className="nav-cta" href="https://solvethis.qzz.io/">
            SolveThis
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <p className="eyebrow">Systems Architect · Automation Engineer</p>
          <h1>I build systems that remove operational friction.</h1>
          <p className="hero-copy">
            I help organizations replace fragmented spreadsheets, manual
            reconciliation and disconnected tools with reliable workflows,
            automation and decision-support systems.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#systems">
              View selected systems
            </a>
            <a className="button button-secondary" href="mailto:admin@solvethis.qzz.io">
              Discuss your operations
            </a>
          </div>
          <dl className="proof-strip" aria-label="Areas of experience">
            <div>
              <dt>78</dt>
              <dd>municipalities in one planning system</dd>
            </div>
            <div>
              <dt>3</dt>
              <dd>continents in one media operation</dd>
            </div>
            <div>
              <dt>24/7</dt>
              <dd>fallback mindset for critical workflows</dd>
            </div>
          </dl>
        </section>

        <section className="section" id="systems">
          <div className="section-heading">
            <p className="eyebrow">Selected systems</p>
            <h2>Problem, system, outcome.</h2>
            <p>
              Not a gallery of tools. Each project starts with an operational
              bottleneck and ends with a system people can actually run.
            </p>
          </div>

          <div className="system-list">
            {systems.map((system) => (
              <article className="system-card" key={system.title}>
                <div className="system-meta">
                  <span>{system.index}</span>
                  <span>{system.domain}</span>
                </div>
                <h3>{system.title}</h3>
                <div className="system-grid">
                  <div>
                    <h4>Problem</h4>
                    <p>{system.problem}</p>
                  </div>
                  <div>
                    <h4>System</h4>
                    <p>{system.system}</p>
                  </div>
                  <div>
                    <h4>Outcome</h4>
                    <p>{system.outcome}</p>
                  </div>
                </div>
                <div className="system-footer">
                  <ul className="tags" aria-label={`Stack for ${system.title}`}>
                    {system.stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <a href={system.href} target="_blank" rel="noreferrer">
                    {system.linkLabel} <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-dark" id="capabilities">
          <div className="section-heading">
            <p className="eyebrow">Capabilities</p>
            <h2>Good systems disappear into the background.</h2>
            <p>
              Technology should absorb complexity, not add another layer of it.
              My work sits between operations, data and software.
            </p>
          </div>
          <div className="capability-grid">
            {capabilities.map((capability) => (
              <article key={capability.title}>
                <h3>{capability.title}</h3>
                <p>{capability.text}</p>
              </article>
            ))}
          </div>
          <p className="stack-line">
            Python · R · SQL · JavaScript · Google Apps Script · Google Sheets ·
            AppSheet · Data Studio · Supabase · Flask · Linux
          </p>
        </section>

        <section className="section about" id="about">
          <div>
            <p className="eyebrow">About</p>
            <h2>From dentistry to public systems.</h2>
          </div>
          <div className="about-copy">
            <p>
              I am Giles Grolla Alonso, based in the metropolitan region of
              Vitória, Espírito Santo, Brazil. My background in dentistry and
              public health management gave me a practical understanding of
              how complex services fail at the operational level.
            </p>
            <p>
              Today I work at the intersection of health-system planning, data
              engineering and automation — including work with the Espírito
              Santo State Health Department (SESA-ES) and consulting through
              SolveThis.
            </p>
            <ul className="principles">
              {principles.map((principle) => (
                <li key={principle}>{principle}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="contact">
          <p className="eyebrow">Start with the bottleneck</p>
          <h2>What is slowing your operation down?</h2>
          <p>
            Bring the workflow as it really is — spreadsheets, workarounds and
            all. I will help turn it into a system.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="mailto:admin@solvethis.qzz.io">
              admin@solvethis.qzz.io
            </a>
            <a
              className="button button-secondary"
              href="https://www.linkedin.com/in/gilesalonso/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} Giles Alonso</span>
        <span>
          <a href="https://github.com/GilesAlonso" target="_blank" rel="noreferrer">
            GitHub
          </a>
          {" · "}
          <a href="https://solvethis.qzz.io/">SolveThis</a>
          {" · "}
          <a href="https://gilesalonso.github.io/IAdventures/">IAdventures lab</a>
        </span>
      </footer>
    </div>
  );
}

export default App;
