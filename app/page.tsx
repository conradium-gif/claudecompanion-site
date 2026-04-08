'use client'
import { useState } from 'react'
import Image from 'next/image'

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

/* ── SCREENSHOT GALLERY ── */
const TABS = [
  {
    id: 'overview',
    label: 'Overview',
    file: 'CC Product Demo Dflt.png',
    caption: 'Claude Desktop and Claude Companion — side by side. Claude is the brain. Companion is where he lives.',
  },
  {
    id: 'today',
    label: 'Today',
    file: 'today02.png',
    caption: 'Wake up to your whole day — already organized. Tasks, reminders, overdue invoices, email summaries. Claude handles the brief. You just show up.',
  },
  {
    id: 'feed',
    label: 'Feed',
    file: 'Feed01.png',
    caption: 'Claude pushes what matters to your Feed. Business snapshot, finance alerts, pinned to the Cork Board in one click — visible on every tab.',
  },
  {
    id: 'browse',
    label: 'Browse',
    file: 'Browse01.png',
    caption: 'A full browser, inside the app. Read anything. Highlight any text — pin it to the Cork Board instantly. No switching to Chrome.',
  },
  {
    id: 'clyde',
    label: '¢ Clyde',
    file: 'clyde01.png',
    caption: 'Clyde knows your schedule, your finances, your taste in music. He remembers. He nudges. He never makes you feel dumb for asking.',
  },
  {
    id: 'desk',
    label: 'Desk',
    file: 'Desk01.png',
    caption: 'Drop a file. Claude reads it with you. Highlight a line — he sees it instantly. You and Claude work on it together, in the same window.',
  },
]

function ScreenshotGallery() {
  const [active, setActive] = useState(0)

  return (
    <div className="gallery-wrap">
      {/* Tab bar */}
      <div className="gallery-tabs">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            className={`gallery-tab${active === i ? ' active' : ''}`}
            onClick={() => setActive(i)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Image */}
      <div className="gallery-img-wrap">
        <Image
          src={`/screenshots/${TABS[active].file}`}
          alt={TABS[active].label}
          width={1456}
          height={816}
          className="gallery-img"
          priority={active === 0}
          unoptimized
        />
      </div>

      {/* Caption */}
      <p className="gallery-caption">{TABS[active].caption}</p>
    </div>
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
            Claude handles the setup. You just show up.
            Claude Companion is the app where Claude is already there —
            managing your morning, your inbox, your finances, and your work.
          </p>
          <WaitlistForm id="hero-form"/>
          <p className="hero-note">Mac App · Early Access · Free to join</p>
        </section>

        {/* SCREENSHOT GALLERY */}
        <div className="gallery-section">
          <ScreenshotGallery/>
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
            <h2 className="section-heading">Everything you need. <em>Claude handles the rest.</em></h2>
            <div className="features-grid">
              {[
                {icon:'[ Today ]',  title:'Your morning, handled',             desc:"Wake up to a full daily brief. Tasks, reminders, email summaries, calendar — already organized. Claude reads what matters and tells you what needs your attention.",           badge:'Live', live:true},
                {icon:'[ Feed ]',   title:'Claude reaches out to you',         desc:"Instead of you asking Claude for everything, Claude surfaces what matters to your feed. Briefings, alerts, updates — like a personal assistant who stays ahead of you.",          badge:'Live', live:true},
                {icon:'[ $uite ]',  title:'Finance that takes care of itself', desc:"Send invoices. Sort your bank statements. Track what you owe and what you're owed. Claude handles the money layer — without you opening a spreadsheet.",                        badge:'Live', live:true},
                {icon:'[ Desk ]',   title:'Drop a file. Claude reads it.',     desc:"PDFs, documents, images — drop them on the Desk and Claude is already there. Highlight a line and he sees it instantly. You work on it together, in the same window.",            badge:'Live', live:true},
                {icon:'[ Browse ]', title:'The browser, without the browser',  desc:"A full web browser built into the app. Read anything. Highlight any text and pin it to the Cork Board — one click, visible on every tab, all session long.",                     badge:'Live', live:true},
                {icon:'[ Cork Board ]', title:'Pin anything. From anywhere.',  desc:"The Cork Board lives on every tab. See something worth keeping in Feed, Browse, Clyde, or Desk — pin it. It stays for your whole day, no matter where you go in the app.",      badge:'Live', live:true},
                {icon:'[ Office ]', title:'Docs, sheets, email — coming',      desc:"Why open Google Docs when Claude can just write the document? The full office suite is coming — built around what Claude can do, not what Microsoft built in 1995.",              badge:'Coming Soon', live:false},
                {icon:'[ Add-ons ]',title:'Builders welcome',                  desc:"Claude Companion is a platform. Developers can build their own modules — website builders, video editors, creative tools — and they plug right in as tabs.",                     badge:'In Design', live:false},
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
                <p className="section-body">Clyde is Claude Companion&apos;s built-in personal agent. He lives in the app, remembers everything, and is a complete expert on how Claude Companion works. He knows your schedule, your finances, your taste in music. He nudges you when something needs attention and answers questions in plain English. The assistant who never forgets — and never makes you feel dumb for asking.</p>
              </div>
              <div className="clyde-visual">
                {[
                  {from:'clyde', text:"hey con, here's ur day: 9:30 AM team standup · 2:00 PM design review · 6:00 PM yoga. also u have 2 emails worth looking at and that riverside studios invoice is still overdue"},
                  {from:'user',  text:"what's the deal with that invoice?"},
                  {from:'clyde', text:"invoice #42 for riverside studios — $1,200, 14 days overdue rn. want me to flag it as needs attention?"},
                  {from:'user',  text:"yeah do that. also can you remind me to call them at 11?"},
                  {from:'clyde', text:"done — flagged it and set a reminder for 11 AM to call riverside studios abt the invoice"},
                  {from:'user',  text:"hey r any of the bands i like playing nearby soon?"},
                  {from:'clyde', text:"yeah actually a couple this week con: · Kaytranada — Warsaw, Fri 8 PM · Machine Girl — Brooklyn Paramount, Sat 8 PM. want me to add em to ur calendar?"},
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
              {name:'Browse',          status:'live',    desc:'Full browser built in — pin anything to the Cork Board instantly'},
              {name:'Cork Board',      status:'live',    desc:'Persistent across every tab — pin anything, access it anywhere'},
              {name:'InvoiceCC',       status:'live',    desc:'Send invoices, generate PDFs, track payments — no software needed'},
              {name:'SortCC',          status:'live',    desc:'AI sorts your bank and card statements automatically'},
              {name:'Desk',            status:'live',    desc:'Drop files, Claude reads them with you. Collaborate in the same window.'},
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
          <h2 className="waitlist-headline">Be first in. <em>Claude handles the rest.</em></h2>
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
