export default function Home() {
  return (
    <>
      <nav>
        <div className="nav-logo">Claude Companion .cc</div>
        <div className="nav-links">
          <a href="#apps">Apps</a>
          <a href="#about">About</a>
          <a href="https://conandclaude.com">Con + Claude</a>
        </div>
      </nav>

      <main>

        {/* HERO */}
        <section className="hero">
          <div className="hero-glow" />
          <p className="hero-eyebrow">claudecompanion.cc</p>
          <h1 className="hero-title">
            Where Claude<br />
            <em>talks to you.</em>
          </h1>
          <p className="hero-sub">
            Not software you open. A presence that is already there.
            Claude Companion is a new category — apps that give Claude
            its own surface to reach you.
          </p>
          <div className="hero-cta">
            <a href="#apps" className="btn-primary">See the Suite</a>
            <a href="#about" className="btn-ghost">Learn the idea →</a>
          </div>
        </section>

        <hr className="divider" />

        {/* STATEMENT */}
        <section className="statement" id="about">
          <div className="statement-inner">
            <p>
              For 20 years, the computer paradigm has been the same.
              You open software. Software does things. You manage the output.
              Claude Companion <em>inverts that entirely.</em> Claude is present.
              Claude has its own surface. Claude reaches out to you.
            </p>
          </div>
        </section>

        {/* APPS */}
        <section className="apps" id="apps">
          <p className="section-label">The Suite</p>
          <div className="apps-grid">

            <div className="app-card">
              <p className="app-name">StartmeupCC</p>
              <h3 className="app-title">Startup & Shutdown Companion</h3>
              <p className="app-desc">
                Fires when your computer starts. Wraps up when your day ends.
                Claude is there at the beginning and the end — without you asking.
              </p>
              <span className="app-status live">Live — Beta</span>
            </div>

            <div className="app-card">
              <p className="app-name">FeedCC</p>
              <h3 className="app-title">Claude's Output Surface</h3>
              <p className="app-desc">
                A floating companion window that lives alongside your work.
                Claude writes to it, navigates it, and surfaces what matters.
                This is where Claude talks to you.
              </p>
              <span className="app-status live">Live — Beta</span>
            </div>

            <div className="app-card">
              <p className="app-name">SortCC</p>
              <h3 className="app-title">Statement Sorter</h3>
              <p className="app-desc">
                Say one sentence. Walk away. Come back to every transaction
                categorized by a three-model AI panel that debated the edge cases.
              </p>
              <span className="app-status">In Development</span>
            </div>

            <div className="app-card">
              <p className="app-name">InvoiceCC</p>
              <h3 className="app-title">Invoice & Billing Manager</h3>
              <p className="app-desc">
                Claude handles your invoices. You handle your work.
                The full financial picture, inbound and outbound.
              </p>
              <span className="app-status">Coming Soon</span>
            </div>

          </div>
        </section>

        {/* PRINCIPLE */}
        <section className="principle">
          <div className="principle-text">
            <h2>Built on one rule.</h2>
            <p>
              Every Claude Companion app follows a single principle that
              changes everything about how software feels.
            </p>
          </div>
          <ul className="principle-list">
            <li>
              <span>01</span>
              Zero Terminal. Ever. Claude Code handles all installation.
              You never see a command line.
            </li>
            <li>
              <span>02</span>
              Claude does the work. You describe what you want.
              Claude executes. You see the result.
            </li>
            <li>
              <span>03</span>
              Local first. Your files stay on your machine.
              Claude reaches you — not the other way around.
            </li>
            <li>
              <span>04</span>
              Always present. Not something you open.
              Something that is already there.
            </li>
          </ul>
        </section>

        {/* FOOTER */}
        <footer>
          <div className="footer-logo">CC</div>
          <p className="footer-copy">© 2026 claudecompanion.cc</p>
          <p className="footer-built">Built by Con + Claude</p>
        </footer>

      </main>
    </>
  )
}
