import { useEffect, useMemo, useState } from 'react'
import { FAQ_CATEGORIES, interpolate } from './i18n/index.js'
import { Icon } from './icons.jsx'

function PageIntro({ index, kicker, title, accent, description }) {
  return <div className="page-intro shell">
    <div className="eyebrow"><span className="eyebrow-line"/>{kicker}</div>
    <div className="page-intro-row"><h1>{title}<span>{accent}</span></h1><p>{description}</p></div>
    <span className="page-index" dir="ltr">{index}</span>
  </div>
}

export function Docs({ navigate, t, focusFaq }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [openFaq, setOpenFaq] = useState(0)

  useEffect(() => {
    if (!focusFaq) return
    setCategory('all')
    setQuery('')
    setOpenFaq(focusFaq.index)
    const frame = requestAnimationFrame(() => {
      document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [focusFaq])

  const docs = t.docs
  const categories = ['all', ...FAQ_CATEGORIES.filter(id => docs.faq.items.some(item => item.category === id))]
  const filteredFaqs = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return docs.faq.items.filter(faq => {
      const matchesCategory = category === 'all' || faq.category === category
      const matchesSearch = `${faq.question} ${faq.answer}`.toLowerCase().includes(needle)
      return matchesCategory && matchesSearch
    })
  }, [category, query, docs])

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  const results = interpolate(docs.faq.results, { count: String(filteredFaqs.length).padStart(2, '0') })

  return <main>
    <PageIntro index={docs.index} kicker={docs.kicker} title={docs.title} accent={docs.accent} description={docs.description} />
    <section className="shell docs-layout">
      <aside className="docs-sidebar">
        <p className="eyebrow">{docs.sidebar.eyebrow}</p>
        <button onClick={() => scrollTo('faq')}>{docs.sidebar.faq}</button>
        <button onClick={() => scrollTo('checkm8-guide')}>{docs.sidebar.checkm8}</button>
        <button onClick={() => scrollTo('a5-guide')}>{docs.sidebar.a5}</button>
        <button onClick={() => scrollTo('before-starting')}>{docs.sidebar.before}</button>
        <div className="sidebar-note"><Icon name="info" size={18}/><p>{docs.sidebar.note}</p></div>
      </aside>
      <div className="docs-main">
        <section className="doc-block" id="faq">
          <div className="doc-title-row"><div><p className="eyebrow">{docs.faq.eyebrow}</p><h2>{docs.faq.title}</h2></div><span className="doc-count">{results}</span></div>
          <div className="faq-controls">
            <label className="search-box"><span className="sr-only">{docs.faq.searchLabel}</span><span className="search-symbol">⌕</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder={docs.faq.searchPlaceholder} /></label>
            <div className="category-row" aria-label={docs.faq.searchLabel}>{categories.map(item => <button key={item} className={category === item ? 'filter-chip selected' : 'filter-chip'} onClick={() => { setCategory(item); setOpenFaq(0) }}>{docs.faq.categories[item]}</button>)}</div>
          </div>
          <div className="faq-list">
            {filteredFaqs.length ? filteredFaqs.map((faq, index) => {
              const isOpen = openFaq === index
              return <article className={`faq-item ${isOpen ? 'expanded' : ''}`} key={faq.question}>
                <button className="faq-question" onClick={() => setOpenFaq(isOpen ? -1 : index)} aria-expanded={isOpen}>
                  <span className="faq-category">{docs.faq.categories[faq.category]}</span><strong>{faq.question}</strong><span className="faq-toggle">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && <div className="faq-answer"><p>{faq.answer}</p></div>}
              </article>
            }) : <div className="empty-state"><strong>{docs.empty.title}</strong><p>{docs.empty.body}</p><button className="text-link" onClick={() => { setQuery(''); setCategory('all') }}>{docs.empty.clear}</button></div>}
          </div>
        </section>

        <section className="doc-block guide-block" id="checkm8-guide">
          <div className="doc-title-row"><div><p className="eyebrow">{docs.checkm8.eyebrow}</p><h2>{docs.checkm8.title}</h2></div><span className="path-tag">{docs.checkm8.tag}</span></div>
          <div className="guide-alert"><Icon name="info" size={19}/><p>{docs.checkm8.alert}</p></div>
          <div className="steps-list">
            {docs.checkm8.steps.map(step => <article className="guide-step" key={step.number}><span className="step-number">{step.number}</span><div><h3>{step.title}</h3><p>{step.body}</p></div></article>)}
          </div>
          <div className="guide-footnote"><strong>{docs.checkm8.footnoteStrong}</strong>{docs.checkm8.footnote}</div>
        </section>

        <section className="doc-block guide-block" id="a5-guide">
          <div className="doc-title-row"><div><p className="eyebrow">{docs.a5.eyebrow}</p><h2>{docs.a5.title}</h2></div><span className="path-tag path-tag-light">{docs.a5.tag}</span></div>
          <p className="body-lead">{docs.a5.lead}</p>
          <ol className="numbered-list">{docs.a5.steps.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span>{step}</li>)}</ol>
          <div className="guide-footnote"><strong>{docs.a5.footnoteStrong}</strong>{docs.a5.footnote}</div>
          <button className="text-link" onClick={() => navigate('compatibility')}>{docs.a5.link} <Icon name="arrow" size={16}/></button>
        </section>

        <section className="doc-block" id="before-starting">
          <div className="doc-title-row"><div><p className="eyebrow">{docs.before.eyebrow}</p><h2>{docs.before.title}</h2></div></div>
          <div className="checklist-grid">
            {docs.before.items.map(item => <div className="checklist-row" key={item}><span><Icon name="check" size={14}/></span>{item}</div>)}
          </div>
        </section>
      </div>
    </section>
  </main>
}

export function Compatibility({ t }) {
  const c = t.compat
  return <main>
    <PageIntro index={c.index} kicker={c.kicker} title={c.title} accent={c.accent} description={c.description} />
    <section className="shell compatibility-content">
      <div className="compat-summary-grid">
        {c.summaries.map((summary, index) => <article key={summary.title} className={`compat-summary ${index === 0 ? 'compat-red' : 'compat-dark'}`}>
          <p className="eyebrow">{summary.eyebrow}</p>
          <h2>{summary.title}</h2>
          <p>{summary.body}</p>
          <div className="compat-meta">{summary.meta.map(item => <span key={item}>{item}</span>)}</div>
        </article>)}
      </div>
      <section className="compat-block">
        <div className="doc-title-row"><div><p className="eyebrow">{c.checkm8.eyebrow}</p><h2>{c.checkm8.title}</h2></div><span className="path-tag">{c.checkm8.tag}</span></div>
        <div className="compat-detail-grid">
          {c.checkm8.details.map(detail => <div key={detail.title}><span className="detail-label">{detail.label}</span><strong>{detail.title}</strong><p>{detail.body}</p></div>)}
        </div>
        <div className="compat-note"><Icon name="info" size={18}/><p>{c.checkm8.note}</p></div>
      </section>

      <section className="compat-block">
        <div className="doc-title-row"><div><p className="eyebrow">{c.a5.eyebrow}</p><h2>{c.a5.title}</h2></div><span className="path-tag path-tag-light">{c.a5.tag}</span></div>
        <div className="table-wrap">
          <table className="support-table"><thead><tr>{c.a5.headers.map(header => <th key={header}>{header}</th>)}</tr></thead><tbody>{c.a5.rows.map(row => <tr key={row[0]}><td><strong>{row[0]}</strong></td><td><code>{row[1]}</code></td><td>{row[2]}</td></tr>)}</tbody></table>
        </div>
        <div className="compat-note"><Icon name="info" size={18}/><p>{c.a5.note}</p></div>
      </section>

      <section className="compat-block usb-section">
        <div><p className="eyebrow">{c.usb.eyebrow}</p><h2>{c.usb.title}</h2><p>{c.usb.body}</p></div>
        <a className="button button-secondary" href="https://github.com/Omni-Activator/omni-activator-tool" target="_blank" rel="noreferrer">{c.usb.button} <Icon name="external" size={16}/></a>
      </section>
    </section>
  </main>
}

const CREDIT_INITIALS = ['20', 'MX']

export function About({ t }) {
  const a = t.about
  return <main>
    <PageIntro index={a.index} kicker={a.kicker} title={a.title} accent={a.accent} description={a.description} />
    <section className="shell about-content">
      <div className="about-lead">
        <div><p className="eyebrow">{a.lead.eyebrow}</p><h2>{a.lead.heading}</h2></div>
        <div><p>{a.lead.p1}</p><p>{a.lead.p2}</p></div>
      </div>
      <div className="about-facts">
        {a.facts.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}
      </div>
      <div className="about-two-col">
        {a.cards.map(card => <article className="about-card" key={card.title}>
          <p className="eyebrow">{card.eyebrow}</p><h3>{card.title}</h3>
          <p>{card.p1}</p>
          <p>{card.p2}</p>
        </article>)}
      </div>
      <div className="credits-block">
        <div><p className="eyebrow">{a.credits.eyebrow}</p><h2>{a.credits.title}</h2></div>
        {a.credits.people.map((person, index) => <div className="credit-person" key={person.name}><div className="credit-avatar">{CREDIT_INITIALS[index]}</div><div><strong>{person.name}</strong><span>{person.role}</span><a href={index === 0 ? 'https://github.com/20obb' : 'https://github.com/mxaimkerr'} target="_blank" rel="noreferrer">{person.link} <Icon name="external" size={14}/></a></div></div>)}
      </div>
      <div className="disclaimer"><Icon name="info" size={20}/><p>{a.disclaimer}</p></div>
    </section>
  </main>
}
