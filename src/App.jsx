import { useEffect, useState } from 'react'
import { LANGUAGES, translations, detectLanguage, interpolate } from './i18n/index.js'
import { Icon } from './icons.jsx'
import { Docs, Compatibility, About } from './pages.jsx'

const OWNER = 'Omni-Activator'
const REPO = 'omni-activator-tool'
const REPO_URL = `https://github.com/${OWNER}/${REPO}`
const RELEASES_URL = `${REPO_URL}/releases/latest`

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

function formatCount(value, locale) {
  return value === null || value === undefined ? '—' : new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 1 }).format(value)
}

function Header({ page, navigate, t, lang, onLanguageChange }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const items = [ ['home', t.nav.home], ['docs', t.nav.docs], ['compatibility', t.nav.compatibility], ['about', t.nav.about] ]
  const go = (id) => { navigate(id); setMenuOpen(false) }
  return <header className="site-header">
    <div className="header-inner shell">
      <button className="brand-lockup" onClick={() => go('home')} aria-label="OmniActivator">
        <img src="./assets/omni-logo.webp" alt="OmniActivator logo" />
        <span className="brand-caption"><strong>OMNI</strong><small>{t.brand.caption}</small></span>
      </button>
      <div className="header-tools">
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label={t.nav.main}>
          {items.map(([id, label]) => <button key={id} className={page === id ? 'nav-link active' : 'nav-link'} onClick={() => go(id)}>{label}</button>)}
          <a className="nav-github" href={REPO_URL} target="_blank" rel="noreferrer">{t.nav.github} <Icon name="external" size={15}/></a>
        </nav>
        <label className="lang-switch" title={t.nav.language}>
          <Icon name="globe" size={15}/>
          <span className="sr-only">{t.nav.language}</span>
          <select value={lang} onChange={event => onLanguageChange(event.target.value)} aria-label={t.nav.language}>
            {LANGUAGES.map(language => <option key={language.code} value={language.code}>{language.label}</option>)}
          </select>
        </label>
        <button className="mobile-menu" onClick={() => setMenuOpen(value => !value)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
          <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
        </button>
      </div>
    </div>
  </header>
}

function GitHubStats({ t, locale }) {
  const { status, stars, forks, watchers, updatedAt, refresh } = useGitHubStats()
  const rows = [
    { label: t.stats.stars, value: stars, icon: 'star' },
    { label: t.stats.forks, value: forks, icon: 'fork' },
    { label: t.stats.watchers, value: watchers, icon: 'info' },
  ]
  const time = updatedAt ? updatedAt.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' }) : ''
  return <section className="stats-panel" aria-label={t.stats.aria}>
    <div className="stats-topline">
      <div className="stats-repo"><span className="live-dot"/><span dir="ltr">{OWNER} / <strong>{REPO}</strong></span><span className="live-label">{status === 'live' ? t.stats.live : status === 'loading' ? t.stats.connecting : t.stats.unavailable}</span></div>
      <button className="refresh-button" onClick={refresh} aria-label={t.stats.refreshAria}><Icon name="refresh" size={15}/> {t.stats.refresh}</button>
    </div>
    <div className="stats-grid">
      {rows.map(row => <div className="stat-cell" key={row.icon}>
        <span className="stat-icon"><Icon name={row.icon} size={18}/></span>
        <span className="stat-value">{status === 'loading' ? '…' : status === 'unavailable' ? '—' : formatCount(row.value, locale)}</span>
        <span className="stat-label">{row.label}</span>
      </div>)}
    </div>
    <div className="stats-bottom">
      <span>{status === 'live' ? interpolate(t.stats.updated, { time }) : status === 'loading' ? t.stats.fetching : t.stats.error}</span>
      <a href={REPO_URL} target="_blank" rel="noreferrer">{t.stats.openRepo} <Icon name="arrow" size={14}/></a>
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

function Home({ navigate, t, locale }) {
  return <main>
    <section className="hero shell">
      <div className="hero-copy">
        <div className="eyebrow eyebrow-red"><span className="eyebrow-line"/> {t.hero.eyebrow}</div>
        <h1>{t.hero.title1}<br/><span>{t.hero.title2}</span></h1>
        <p className="hero-description">{t.hero.description}</p>
        <div className="hero-actions">
          <a href={RELEASES_URL} className="button button-primary" target="_blank" rel="noreferrer">{t.hero.download} <Icon name="download" size={17}/></a>
          <button className="button button-secondary" onClick={() => navigate('docs')}>{t.hero.readDocs} <Icon name="arrow" size={17}/></button>
        </div>
        <div className="hero-footnote"><span className="tiny-mark"/> {t.hero.openSource} <span className="dot-separator">·</span> {t.hero.windows} <span className="dot-separator">·</span> {t.hero.framework}</div>
      </div>
      <div className="hero-art-wrap">
        <div className="hero-art-label"><span>{t.hero.artLabel}</span><span dir="ltr">{t.hero.artIndex}</span></div>
        <img className="hero-art" src="./assets/omni-banner.webp" alt="OmniActivator red textured brand banner" />
        <div className="art-caption"><span>{t.hero.artCaptionLeft}</span><span>{t.hero.artCaptionRight}</span></div>
      </div>
    </section>

    <div className="shell"><GitHubStats t={t} locale={locale}/></div>

    <section className="section shell feature-section" id="features">
      <div className="section-heading">
        <div><p className="eyebrow">{t.features.eyebrow}</p><h2>{t.features.title1}<br/><span>{t.features.title2}</span></h2></div>
        <p className="section-intro">{t.features.intro}</p>
      </div>
      <div className="feature-grid">
        {t.features.cards.map(card => <FeatureCard key={card.icon} icon={card.icon} eyebrow={card.eyebrow} title={card.title} body={card.body} />)}
      </div>
    </section>

    <section className="red-callout shell">
      <div className="callout-number">{t.callout.number}</div>
      <div><p className="eyebrow">{t.callout.eyebrow}</p><h2>{t.callout.title1}<br/>{t.callout.title2}</h2><p>{t.callout.body}</p></div>
      <button className="button button-light" onClick={() => navigate('compatibility')}>{t.callout.button} <Icon name="arrow" size={17}/></button>
    </section>

    <section className="section shell preview-section">
      <div className="section-heading compact-heading">
        <div><p className="eyebrow">{t.preview.eyebrow}</p><h2>{t.preview.title}</h2></div>
        <button className="text-link" onClick={() => navigate('docs')}>{t.preview.link} <Icon name="arrow" size={16}/></button>
      </div>
      <div className="preview-grid">
        {t.preview.items.map((item, index) => <button type="button" className="preview-item" key={item.title} onClick={() => navigate('docs', { faq: item.faq })}><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{item.title}</h3><p>{item.body}</p></div><Icon name="arrow" size={18}/></button>)}
      </div>
    </section>
  </main>
}

function Footer({ navigate, t }) {
  return <footer className="site-footer">
    <div className="shell footer-main">
      <div className="footer-brand"><img src="./assets/omni-logo.webp" alt=""/><div><strong>OMNI ACTIVATOR</strong><span>{t.footer.brandSub}</span></div></div>
      <p>{t.footer.tagline}</p>
      <div className="footer-links"><button onClick={() => navigate('docs')}>{t.footer.docs}</button><button onClick={() => navigate('compatibility')}>{t.footer.compatibility}</button><a href={REPO_URL} target="_blank" rel="noreferrer">{t.footer.github} <Icon name="external" size={14}/></a></div>
    </div>
    <div className="shell footer-bottom"><span>{interpolate(t.footer.copyright, { year: new Date().getFullYear() })}</span><span>{t.footer.independent}</span></div>
  </footer>
}

export default function App() {
  const [lang, setLang] = useState(() => detectLanguage())
  const [page, setPage] = useState(() => window.location.hash.replace('#', '') || 'home')
  const [faqFocus, setFaqFocus] = useState(null)
  const t = translations[lang]

  useEffect(() => {
    const sync = () => setPage(window.location.hash.replace('#', '') || 'home')
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.lang = t.htmlLang
    root.dir = t.dir
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
  }, [lang, t])

  const changeLanguage = (next) => {
    if (!translations[next]) return
    setLang(next)
    try { window.localStorage.setItem('omni-lang', next) } catch { /* Storage may be blocked; the choice still applies for this visit. */ }
  }

  const navigate = (next, options = {}) => {
    if (window.location.hash !== `#${next}`) window.location.hash = next
    if (options.faq !== undefined) setFaqFocus(previous => ({ index: options.faq, nonce: (previous?.nonce || 0) + 1 }))
    else setFaqFocus(null)
    setPage(next)
    if (options.faq === undefined) window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const safePage = ['home', 'docs', 'compatibility', 'about'].includes(page) ? page : 'home'

  return <div className="app-shell">
    <Header page={safePage} navigate={navigate} t={t} lang={lang} onLanguageChange={changeLanguage}/>
    {safePage === 'home' && <Home navigate={navigate} t={t} locale={t.locale}/>}
    {safePage === 'docs' && <Docs navigate={navigate} t={t} focusFaq={faqFocus}/>}
    {safePage === 'compatibility' && <Compatibility t={t}/>}
    {safePage === 'about' && <About t={t}/>}
    <Footer navigate={navigate} t={t}/>
  </div>
}
