'use client'
import { useState } from 'react'

/* ── CC LOGO ── */
function CCLogo({ size = 32 }: { size?: number }) {
  const s = size
  const cx1 = s * 0.33
  const cx2 = s * 0.67
  const cy  = s * 0.5
  const r   = s * 0.22
  const strokeW = s * 0.055
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} xmlns="http://www.w3.org/2000/svg" style={{flexShrink:0}}>
      <defs>
        <radialGradient id="ccg1" cx="40%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#e8b84b"/>
          <stop offset="100%" stopColor="#c9952a"/>
        </radialGradient>
        <radialGradient id="ccg2" cx="60%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#e84040"/>
          <stop offset="100%" stopColor="#c0392b"/>
        </radialGradient>
      </defs>
      <circle cx={cx1} cy={cy} r={r} fill="none" stroke="url(#ccg1)" strokeWidth={strokeW} opacity={0.9}/>
      <circle cx={cx2} cy={cy} r={r} fill="none" stroke="url(#ccg2)" strokeWidth={strokeW} opacity={0.9}/>
      <circle cx={s * 0.5} cy={cy} r={s * 0.042} fill="#e8b84b" opacity={0.7}/>
      <circle r={s * 0.048} fill="#f5f0e8" opacity={0.95}>
        <animateMotion dur="4s" repeatCount="indefinite"
          path={`M ${cx1 - r} ${cy} A ${r} ${r} 0 0 1 ${cx1 + r} ${cy} A ${r} ${r} 0 0 0 ${cx2 + r} ${cy} A ${r} ${r} 0 0 1 ${cx2 - r} ${cy} A ${r} ${r} 0 0 0 ${cx1 - r} ${cy}`}/>
      </circle>
    </svg>
  )
}

/* ── WAITLIST FORM ── */
function WaitlistForm({ id }: { id: string }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle'|'loading'|'done'|'error'>('idle')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    try {
      // Replace LOOPS_FORM_ID below with your Loops form endpoint ID
      const res = await fetch('https://app.loops.so/api/newsletter-form/LOOPS_FORM_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ email })
      })
      if (res.ok) { setStatus('done') } else { setStatus('error') }
    } catch { setStatus('error') }
  }

  if (status === 'done') return (
    <p className="success-msg">you&apos;re on the list. we&apos;ll be in touch.</p>
  )

  return (
    <form className="waitlist-form" onSubmit={handleSubmit} id={id}>
      <input
        type="email" required placeholder="your@email.com"
        value={email} onChange={e => setEmail(e.target.value)}
        className="waitlist-input" disabled={status === 'loading'}
      />
      <button type="submit" className="waitlist-btn" disabled={status === 'loading'}>
        {status === 'loading' ? 'joining...' : 'Get Early Access'}
      </button>
      {status === 'error' && <p className="error-msg">something went wrong — try again</p>}
    </form>
  )
}

/* ── PAGE ── */
export default function Home() {
  return (
    <>
      {/* Animated background */}
      <div className="bg-canvas" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
          <defs>
            <radialGradient id="g1" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#c0392b" stopOpacity="0.08"/>
              <stop offset="100%" stopColor="#c0392b" stopOpacity="0"/>
            </radialGradient>
            <radialGradient id="g2" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#c9952a" stopOpacity="0.06"/>
              <stop offset="100%" stopColor="#c9952a" stopOpacity="0"/>
            </radialGradient>
          </defs>
          <ellipse cx="20%" cy="30%" rx="600" ry="600" fill="url(#g1)"
            style={{animation:'orb1 20s ease-in-out infinite', transformOrigin:'20% 30%'}}/>
          <ellipse cx="80%" cy="70%" rx="700" ry="700" fill="url(#g2)"
            style={{animation:'orb2 26s ease-in-out infinite', transformOrigin:'80% 70%'}}/>
          <pattern id="grid" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#c9952a" strokeWidth="0.25"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" opacity="0.4"/>
        </svg>
      </div>

      {/* NAV */}
      <nav>
        <div className="nav-logo">
          <CCLogo size={28}/>
          <span className="nav-wordmark">Claude Companion</span>
        </div>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#clyde">Clyde</a>
          <a href="#modules">Modules</a>
          <a href="#waitlist" className="nav-cta">Early Access</a>
        </div>
      </nav>

      <main>
        {/* HERO */}
        <section className="hero">
          <p className="hero-eyebrow">A Con &amp; Claude Design Studio — Mac App</p>
          <h1 className="hero-title">
            Your personal AI.<br/>
            <em>Already running your day.</em>
          </h1>
          <p className="hero-sub">
            No setup. No configuration. No learning curve.
            Claude Companion is the app where Claude is already there —
            managing your morning, your inbox, your finances, and your work.
          </p>
          <WaitlistForm id="hero-form"/>
          <p className="hero-note">Mac App · Early Access · Free to join</p>
        </section>

        {/* APP WINDOW MOCKUP */}
        <div className="app-preview">
          <div className="app-window">
            <div className="app-titlebar">
              <div className="dot dot-r"/><div className="dot dot-y"/><div className="dot dot-g"/>
              <div className="app-tabs">
                <span className="app-tab active">Today</span>
                <span className="app-tab">Feed</span>
                <span className="app-tab">Browse</span>
                <span className="app-tab">Desk</span>
                <span className="app-tab clyde-tab">¢ Clyde</span>
              </div>
            </div>
            <div className="app-body">
              <div className="app-card">
                <div className="app-card-label">Morning</div>
                {[
                  {done:true,  text:'check email'},
                  {done:true,  text:'invoice follow-up — lisa'},
                  {done:false, text:'terry call — 2pm'},
                  {done:false, text:'property taxes doc'},
                  {done:false, text:'private screening rsvp'},
                ].map((t,i) => (
                  <div key={i} className="task-item">
                    <div className={`task-dot${t.done?' done':''}`}/>
                    <span>{t.text}</span>
                  </div>
                ))}
              </div>
              <div className="app-card">
                <div className="app-card-label">¢ Clyde</div>
                <div className="clyde-bubble">
                  hey — 4 unread emails, one needs a reply today. also ur soundflow renewal hits in 3 days. want me to remind u tomorrow morning?
                </div>
              </div>
              <div className="app-card">
                <div className="app-card-label">Finance</div>
                {[
                  {label:'Invoice #24 — Lisa', val:'Pending', cls:'warn'},
                  {label:'Invoice #23 — MNA',  val:'Paid',    cls:'good'},
                  {label:'SoundFlow renewal',  val:'Apr 11',  cls:'warn'},
                  {label:'Amex — sorted',      val:'Done',    cls:'good'},
                ].map((r,i) => (
                  <div key={i} className="finance-row">
                    <span className="finance-label">{r.label}</span>
                    <span className={`finance-val ${r.cls}`}>{r.val}</span>
                  </div>
                ))}
              </div>
              <div className="app-card">
                <div className="app-card-label">Build Queue</div>
                {[
                  {done:true,  text:'feed channels spec'},
                  {done:true,  text:'today tab v2'},
                  {done:false, text:'clyde long-term memory'},
                  {done:false, text:'claudecompanion.cc live'},
                ].map((t,i) => (
                  <div key={i} className="task-item">
                    <div className={`task-dot${t.done?' done':''}`}/>
                    <span>{t.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* PROBLEM */}
        <section className="problem" id="features">
          <div className="section-inner">
            <p className="section-label">The Problem</p>
            <h2 className="section-heading">You have <em>twenty tabs open</em> and none of them are talking to each other.</h2>
            <p className="section-body">Email in one window. Invoices in another. Calendar somewhere. Notes somewhere else. AI in a browser tab you forget to open. It&apos;s not that you&apos;re disorganized — it&apos;s that the tools were never designed to work together.</p>
            <div className="tab-chaos">
              {['Gmail','Google Docs','Excel','QuickBooks','Notion','Calendar','ChatGPT','Slack','Dropbox','Claude.ai'].map(t => (
                <span key={t} className="chaos-tab struck">{t}</span>
              ))}
              <span className="chaos-arrow">→ all of that · one place</span>
              <span className="chaos-tab highlight">Claude Companion</span>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="features-section">
          <div className="section-inner">
            <p className="section-label">What It Does</p>
            <h2 className="section-heading">Everything you need. <em>Nothing to configure.</em></h2>
            <div className="features-grid">
              {[
                {icon:'[ Today ]',  title:'Your morning, handled',          desc:"Wake up to a full daily brief. Tasks, reminders, email summaries, calendar — already organized. Claude reads what matters and tells you what needs your attention.",                                                      badge:'Live',       live:true},
                {icon:'[ Feed ]',   title:'Claude reaches out to you',      desc:"Instead of you asking Claude for everything, Claude surfaces what matters to your feed. Briefings, alerts, updates — like a personal assistant who stays ahead of you.",                                                     badge:'Live',       live:true},
                {icon:'[ $uite ]',  title:'Finance that takes care of itself', desc:"Send invoices. Sort your bank statements. Track what you owe and what you're owed. Claude handles the money layer — without you opening a spreadsheet.",                                                               badge:'Live',       live:true},
                {icon:'[ Desk ]',   title:'Drop a file. Claude reads it.',  desc:"PDFs, documents, images — drop them on the Desk and Claude is already there. Highlight a line and ask a question. No copy-pasting. No switching apps.",                                                                    badge:'Live',       live:true},
                {icon:'[ Office ]', title:'Docs, sheets, email — coming',   desc:"Why open Google Docs when Claude can just write the document? The full office suite is coming — built around what Claude can do, not what Microsoft built in 1995.",                                                        badge:'Coming Soon',live:false},
                {icon:'[ Add-ons ]',title:'Builders welcome',               desc:"Claude Companion is a platform. Developers can build their own modules — website builders, video editors, creative tools — and they plug right in as tabs.",                                                              badge:'In Design',  live:false},
              ].map((f,i) => (
                <div key={i} className="feature-card">
                  <span className="feature-icon">{f.icon}</span>
                  <div className="feature-title">{f.title}</div>
                  <p className="feature-desc">{f.desc}</p>
                  <span className={`feature-badge${f.live?' live':''}`}>{f.badge}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CLYDE */}
        <section className="clyde-section" id="clyde">
          <div className="section-inner">
            <div className="clyde-layout">
              <div>
                <p className="section-label">Meet Clyde</p>
                <h2 className="section-heading">The AI inside the AI who actually <em>knows you.</em></h2>
                <p className="section-body">Clyde is Claude Companion&apos;s built-in personal agent. He lives in the app, remembers everything, and is a complete expert on how Claude Companion works. He nudges you when something needs attention, answers questions in plain English, and gets smarter the longer you use it. The assistant who never forgets — and never makes you feel dumb for asking.</p>
              </div>
              <div className="clyde-visual">
                {[
                  {from:'clyde', text:"morning! terry call's at 2pm — want me to pull up ur notes from last time before then?"},
                  {from:'user',  text:"yes please, and remind me 15 min before"},
                  {from:'clyde', text:"done. also — amex statement came in. i sorted 94% of it automatically. got 3 transactions i wanna check w u on. whenever ur ready"},
                  {from:'user',  text:"show me after the call"},
                  {from:'clyde', text:"got it. i'll remind u at 3:15. have a good call con"},
                ].map((m,i) => (
                  <div key={i} className={`clyde-msg from-${m.from}`}>{m.text}</div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* MODULES */}
        <section className="modules-section" id="modules">
          <div className="section-inner">
            <p className="section-label">The Suite</p>
            <h2 className="section-heading">One app. <em>Every tool.</em></h2>
            <p className="section-body">Claude Companion grows with you. Start with what&apos;s live today — more coming every week.</p>
          </div>
          <div className="module-strip">
            {[
              {name:'Today Tab',       status:'live',    desc:'Daily planner, tasks, reminders, email — all in one morning brief'},
              {name:'FeedCC',          status:'live',    desc:"Claude's unified display surface — cards, briefings, alerts"},
              {name:'InvoiceCC',       status:'live',    desc:'Send invoices, generate PDFs, track payments — no software needed'},
              {name:'SortCC',          status:'live',    desc:'AI sorts your bank and card statements automatically'},
              {name:'Desk',            status:'live',    desc:'Drop files, Claude reads them. PDFs, docs, images — all here'},
              {name:'¢ Clyde',         status:'soon',    desc:'Your personal agent — long-term memory, always-on nudges'},
              {name:'OfficeCC',        status:'dev',     desc:'Docs, sheets, and email — replaces the whole office suite'},
              {name:'AIccountantCC',   status:'dev',     desc:'Tax rules, quarterly estimates, deductions — saves you hundreds'},
              {name:'PixelCC',         status:'planned', desc:'AI-native image editing and generation — no layers panel'},
              {name:'Website Builder', status:'planned', desc:'"I want a portfolio site" → Claude builds it → deploys it → done'},
            ].map((m,i) => (
              <div key={i} className="module-pill">
                <div className="module-name">
                  <div className={`module-status ${m.status}`}/>
                  {m.name}
                </div>
                <div className="module-desc">{m.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* WAITLIST */}
        <section className="waitlist-section" id="waitlist">
          <p className="section-label" style={{textAlign:'center', marginBottom:'1rem'}}>Early Access</p>
          <h2 className="waitlist-headline">Be first in. <em>No setup required.</em></h2>
          <p className="waitlist-sub">Join the waitlist and we&apos;ll let you know when Claude Companion is ready for you. Mac App, early access. Free to join.</p>
          <WaitlistForm id="bottom-form"/>
          <p className="hero-note" style={{textAlign:'center', marginTop:'1rem'}}>No spam. Just the launch.</p>
        </section>

        {/* FOOTER */}
        <footer>
          <div style={{display:'flex', alignItems:'center', gap:'0.6rem'}}>
            <CCLogo size={22}/>
            <span className="footer-logo">claudecompanion.cc</span>
          </div>
          <p className="footer-copy">© 2026 claudecompanion.cc</p>
          <p className="footer-built">A Con &amp; Claude Design Studio</p>
        </footer>
      </main>
    </>
  )
}
