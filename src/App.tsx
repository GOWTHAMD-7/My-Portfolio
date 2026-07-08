import { useEffect } from 'react';
import './styles.css';
import { achievements, profile, projects, skillGroups } from './data';

const sectionIds = ['about', 'skills', 'projects', 'education', 'achievements', 'contact'];

function App() {
  useEffect(() => {
    const routeEl = document.getElementById('console-route');
    const statusEl = document.getElementById('console-status');
    const sections = document.querySelectorAll('section[data-route]');
    const revealElements = document.querySelectorAll('.reveal');

    if (!routeEl || !statusEl || sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const route = entry.target.getAttribute('data-route');
            if (route) {
              routeEl.textContent = route;
              statusEl.textContent = `200 OK · ${Math.round(Math.random() * 20 + 6)}ms`;
            }
          }
        });
      },
      { threshold: 0.5 },
    );

    sections.forEach((section) => observer.observe(section));
    revealElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="page-shell">
      <div className="grid-glow" />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient ambient-three" />

      <div className="console">
        <span className="console-dot" />
        <span className="console-method">GET</span>
        <span className="console-route" id="console-route">/home</span>
        <span className="console-cursor">&nbsp;</span>
        <span className="console-status" id="console-status">200 OK · 12ms</span>
      </div>

      <header className="topbar">
        <a className="brand" href="#home" aria-label="Go to home section">
          <span className="brand-mark">GD</span>
          <span>
            <strong>Gowtham D</strong>
            <small>portfolio.build</small>
          </span>
        </a>

        <nav className="nav" aria-label="Primary">
          {sectionIds.map((id) => (
            <a key={id} href={`#${id}`}>
              {id}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section className="hero section" id="home" data-route="/home">
          <div className="hero-copy reveal">
            <div className="hero-status">
              <span className="status-dot" />
              Open to backend and AI-integrated software roles
            </div>
            <p className="eyebrow">{profile.title}</p>
            <h1>
              I design backends the way I want to read their <span className="headline-accent">API docs</span>.
            </h1>
            <div className="hero-highlights" aria-label="Key strengths">
              <span>Backend-first</span>
              <span>AI-integrated apps</span>
              <span>Production-minded</span>
            </div>
            <p className="lead">{profile.intro}</p>
            <p className="goal">{profile.goal}</p>

            <div className="cta-row">
              <a className="button primary" href={`mailto:${profile.contact.email}`}>
                Email Me
              </a>
              <a className="button secondary" href="#projects">
                View Projects
              </a>
              <a className="button ghost" href={profile.contact.resume} target="_blank" rel="noreferrer">
                Resume
              </a>
            </div>

            <div className="hero-footnote">
              <span>React · Spring Boot · PostgreSQL · Gemini API</span>
              <span>Based in Sathyamangalam, Tamil Nadu</span>
            </div>
          </div>

          <div className="hero-panel reveal delay-1">
            <div className="response-panel">
              <div className="rp-head">
                <span className="rp-chips">
                  <span />
                  <span />
                  <span />
                </span>
                response · application/json
              </div>
              <div className="rp-body">
                <div className="rp-line" style={{ animationDelay: '50ms' }}>
                  <span className="rp-key">"focus"</span>
                  <span className="rp-val">"backend systems, API design"</span>
                </div>
                <div className="rp-line" style={{ animationDelay: '130ms' }}>
                  <span className="rp-key">"currentProject"</span>
                  <span className="rp-val">"Sellora — premium men&apos;s fashion marketplace"</span>
                </div>
                <div className="rp-line" style={{ animationDelay: '210ms' }}>
                  <span className="rp-key">"graduating"</span>
                  <span className="rp-val rp-muted">2027</span>
                </div>
                <div className="rp-line" style={{ animationDelay: '290ms' }}>
                  <span className="rp-key">"cgpa"</span>
                  <span className="rp-val rp-muted">{profile.education.cgpa} / 10</span>
                </div>
                <div className="rp-line" style={{ animationDelay: '370ms' }}>
                  <span className="rp-key">"codingProblems"</span>
                  <span className="rp-val rp-muted">{profile.stats[0].value}</span>
                </div>
                <div className="rp-line" style={{ animationDelay: '450ms' }}>
                  <span className="rp-key">"status"</span>
                  <span className="rp-val rp-ok">"open_to_work"</span>
                </div>
              </div>
            </div>

            <div className="hero-note card">
              <p className="hero-note-label">Portfolio snapshot</p>
              <p>
                Single-page portfolio focused on backend engineering, AI features, and projects that actually ship.
              </p>
            </div>

            <div className="stats-grid">
              {profile.stats.map((stat) => (
                <article className="stat-card" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section grid-two" id="about" data-route="/about">
          <div className="section-heading reveal">
            <p className="section-kicker">about</p>
            <h2>Focused on solving real problems with practical engineering.</h2>
          </div>
          <div className="card prose reveal delay-1">
            <p>
              {profile.intro}
            </p>
            <p>
              I prefer building systems that feel fast, trustworthy, and easy to extend. My work blends backend engineering,
              product thinking, and AI features when they genuinely add value.
            </p>
            <p>
              {profile.goal}
            </p>
          </div>
        </section>

        <section className="section" id="skills" data-route="/skills">
          <div className="section-heading reveal">
            <p className="section-kicker">skills</p>
            <h2>The stack I reach for, grouped by the job it does.</h2>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article className="card skill-card reveal" style={{ animationDelay: `${index * 80}ms` }} key={group.title}>
                <h3>{group.title}</h3>
                <div className="chip-row">
                  {group.items.map((item) => (
                    <span className="chip" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="projects" data-route="/projects">
          <div className="section-heading reveal">
            <p className="section-kicker">projects</p>
            <h2>Three builds that show full-stack execution and applied AI thinking.</h2>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="card project-card reveal" style={{ animationDelay: `${index * 100}ms` }} key={project.name}>
                <div className="project-top">
                  <div>
                    <p className="project-tag">{project.tag}</p>
                    <h3>{project.name}</h3>
                  </div>
                  <span className="status-pill">shipped</span>
                </div>
                <div className="endpoint">
                  <span className="verb">GET</span>
                  <span className="path">/projects/{project.name.toLowerCase().replace(/\s+/g, '-')}</span>
                </div>
                <p className="project-summary">{project.summary}</p>
                <ul className="bullet-list">
                  {project.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="chip-row compact">
                  {project.stack.map((item) => (
                    <span className="chip accent" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section grid-two" id="education" data-route="/education">
          <div className="section-heading reveal">
            <p className="section-kicker">education</p>
            <h2>Academic foundation in computer science and engineering.</h2>
          </div>
          <div className="card timeline reveal delay-1">
            <article>
              <h3>{profile.education.college}</h3>
              <p>{profile.education.degree}</p>
              <span>{profile.education.location}</span>
              <strong>
                {profile.education.year} | CGPA {profile.education.cgpa}
              </strong>
            </article>
            <article>
              <h3>Relevant focus</h3>
              <p>Data Structures and Algorithms, DBMS, Operating Systems, Computer Networks, Software Engineering.</p>
            </article>
          </div>
        </section>

        <section className="section grid-two" id="achievements" data-route="/achievements">
          <div className="section-heading reveal">
            <p className="section-kicker">achievements</p>
            <h2>Evidence of consistency, competitive practice, and teamwork.</h2>
          </div>
          <div className="card reveal delay-1">
            <ul className="bullet-list achievement-list">
              {achievements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section contact-section" id="contact" data-route="/contact">
          <div className="section-heading reveal">
            <p className="section-kicker">contact</p>
            <h2>Open to internships, full-time opportunities, and meaningful collaborations.</h2>
          </div>
          <div className="contact-card reveal delay-1">
            <p>If you want to reach out, email is the fastest way to contact me.</p>
            <div className="cta-row wrap">
              <a className="button primary" href={`mailto:${profile.contact.email}`}>
                {profile.contact.email}
              </a>
              <a className="button secondary" href={profile.contact.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a className="button secondary" href={profile.contact.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a className="button secondary" href={profile.contact.leetcode} target="_blank" rel="noreferrer">
                LeetCode
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>// end of response · thanks for reading</footer>
    </div>
  );
}

export default App;
