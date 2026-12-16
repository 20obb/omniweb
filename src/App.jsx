import { useEffect, useMemo, useState } from 'react'

const OWNER = 'Omni-Activator'
const REPO = 'omni-activator-tool'
const REPO_URL = `https://github.com/${OWNER}/${REPO}`
const ORG_URL = `https://github.com/${OWNER}`
const RELEASES_URL = `${REPO_URL}/releases/latest`

const faqs = [
  {
    category: 'Security',
    question: 'Is OmniActivator safe to use?',
    answer: 'Yes. OmniActivator is my open-source project, and I have tested its supported workflows. The source code is public on GitHub, and the application works locally without telemetry, analytics, an external activation API, or a licensing server. You can review the code and download the tool from the official project repository.',
  },
  {
    category: 'After activation',
    question: 'Can I set a passcode or use Face ID after the bypass?',
    answer: 'Yes. Once the bypass is complete, turn off the jailbreak. You can then set a passcode and use Face ID.',
  },
  {
    category: 'Jailbreak',
    question: 'Which jailbreak is used for the checkm8 workflow?',
    answer: 'The bypass uses checkm8. For iPhone 7, 7 Plus, 8, 8 Plus, and X, I recommend using palera1n Live Boot in Rootful mode with Create FakeFS enabled. Follow the setup guide on this page before running OmniActivator.',
  },
  {
    category: 'Cellular',
    question: 'Does the bypass enable cellular service or the SIM signal?',
    answer: "No. SIM signal and cellular service are not supported yet because baseband support is still in development. I'm working on adding it in a future update.",
  },
  {
    category: 'Apps',
    question: 'Can I sideload apps after the bypass?',
    answer: 'No. The bypass uses local activation and does not connect to an activation server, so sideloading is not available through the bypass itself. When the jailbreak is active, you can use tools such as AppSync to install apps.',
  },
  {
    category: 'Apps',
    question: 'Does the App Store work after the bypass?',
    answer: 'Yes. The App Store works normally after the bypass. I have tested it.',
  },
  {
    category: 'Compatibility',
    question: 'Which devices and iOS versions are supported?',
    answer: 'OmniActivator currently supports checkm8 devices running iOS 15 and later. The tested iPhone models include iPhone 7, 7 Plus, 8, 8 Plus, and X. Support for USBLIter8 devices is in development. I have not tested iOS 14 or earlier yet because I do not have enough devices available for testing. The separate A5/A6 method works on iPhone 4S running iOS 9.3.5 or 9.3.6, with no jailbreak required. See the Compatibility page for the full A5/A6 device list.',
  },
  {
    category: 'After activation',
    question: 'Is the bypass tethered?',
    answer: 'No. The bypass is untethered. Once the process is complete, you can use the device without keeping it connected to the computer. The jailbreak is only needed to run the checkm8 / SSH activation process, not to keep the bypass active.',
  },
  {
    category: 'Getting started',
    question: 'How do I use OmniActivator?',
    answer: 'Download the OmniActivator EXE and prepare your device first. For checkm8 devices, create a palera1n Live Boot USB, start palera1n, choose Rootful, enable Create FakeFS, and complete the DFU and FakeFS steps. Then choose Rootful → Boot, start the device, connect it to Windows, and run OmniActivator. For iPhone 4S, use iOS 9.3.5 or 9.3.6, connect the PC and phone to the same Wi-Fi network, and use the A5/A6 activation page instead. The full steps are below.',
  },
  {
    category: 'Troubleshooting',
    question: 'Why does OmniActivator not detect my device?',
    answer: 'Install Apple Devices or iTunes on Windows and keep it running in the background. Unlock the iPhone, connect it by USB, and tap Trust This Computer when the prompt appears. Unplug the cable, reconnect it, and refresh device detection in OmniActivator.',
  },
]

const checkm8Steps = [
  {
    number: '01',
    title: 'Prepare the Windows PC',
    body: 'Download the OmniActivator EXE from the project Releases page. Install Apple Devices or iTunes, connect the iPhone over USB, unlock it, and tap Trust This Computer.',
  },
  {
    number: '02',
    title: 'Boot the supported jailbreak',
    body: 'Download palera1n Live Boot and write it to a USB drive. Boot your PC from that USB. At the TTY prompt, type palera1n. Open Options, choose Rootful, enable Create FakeFS, go back, and start the jailbreak process. Follow the prompt to put the iPhone into DFU mode, then wait until FakeFS creation finishes.',
  },
  {
    number: '03',
    title: 'Boot into Rootful mode',
    body: 'Open Options again, select Rootful, choose Boot, and follow the prompts to boot the iPhone. Keep the USB cable connected to the PC.',
  },
  {
    number: '04',
    title: 'Run the activation operation',
    body: 'Open OmniActivator, wait for your device to appear on the dashboard, then click Activate device and let the process finish.',
  },
]

const a5Steps = [
  'Confirm the exact device / firmware pair appears in the A5/A6 compatibility table.',
  'Connect the Windows PC and the iPhone or iPad to the same Wi-Fi network / router.',
  'Connect the USB cable, unlock the device, and accept the Trust This Computer prompt. Keep USB connected through device restarts.',
  'Open the A5/A6 activation page in OmniActivator and follow its on-screen readiness checks and progress messages.',
]

function Icon({ name, size = 20 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  const paths = {
    github: <><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.5.9 14 3.3a13.3 13.3 0 0 0-7 0C3.5.9 2.3 1.5 2.3 1.5a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 .8 8.7c0 5.2 3.1 6.4 6.1 6.7A3.4 3.4 0 0 0 6 18.1V22" /></>,
    star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />,
    fork: <><circle cx="6" cy="4" r="2"/><circle cx="18" cy="4" r="2"/><circle cx="12" cy="20" r="2"/><path d="M6 6v2a4 4 0 0 0 4 4h4a4 4 0 0 0 4-4V6M12 12v6"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    external: <><path d="M14 3h7v7M10 14 21 3"/><path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"/></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></>,
    phone: <><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/></>,
    terminal: <><path d="m4 17 6-5-6-5M12 19h8"/></>,
    refresh: <><path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9A7 7 0 0 1 18 6l2 6M4 12l2 6a7 7 0 0 0 12.4-3"/></>,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></>,
    check: <path d="m5 12 4 4L19 6" />,
    menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
    close: <><path d="m18 6-12 12M6 6l12 12"/></>,
    wifi: <><path d="M5 9a11 11 0 0 1 14 0M8 12a6.5 6.5 0 0 1 8 0M11 15a2 2 0 0 1 2 0M12 19h.01"/></>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></>,
    info: <><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></>,
  }
  return <svg {...common}>{paths[name] || paths.info}</svg>
}

function useGitHubStats() {
  const [stats, setStats] = useState({ status: 'loading', stars: null, forks: null, watchers: null, issues: null, updatedAt: null })
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    let alive = true
    const controller = new AbortController()
    const load = async () => {
      try {
        const response = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}`, {
          headers: { Accept: 'application/vnd.github+json' },
          signal: controller.signal,
        })
        if (!response.ok) throw new Error(`GitHub API returned ${response.status}`)
        const data = await response.json()
        if (alive) setStats({
          status: 'live',
          stars: data.stargazers_count,
          forks: data.forks_count,
          watchers: data.subscribers_count ?? data.watchers_count,
          issues: data.open_issues_count,
          updatedAt: new Date(),
        })
      } catch (error) {
        if (error.name !== 'AbortError' && alive) setStats(previous => ({ ...previous, status: 'unavailable' }))
      }
    }
    load()
    const timer = window.setInterval(load, 60_000)
    return () => { alive = false; controller.abort(); window.clearInterval(timer) }
  }, [refreshKey])

  return { ...stats, refresh: () => setRefreshKey(value => value + 1) }
}

function formatCount(value) {
  return value === null || value === undefined ? '—' : new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(value)
}

function Header({ page, navigate }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const items = [ ['home', 'Home'], ['docs', 'Documentation'], ['compatibility', 'Compatibility'], ['about', 'About'] ]
  const go = (id) => { navigate(id); setMenuOpen(false) }
  return <header className="site-header">
    <div className="header-inner shell">
      <button className="brand-lockup" onClick={() => go('home')} aria-label="OmniActivator home">
        <img src="./assets/omni-logo.webp" alt="OmniActivator logo" />
        <span className="brand-caption"><strong>OMNI</strong><small>ACTIVATOR / DOCS</small></span>
      </button>
      <button className="mobile-menu" onClick={() => setMenuOpen(value => !value)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
        <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
      </button>
      <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
        {items.map(([id, label]) => <button key={id} className={page === id ? 'nav-link active' : 'nav-link'} onClick={() => go(id)}>{label}</button>)}
        <a className="nav-github" href={REPO_URL} target="_blank" rel="noreferrer">GitHub <Icon name="external" size={15}/></a>
      </nav>
    </div>
  </header>
}

function GitHubStats() {
  const { status, stars, forks, watchers, updatedAt, refresh } = useGitHubStats()
  const rows = [
    { label: 'Stars', value: stars, icon: 'star' },
    { label: 'Forks', value: forks, icon: 'fork' },
    { label: 'Watchers', value: watchers, icon: 'info' },
  ]
  return <section className="stats-panel" aria-label="Live GitHub repository statistics">
    <div className="stats-topline">
      <div className="stats-repo"><span className="live-dot"/><span>{OWNER} / <strong>{REPO}</strong></span><span className="live-label">{status === 'live' ? 'LIVE DATA' : status === 'loading' ? 'CONNECTING' : 'API UNAVAILABLE'}</span></div>
      <button className="refresh-button" onClick={refresh} aria-label="Refresh GitHub statistics"><Icon name="refresh" size={15}/> Refresh</button>
    </div>
    <div className="stats-grid">
      {rows.map(row => <div className="stat-cell" key={row.label}>
        <span className="stat-icon"><Icon name={row.icon} size={18}/></span>
        <span className="stat-value">{status === 'loading' ? '…' : status === 'unavailable' ? '—' : formatCount(row.value)}</span>
        <span className="stat-label">{row.label}</span>
      </div>)}
    </div>
    <div className="stats-bottom">
      <span>{status === 'live' ? `Updated ${updatedAt?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} · refreshes every 60 seconds` : status === 'loading' ? 'Fetching repository data from GitHub…' : 'Could not load live counts. Check repository visibility or try again.'}</span>
      <a href={REPO_URL} target="_blank" rel="noreferrer">Open repository <Icon name="arrow" size={14}/></a>
    </div>
  </section>
}

function FeatureCard({ icon, eyebrow, title, body }) {
  return <article className="feature-card">
    <div className="feature-icon"><Icon name={icon} size={22}/></div>
    <p className="eyebrow">{eyebrow}</p>
    <h3>{title}</h3>
    <p>{body}</p>
  </article>
}

function Home({ navigate }) {
  return <main>
    <section className="hero shell">
      <div className="hero-copy">
        <div className="eyebrow eyebrow-red"><span className="eyebrow-line"/> WINDOWS DEVICE UTILITY</div>
        <h1>Device workflows.<br/><span>One place.</span></h1>
        <p className="hero-description">My Windows tool for Apple device activation, setup options, local update controls, and diagnostics.</p>
        <div className="hero-actions">
          <a href={RELEASES_URL} className="button button-primary" target="_blank" rel="noreferrer">Download latest release <Icon name="download" size={17}/></a>
          <button className="button button-secondary" onClick={() => navigate('docs')}>Read the documentation <Icon name="arrow" size={17}/></button>
        </div>
        <div className="hero-footnote"><span className="tiny-mark"/> Open source <span className="dot-separator">·</span> Windows x64 <span className="dot-separator">·</span> WinUI 3 / .NET 10</div>
      </div>
      <div className="hero-art-wrap">
        <div className="hero-art-label"><span>OFFICIAL PROJECT BRANDING</span><span>01 / 04</span></div>
        <img className="hero-art" src="./assets/omni-banner.webp" alt="OmniActivator red textured brand banner" />
        <div className="art-caption"><span>OMNI ACTIVATOR</span><span>DEVICE ACTIVATION & MANAGEMENT</span></div>
      </div>
    </section>

    <div className="shell"><GitHubStats /></div>

    <section className="section shell feature-section" id="features">
      <div className="section-heading">
        <div><p className="eyebrow">WHAT IT DOES</p><h2>Useful tools.<br/><span>Clear workflows.</span></h2></div>
        <p className="section-intro">I built OmniActivator to bring device activation and useful iOS management tools together in one clean Windows interface.</p>
      </div>
      <div className="feature-grid">
        <FeatureCard icon="phone" eyebrow="DEVICE DASHBOARD" title="Device detection" body="Read model, product type, iOS version, build, identifiers, connection state, and a live screenshot when available." />
        <FeatureCard icon="terminal" eyebrow="TWO PATHS" title="Activation workflows" body="Use the checkm8 / SSH path for compatible jailbroken devices, or the separate A5/A6 Wi-Fi media-download path." />
        <FeatureCard icon="check" eyebrow="OPTIONAL STEP" title="Skip Setup Assistant" body="Optionally complete setup after activation has been verified. This setting is off by default." />
        <FeatureCard icon="wifi" eyebrow="LOCAL DEVICE CONTROL" title="OTA update controls" body="Inspect supervision and MDM status, and use the reversible local OTA block on compatible rootful checkm8 devices." />
        <FeatureCard icon="info" eyebrow="VISIBILITY" title="Diagnostics & logs" body="Copy device details, review recent logs, open the logs directory, and reset the cached SSH session password." />
        <FeatureCard icon="shield" eyebrow="USER EXPERIENCE" title="Completion & appearance" body="Receive an on-device completion alert on supported devices and choose System, Light, or Dark appearance." />
      </div>
    </section>

    <section className="red-callout shell">
      <div className="callout-number">02</div>
      <div><p className="eyebrow">START HERE</p><h2>Check your device<br/>before you begin.</h2><p>Choose the activation path for your device family. The checkm8 / SSH method and the A5/A6 Wi-Fi method have separate requirements.</p></div>
      <button className="button button-light" onClick={() => navigate('compatibility')}>View compatibility <Icon name="arrow" size={17}/></button>
    </section>

    <section className="section shell preview-section">
      <div className="section-heading compact-heading">
        <div><p className="eyebrow">DOCUMENTATION</p><h2>Answers, not guesswork.</h2></div>
        <button className="text-link" onClick={() => navigate('docs')}>Open full guide <Icon name="arrow" size={16}/></button>
      </div>
      <div className="preview-grid">
        <div className="preview-item"><span>01</span><div><h3>Passcode & Face ID</h3><p>What to do after the bypass is complete.</p></div><Icon name="arrow" size={18}/></div>
        <div className="preview-item"><span>02</span><div><h3>Jailbreak requirements</h3><p>How the checkm8 / SSH path is prepared.</p></div><Icon name="arrow" size={18}/></div>
        <div className="preview-item"><span>03</span><div><h3>Device not detected</h3><p>USB, Apple Devices, and trust-pairing checks.</p></div><Icon name="arrow" size={18}/></div>
      </div>
    </section>
  </main>
}

function PageIntro({ index, kicker, title, description }) {
  return <div className="page-intro shell">
    <div className="eyebrow"><span className="eyebrow-line"/>{kicker}</div>
    <div className="page-intro-row"><h1>{title}</h1><p>{description}</p></div>
    <span className="page-index">{index}</span>
  </div>
}

function Docs({ navigate }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [openFaq, setOpenFaq] = useState(0)
  const categories = ['All', ...new Set(faqs.map(faq => faq.category))]
  const filteredFaqs = useMemo(() => faqs.filter(faq => {
    const matchesCategory = category === 'All' || faq.category === category
    const matchesSearch = `${faq.question} ${faq.answer}`.toLowerCase().includes(query.toLowerCase())
    return matchesCategory && matchesSearch
  }), [category, query])

  return <main>
    <PageIntro index="02 / 04" kicker="DOCUMENTATION" title={<>The field guide<span>.</span></>} description="Find answers to common questions, review the requirements, and follow the correct workflow for your device family." />
    <section className="shell docs-layout">
      <aside className="docs-sidebar">
        <p className="eyebrow">ON THIS PAGE</p>
        <button onClick={() => document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' })}>Frequently asked questions</button>
        <button onClick={() => document.getElementById('checkm8-guide')?.scrollIntoView({ behavior: 'smooth' })}>Checkm8 / SSH guide</button>
        <button onClick={() => document.getElementById('a5-guide')?.scrollIntoView({ behavior: 'smooth' })}>A5/A6 Wi-Fi guide</button>
        <button onClick={() => document.getElementById('before-starting')?.scrollIntoView({ behavior: 'smooth' })}>Before you start</button>
        <div className="sidebar-note"><Icon name="info" size={18}/><p>Always confirm support for your exact model and firmware before starting an operation.</p></div>
      </aside>
      <div className="docs-main">
        <section className="doc-block" id="faq">
          <div className="doc-title-row"><div><p className="eyebrow">01 — QUICK ANSWERS</p><h2>Frequently asked questions</h2></div><span className="doc-count">{filteredFaqs.length.toString().padStart(2, '0')} RESULTS</span></div>
          <div className="faq-controls">
            <label className="search-box"><span className="sr-only">Search documentation</span><span className="search-symbol">⌕</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search a question or keyword…" /></label>
            <div className="category-row" aria-label="Filter questions by topic">{categories.map(item => <button key={item} className={category === item ? 'filter-chip selected' : 'filter-chip'} onClick={() => { setCategory(item); setOpenFaq(0) }}>{item}</button>)}</div>
          </div>
          <div className="faq-list">
            {filteredFaqs.length ? filteredFaqs.map((faq, index) => {
              const isOpen = openFaq === index
              return <article className={`faq-item ${isOpen ? 'expanded' : ''}`} key={faq.question}>
                <button className="faq-question" onClick={() => setOpenFaq(isOpen ? -1 : index)} aria-expanded={isOpen}>
                  <span className="faq-category">{faq.category}</span><strong>{faq.question}</strong><span className="faq-toggle">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && <div className="faq-answer"><p>{faq.answer}</p></div>}
              </article>
            }) : <div className="empty-state"><strong>No matching questions.</strong><p>Try another keyword or select a different topic.</p><button className="text-link" onClick={() => { setQuery(''); setCategory('All') }}>Clear filters</button></div>}
          </div>
        </section>

        <section className="doc-block guide-block" id="checkm8-guide">
          <div className="doc-title-row"><div><p className="eyebrow">02 — CHECKM8 / SSH PATH</p><h2>Getting started</h2></div><span className="path-tag">ROOTFUL JAILBREAK</span></div>
          <div className="guide-alert"><Icon name="info" size={19}/><p>This sequence is for compatible checkm8 / SSH devices only. Do not use these palera1n steps for the separate A5/A6 Wi-Fi path.</p></div>
          <div className="steps-list">
            {checkm8Steps.map(step => <article className="guide-step" key={step.number}><span className="step-number">{step.number}</span><div><h3>{step.title}</h3><p>{step.body}</p></div></article>)}
          </div>
          <div className="guide-footnote"><strong>Recommended:</strong> For checkm8 devices, I recommend using the latest iOS version available for your model. This is the firmware range we have focused on testing.</div>
        </section>

        <section className="doc-block guide-block" id="a5-guide">
          <div className="doc-title-row"><div><p className="eyebrow">03 — LEGACY DEVICE PATH</p><h2>A5/A6 Wi-Fi activation</h2></div><span className="path-tag path-tag-light">NO SSH REQUIRED</span></div>
          <p className="body-lead">This is a separate media-download workflow for older devices. On iPhone 4S running iOS 9.3.5 or 9.3.6, no jailbreak is required. Connect the PC and device to the same Wi-Fi network, then use this A5/A6 page. This path does not run the checkm8 / SSH sequence.</p>
          <ol className="numbered-list">{a5Steps.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span>{step}</li>)}</ol>
          <div className="guide-footnote"><strong>Network note:</strong> The PC and device must be on the same local Wi-Fi network. Windows Firewall must allow OmniActivator on Private networks, and the USB cable must remain connected through restarts.</div>
          <button className="text-link" onClick={() => navigate('compatibility')}>See A5/A6 firmware table <Icon name="arrow" size={16}/></button>
        </section>

        <section className="doc-block" id="before-starting">
          <div className="doc-title-row"><div><p className="eyebrow">04 — CHECKLIST</p><h2>Before you start</h2></div></div>
          <div className="checklist-grid">
            {['Use a 64-bit Windows 10 PC (version 1809 or later).', 'Install Apple Devices or iTunes and connect with a working USB cable.', 'Unlock the device and accept Trust This Computer.', 'Confirm the exact model / firmware path in Compatibility.', 'Read confirmation prompts and keep a backup of important data.'].map(item => <div className="checklist-row" key={item}><span><Icon name="check" size={14}/></span>{item}</div>)}
          </div>
        </section>
      </div>
    </section>
  </main>
}

const a5Rows = [
  ['iPhone 4S', 'iPhone4,1', 'iOS 9.3.5, 9.3.6'],
  ['iPhone 5', 'iPhone5,1 · iPhone5,2', 'iOS 10.3.3, 10.3.4'],
  ['iPhone 5c', 'iPhone5,3 · iPhone5,4', 'iOS 10.3.3, 10.3.4'],
  ['iPad 2', 'iPad2,1 – iPad2,7', 'iOS 8.4.1, 9.3.5, 9.3.6 (model-specific)'],
  ['iPad 3', 'iPad3,1 – iPad3,6', 'iOS 8.4.1, 9.3.5, 9.3.6; 10.3.3 / 10.3.4 for iPad3,4 – iPad3,6'],
  ['iPod touch 5', 'iPod5,1', 'iOS 8.4.1, 9.3.5'],
]

function Compatibility() {
  return <main>
    <PageIntro index="03 / 04" kicker="DEVICE SUPPORT" title={<>Know your <span>path.</span></>} description="OmniActivator has two independent activation paths. Their device requirements are different, so use the table that matches your device family." />
    <section className="shell compatibility-content">
      <div className="compat-summary-grid">
        <article className="compat-summary compat-red"><p className="eyebrow">PATH A</p><h2>checkm8 / SSH</h2><p>For supported jailbroken devices with a working SSH session over USB.</p><div className="compat-meta"><span>Requires jailbreak</span><span>USB connection</span></div></article>
        <article className="compat-summary compat-dark"><p className="eyebrow">PATH B</p><h2>A5 / A6 Wi-Fi</h2><p>For the listed older devices and firmware. This path uses local Wi-Fi and does not require SSH.</p><div className="compat-meta"><span>No SSH</span><span>Same Wi-Fi network</span></div></article>
      </div>
      <section className="compat-block">
        <div className="doc-title-row"><div><p className="eyebrow">01 — CHECKM8 / SSH</p><h2>Primary device family</h2></div><span className="path-tag">JAILBREAK REQUIRED</span></div>
        <div className="compat-detail-grid">
          <div><span className="detail-label">iPhone ProductType range</span><strong>iPhone 6–10</strong><p>iPhone product-type major range 6 through 10.</p></div>
          <div><span className="detail-label">Tablet range</span><strong>iPad 4–7</strong><p>iPad product-type major range 4 through 7.</p></div>
          <div><span className="detail-label">Media player range</span><strong>iPod 7–9</strong><p>iPod product-type major range 7 through 9.</p></div>
        </div>
        <div className="compat-note"><Icon name="info" size={18}/><p>I've tested checkm8 activation on iPhone 7, 7 Plus, 8, 8 Plus, and X running iOS 15 or later. I haven't tested iOS 14 or earlier because I have limited access to devices for testing. I'm working on USBLIter8 support.</p></div>
      </section>

      <section className="compat-block">
        <div className="doc-title-row"><div><p className="eyebrow">02 — A5 / A6 WI-FI</p><h2>Legacy device support</h2></div><span className="path-tag path-tag-light">FIRMWARE-SPECIFIC</span></div>
        <div className="table-wrap">
          <table className="support-table"><thead><tr><th>Device</th><th>Product type</th><th>Supported iOS versions</th></tr></thead><tbody>{a5Rows.map(row => <tr key={row[0]}><td><strong>{row[0]}</strong></td><td><code>{row[1]}</code></td><td>{row[2]}</td></tr>)}</tbody></table>
        </div>
        <div className="compat-note"><Icon name="info" size={18}/><p>These are the A5/A6 device and firmware combinations supported by OmniActivator. The A5/A6 activation page checks the device and firmware before starting the process.</p></div>
      </section>

      <section className="compat-block usb-section">
        <div><p className="eyebrow">IN DEVELOPMENT</p><h2>USBLIter8 devices</h2><p>I'm working on adding support for USBLIter8 devices. I'll announce it when it's ready.</p></div>
        <a className="button button-secondary" href={REPO_URL} target="_blank" rel="noreferrer">Follow project updates <Icon name="external" size={16}/></a>
      </section>
    </section>
  </main>
}

function About() {
  return <main>
    <PageIntro index="04 / 04" kicker="ABOUT THE PROJECT" title={<>Built around <span>clarity.</span></>} description="OmniActivator brings device detection, activation options, and related iOS management tools into one Windows application." />
    <section className="shell about-content">
      <div className="about-lead">
        <div><p className="eyebrow">PROJECT OVERVIEW</p><h2>A Windows desktop application for supported Apple devices.</h2></div>
        <div><p>OmniActivator is built with WinUI 3 / Windows App SDK on .NET 10 (x64). It is distributed as a self-contained publish folder and a Windows Installer package.</p><p>Its feature set includes two independent activation paths, optional setup completion, local OTA controls, diagnostics, and a supported-device dashboard.</p></div>
      </div>
      <div className="about-facts">
        <div><span>PLATFORM</span><strong>Windows 10 x64+</strong></div>
        <div><span>FRAMEWORK</span><strong>.NET 10 / WinUI 3</strong></div>
        <div><span>INSTALLER</span><strong>Self-contained / MSI</strong></div>
        <div><span>LICENSE SERVICE</span><strong>No licensing server</strong></div>
      </div>
      <div className="about-two-col">
        <article className="about-card">
          <p className="eyebrow">PRIVACY & NETWORKING</p><h3>Local-first operation</h3>
          <p>OmniActivator runs locally. It does not send telemetry or analytics, check for updates, contact a licensing server, or use an external activation API. The checkm8 path connects over USB, while the A5/A6 path uses a temporary local service on the same Wi-Fi network as the PC.</p>
          <p>An internet connection is needed when building from source to restore NuGet packages. The installed application does not need an online activation or licensing service.</p>
        </article>
        <article className="about-card">
          <p className="eyebrow">IMPORTANT DISTINCTION</p><h3>Not every feature fits every device</h3>
          <p>OTA blocking is a reversible local change supported only on compatible rootful checkm8 / SSH devices. Apple MDM / DDM controls are not provided by this application. The A5/A6 path does not support the local OTA-block mechanism.</p>
          <p>Skip Setup is optional and runs only after activation has been verified. On the A5/A6 path, the related preference change is one-way.</p>
        </article>
      </div>
      <div className="credits-block">
        <div><p className="eyebrow">CREDITS</p><h2>People behind the project</h2></div>
        <div className="credit-person"><div className="credit-avatar">20</div><div><strong>20obb</strong><span>Project owner & lead developer — original idea, application code, software modifications, and testing.</span><a href="https://github.com/20obb" target="_blank" rel="noreferrer">GitHub profile <Icon name="external" size={14}/></a></div></div>
        <div className="credit-person"><div className="credit-avatar">MX</div><div><strong>mxaimkerr</strong><span>Support & testing — promotion, debugging assistance, and testing.</span><a href="https://github.com/mxaimkerr" target="_blank" rel="noreferrer">GitHub profile <Icon name="external" size={14}/></a></div></div>
      </div>
      <div className="disclaimer"><Icon name="info" size={20}/><p>OmniActivator is an independent project and is not affiliated with, endorsed by, or sponsored by Apple Inc. Use the tool only with devices you own or have permission to manage.</p></div>
    </section>
  </main>
}

function Footer({ navigate }) {
  return <footer className="site-footer">
    <div className="shell footer-main">
      <div className="footer-brand"><img src="./assets/omni-logo.webp" alt=""/><div><strong>OMNI ACTIVATOR</strong><span>DOCUMENTATION / WINDOWS</span></div></div>
      <p>Built and tested for supported Apple devices.</p>
      <div className="footer-links"><button onClick={() => navigate('docs')}>Documentation</button><button onClick={() => navigate('compatibility')}>Compatibility</button><a href={REPO_URL} target="_blank" rel="noreferrer">GitHub <Icon name="external" size={14}/></a></div>
    </div>
    <div className="shell footer-bottom"><span>© {new Date().getFullYear()} OmniActivator Project</span><span>Independent project · Not affiliated with Apple Inc.</span></div>
  </footer>
}

export default function App() {
  const [page, setPage] = useState(() => window.location.hash.replace('#', '') || 'home')
  useEffect(() => {
    const sync = () => setPage(window.location.hash.replace('#', '') || 'home')
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  const navigate = (next) => {
    if (window.location.hash !== `#${next}`) window.location.hash = next
    setPage(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const safePage = ['home', 'docs', 'compatibility', 'about'].includes(page) ? page : 'home'
  return <div className="app-shell">
    <Header page={safePage} navigate={navigate}/>
    {safePage === 'home' && <Home navigate={navigate}/>}
    {safePage === 'docs' && <Docs navigate={navigate}/>}
    {safePage === 'compatibility' && <Compatibility/>}
    {safePage === 'about' && <About/>}
    <Footer navigate={navigate}/>
  </div>
}
