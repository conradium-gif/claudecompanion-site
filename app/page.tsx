export default function Home() {
  return (
    <>
      {/* ── ANIMATED BACKGROUND ── */}
      <div className="bg-canvas" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
          <defs>
            <radialGradient id="g1" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#c8b89a" stopOpacity="0.09"/>
              <stop offset="100%" stopColor="#c8b89a" stopOpacity="0"/>
            </radialGradient>
            <radialGradient id="g2" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#8a7560" stopOpacity="0.07"/>
              <stop offset="100%" stopColor="#8a7560" stopOpacity="0"/>
            </radialGradient>
            <radialGradient id="g3" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#b8956a" stopOpacity="0.05"/>
              <stop offset="100%" stopColor="#b8956a" stopOpacity="0"/>
            </radialGradient>
          </defs>
          {/* Slow drifting orbs */}
          <ellipse cx="20%" cy="30%" rx="500" ry="500" fill="url(#g1)"
            style={{animation:'orb1 18s ease-in-out infinite',transformOrigin:'20% 30%'}}/>
          <ellipse cx="80%" cy="70%" rx="600" ry="600" fill="url(#g2)"
            style={{animation:'orb2 24s ease-in-out infinite',transformOrigin:'80% 70%'}}/>
          <ellipse cx="60%" cy="20%" rx="400" ry="400" fill="url(#g3)"
            style={{animation:'orb3 30s ease-in-out infinite',transformOrigin:'60% 20%'}}/>
          {/* Subtle grid */}
          <pattern id="grid" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#c8b89a" strokeWidth="0.3"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)"
            style={{animation:'gridFade 12s ease-in-out infinite'}}/>
        </svg>
      </div>

      {/* ── NAV ── */}
      <nav>
        <div className="nav-logo">
          <CCLogo size={28}/>
          <span className="nav-wordmark">Claude Companion</span>
        </div>
        <div className="nav-links">
          <a href="#apps">Apps</a>
          <a href="#about">About</a>
          <a href="https://conandclaude.com">Con + Claude</a>
        </div>
      </nav>

      <main>
        {/* ── HERO ── */}
        <section className="hero">
          <p className="hero-eyebrow">claudecompanion.cc — 2026</p>
          <h1 className="hero-title">
            Where Claude<br/>
            <em>talks to you.</em>
          </h1>
          <p className="hero-sub">
            Not software you open. A presence that is already there.
            Claude Companion gives Claude its own surface to reach you —
            a new category of software built alongside Claude Desktop.
          </p>
          <div className="hero-cta">
            <a href="#apps" className="btn-primary">See the Suite</a>
            <a href="#about" className="btn-ghost">Learn the idea →</a>
          </div>
        </section>

        <hr/>

        {/* ── STATEMENT ── */}
        <section className="statement" id="about">
          <p>
            For 20 years, the paradigm has been the same — you open software,
            software does things, you manage the output. Claude Companion
            <em> inverts that entirely.</em> Claude is present. Claude has its
            own surface. Claude reaches out to you.
          </p>
        </section>

        {/* ── APPS ── */}
        <section className="apps" id="apps">
          <p className="section-label">The Suite</p>
          <div className="apps-grid">
            <div className="app-card">
              <p className="app-name">StartmeupCC</p>
              <h3 className="app-title">Startup & Shutdown Companion</h3>
              <p className="app-desc">
                Fires when your computer starts. Wraps up when your day ends.
                Claude is present at the beginning and end — without you asking.
              </p>
              <span className="app-status live">Live — Beta</span>
            </div>
            <div className="app-card">
              <p className="app-name">FeedCC</p>
              <h3 className="app-title">Claude&apos;s Output Surface</h3>
              <p className="app-desc">
                A floating companion window that lives alongside your work.
                Claude writes to it, navigates it, surfaces what matters.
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
              <h3 className="app-title">Invoice & Billing</h3>
              <p className="app-desc">
                Claude handles your invoices. You handle your work.
                The full financial picture — inbound and outbound.
              </p>
              <span className="app-status">Coming Soon</span>
            </div>
          </div>
        </section>

        {/* ── PRINCIPLES ── */}
        <section className="principle">
          <div className="principle-text">
            <h2>Built on one rule.</h2>
            <p>
              Every Claude Companion app follows a single principle
              that changes everything about how software feels.
            </p>
          </div>
          <ul className="principle-list">
            <li><span>01</span>Zero Terminal. Ever. Claude Code handles all installation. You never touch a command line.</li>
            <li><span>02</span>Claude does the work. You describe the outcome. Claude executes. You see the result.</li>
            <li><span>03</span>Local first. Your files stay on your machine. Claude reaches you — not the other way.</li>
            <li><span>04</span>Always present. Not something you open. Something that is already there.</li>
          </ul>
        </section>

        {/* ── FOOTER ── */}
        <footer>
          <div style={{display:'flex',alignItems:'center',gap:'0.6rem'}}>
            <CCLogo size={22}/>
            <span className="footer-logo">CC</span>
          </div>
          <p className="footer-copy">© 2026 claudecompanion.cc</p>
          <p className="footer-built">Built by Con + Claude</p>
        </footer>
      </main>
    </>
  )
}

/* ── CC LOGO ── */
function CCLogo({ size = 32 }: { size?: number }) {
  const s = size
  const cx1 = s * 0.33
  const cx2 = s * 0.67
  const cy  = s * 0.5
  const r   = s * 0.22
  const strokeW = s * 0.055

  return (
    <svg
      width={s} height={s}
      viewBox={`0 0 ${s} ${s}`}
      xmlns="http://www.w3.org/2000/svg"
      style={{flexShrink:0}}
    >
      <defs>
        <radialGradient id="ccg1" cx="40%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#e8d4b0"/>
          <stop offset="100%" stopColor="#a87d4a"/>
        </radialGradient>
        <radialGradient id="ccg2" cx="60%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#d4b87a"/>
          <stop offset="100%" stopColor="#8a6030"/>
        </radialGradient>
      </defs>

      {/* Left circle */}
      <circle
        cx={cx1} cy={cy} r={r}
        fill="none"
        stroke="url(#ccg1)"
        strokeWidth={strokeW}
        opacity={0.9}
      />

      {/* Right circle */}
      <circle
        cx={cx2} cy={cy} r={r}
        fill="none"
        stroke="url(#ccg2)"
        strokeWidth={strokeW}
        opacity={0.9}
      />

      {/* Center overlap glow dot */}
      <circle
        cx={s * 0.5} cy={cy} r={s * 0.042}
        fill="#c8b89a"
        opacity={0.7}
      />

      {/* Orbiting dot — animates around the infinity path */}
      <circle r={s * 0.048} fill="#e8d4b0" opacity={0.95}>
        <animateMotion
          dur="4s"
          repeatCount="indefinite"
          path={`M ${cx1 - r} ${cy}
                 A ${r} ${r} 0 0 1 ${cx1 + r} ${cy}
                 A ${r} ${r} 0 0 0 ${cx2 + r} ${cy}
                 A ${r} ${r} 0 0 1 ${cx2 - r} ${cy}
                 A ${r} ${r} 0 0 0 ${cx1 - r} ${cy}`}
        />
      </circle>
    </svg>
  )
}
