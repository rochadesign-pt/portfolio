import { useEffect, useState } from 'react'
import { useLang } from '../lib/i18n'
import { Logo, Eyebrow, Tbc } from '../components/ui'
import SignalField from '../components/SignalField'
import MethodIcon from '../components/MethodIcon'
import DotPlate from '../components/DotPlate'
import { hero, statement, clients, services, method, about, works, proof, sprint, contact, cases, studio } from '../data/site'

/*
  Rocha studio deck, built from the site itself (same tokens, type, motif and icons).
  1920×1080 stage, scaled to the window. ←/→, space, Home/End; F = fullscreen.
  ?print → every slide stacked at 1920×1080 for PDF export (reduced motion = end state).
*/

const W = 1920, H = 1080
const PRINT = typeof location !== 'undefined' && new URLSearchParams(location.search).has('print')

function Chrome({ n, total, section }) {
  return (
    <>
      <div className="d-top">
        <Logo className="d-logo" />
        <span className="d-mono">Studio deck 2026</span>
        <span className="d-mono">
          <span className="d-fg">{String(n).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
        </span>
      </div>
      <div className="d-bottom">
        <span className="d-mono">{section}</span>
        <span className="d-mono">rochadesign.pt</span>
      </div>
    </>
  )
}

const img = (w) => w.image
const workBy = (slug) => works.find((w) => w.slug === slug)

export default function Deck() {
  const { t } = useLang()

  const slides = [
    // 01 Cover ------------------------------------------------------------
    {
      section: 'Rocha Design Studio',
      body: (
        <div className="d-cover">
          <SignalField layout="hero" />
          <div className="d-cover-copy">
            <Eyebrow index="00">{t(hero.eyebrow)}</Eyebrow>
            <h1 className="d-xl">We build<br />what’s next.</h1>
            <p className="d-lead muted">{t(hero.sub)}</p>
          </div>
          <div className="d-cover-meta">
            <span className="d-mono"><i className="d-dot" />Based in {studio.place}</span>
            <span className="d-mono">Brand · Product · Web · Automation</span>
          </div>
        </div>
      ),
    },
    // 02 Statement ---------------------------------------------------------
    {
      section: 'About',
      body: (
        <div className="d-pad d-statement">
          <Eyebrow index="01">About</Eyebrow>
          <h2 className="d-l">
            An AI-native design and product studio.{' '}
            <span className="muted">Brand, product, web and automation. One team, from first sketch to launch.</span>
          </h2>
          <div className="d-rule-row">
            <div><span className="d-mono">What we do</span><p>{t(hero.sub)}</p></div>
            <div><span className="d-mono">How</span><p>{t(statement.text)}</p></div>
            <div><span className="d-mono">Where</span><p>{studio.place}, Portugal. Working with clients in Portugal and abroad.</p></div>
          </div>
        </div>
      ),
    },
    // 03 Proof -------------------------------------------------------------
    {
      section: 'In numbers',
      body: (
        <div className="d-pad d-proof">
          <Eyebrow index="02">In numbers</Eyebrow>
          <h2 className="d-l">Products people use. <span className="muted">Brands that hold up.</span></h2>
          <div className="d-stats">
            {proof.map((p, i) => (
              <div key={i} className="d-stat">
                <span className="d-mono">{t(p.label)}</span>
                <span className={`d-stat-v ${i === 0 ? 'd-signal' : ''}`}>
                  {p.value != null ? <><Tbc v={p.value} />{p.suffix}</> : t(p.text)}
                </span>
              </div>
            ))}
          </div>
          <div className="d-clients">
            <span className="d-mono">{t(clients.label)}</span>
            <div>{clients.names.map((c) => <span key={c}>{c}</span>)}</div>
          </div>
        </div>
      ),
    },
    // 04 Services ----------------------------------------------------------
    {
      section: 'What we do',
      body: (
        <div className="d-pad d-services">
          <div className="d-head">
            <Eyebrow index="03">What we do</Eyebrow>
            <h2 className="d-l">Four disciplines. <span className="muted">One team.</span></h2>
          </div>
          <div className="d-grid4">
            {services.map((s, i) => (
              <div key={s.icon} className="d-cell">
                <div className="d-cell-top">
                  <span className="d-mono">0{i + 1}</span>
                  <MethodIcon kind={s.icon} active={i === 0} />
                </div>
                <h3 className="d-m">{t(s.name)}.</h3>
                <p className="muted">{t(s.line)}</p>
                <ul className="d-caps">{s.caps.map((c) => <li key={c}>{c}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    // 05 Method ------------------------------------------------------------
    {
      section: 'How we work',
      body: (
        <div className="d-pad d-method">
          <div className="d-head d-head-split">
            <div>
              <Eyebrow index="04">How we work</Eyebrow>
              <h2 className="d-l">Signal to system.</h2>
            </div>
            <p className="d-lead muted">{t(method.intro)}</p>
          </div>
          <div className="d-grid4">
            {method.steps.map((s, i) => (
              <div key={s.n} className="d-cell">
                <div className="d-cell-top">
                  <span className="d-mono">{s.n}</span>
                  <MethodIcon kind={s.icon} active={i === 0} />
                </div>
                <h3 className="d-m">{t(s.name)}</h3>
                <p className="muted">{t(s.line)}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    // 06 AI ------------------------------------------------------------------
    {
      section: 'How we work',
      body: (
        <div className="d-pad d-ai">
          <div className="d-head d-head-split">
            <div>
              <Eyebrow index="05">AI in the workflow</Eyebrow>
              <h2 className="d-l">Where AI <span className="muted">actually helps.</span></h2>
            </div>
            <p className="d-lead muted">AI is part of how we work, not the pitch. It widens what we can explore and test. People make every decision.</p>
          </div>
          <div className="d-grid3">
            {about.ai.map((a, i) => (
              <div key={i} className="d-cell">
                <div className="d-cell-top">
                  <span className="d-mono">0{i + 1}</span>
                  <MethodIcon kind={['signal', 'product', 'automation'][i]} active={i === 1} />
                </div>
                <h3 className="d-m">{t(a.name)}</h3>
                <p className="muted">{t(a.line)}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    // 07 Work index -----------------------------------------------------------
    {
      section: 'Selected work',
      body: (
        <div className="d-pad d-work">
          <div className="d-head d-head-split">
            <div>
              <Eyebrow index="06">Selected work</Eyebrow>
              <h2 className="d-l">Name. <span className="muted">Result.</span></h2>
            </div>
            <p className="d-lead muted">Products, platforms and brands we designed and built.</p>
          </div>
          <div className="d-work-grid">
            {works.map((w) => (
              <figure key={w.slug}>
                <div className="d-frame">{img(w) ? <img src={img(w)} alt="" /> : <DotPlate seed={5} />}</div>
                <figcaption><b>{w.name}.</b> <span className="muted">{t(w.result)}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      ),
    },
    // 08 Ecoxperience ----------------------------------------------------------
    {
      section: 'Case · Ecoxperience',
      body: (
        <div className="d-case">
          <div className="d-case-img"><img src="/works/ecoxperience/store-product.webp" alt="" /></div>
          <div className="d-case-side">
            <Eyebrow index="07">Case · E-commerce</Eyebrow>
            <h2 className="d-l">Ecoxperience. <span className="muted">{t(workBy('ecoxperience').result)}</span></h2>
            <p className="muted">{t(cases.ecoxperience.intro)}</p>
            <div className="d-results">
              {cases.ecoxperience.results.map((r, i) => (
                <div key={i}>
                  <span className={`d-stat-v d-stat-sm ${r.signal ? 'd-signal' : ''}`}><Tbc v={r.value} /></span>
                  <span className="d-mono">{t(r.label)}</span>
                </div>
              ))}
            </div>
            <dl className="d-facts">
              <dt className="d-mono">Services</dt><dd>{cases.ecoxperience.services.join(', ')}</dd>
              <dt className="d-mono">Platform</dt><dd>{cases.ecoxperience.platform}</dd>
            </dl>
          </div>
        </div>
      ),
    },
    // 09 Ecoxperience gallery ---------------------------------------------------------
    {
      section: 'Case · Ecoxperience',
      body: (
        <div className="d-pad d-gallery">
          <div className="d-gal-main"><img src="/works/ecoxperience/store-collection.webp" alt="" /></div>
          <div className="d-gal-phones">
            {['mobile-home', 'mobile-collection', 'mobile-product'].map((m) => (
              <div key={m} className="d-phone"><img src={`/works/ecoxperience/${m}.webp`} alt="" /></div>
            ))}
          </div>
          <p className="d-quote">
            <span className="muted">{t(cases.ecoxperience.quote.lead)}</span> {t(cases.ecoxperience.quote.text)}
          </p>
        </div>
      ),
    },
    // 10 Tablō + Tenure ------------------------------------------------------------------
    {
      section: 'Selected work',
      body: (
        <div className="d-pad d-duo">
          {['tablo', 'tenure'].map((slug, i) => {
            const w = workBy(slug)
            return (
              <figure key={slug}>
                <Eyebrow index={`0${8 + i}`}>Case · {w.tags.join(', ')}</Eyebrow>
                <div className="d-frame d-frame-tall"><img src={w.image} alt="" /></div>
                <figcaption className="d-m"><b>{w.name}.</b> <span className="muted">{t(w.result)}</span></figcaption>
              </figure>
            )
          })}
        </div>
      ),
    },
    // 11 Product sprint -----------------------------------------------------------------
    {
      section: 'Ways to start',
      body: (
        <div className="d-pad d-sprint-wrap">
          <div className="d-sprint">
            <div>
              <Eyebrow index="10">Start here</Eyebrow>
              <h2 className="d-l">Product Sprint.<br /><span className="d-sprint-sub">From problem to tested prototype in two weeks.</span></h2>
            </div>
            <div className="d-sprint-side">
              <div className="d-sprint-meta">
                <div><span className="d-mono">Duration</span><b>{t(sprint.duration)}</b></div>
                <div><span className="d-mono">Price</span><b><Tbc v={sprint.price} /></b></div>
              </div>
              <span className="d-mono">You get</span>
              <ul>{sprint.includes.map((x, i) => <li key={i}>{t(x)}</li>)}</ul>
            </div>
          </div>
        </div>
      ),
    },
    // 12 Studio ---------------------------------------------------------------------------
    {
      section: 'Studio',
      body: (
        <div className="d-studio">
          <div className="d-pad d-studio-copy">
            <Eyebrow index="11">Studio</Eyebrow>
            <h2 className="d-l">Small on purpose. <span className="muted">You talk to the people doing the work.</span></h2>
            <p className="d-lead muted">{t(about.body)}</p>
            <div className="d-sign">
              <span>{t(about.founder)}</span>
              <span className="d-mono"><span className="tbc" data-tbc>Team and partners<sup className="tbc-mark">TBC</sup></span></span>
            </div>
          </div>
          <div className="d-studio-img"><img src="/deck/tiago.png" alt="Tiago Rocha" /></div>
        </div>
      ),
    },
    // 13 Contact ---------------------------------------------------------------------------
    {
      section: 'Contact',
      body: (
        <div className="d-contact">
          <div className="d-contact-field"><SignalField layout="hero" /></div>
          <div className="d-pad d-contact-copy">
            <Eyebrow index="12">Contact</Eyebrow>
            <h2 className="d-xl d-xl-sm">{t(contact.lead)}<br /><span className="muted">{t(contact.title)}</span></h2>
            <dl className="d-contact-list">
              <div><dt className="d-mono">Email</dt><dd><Tbc v={studio.email} /></dd></div>
              <div><dt className="d-mono">Website</dt><dd>rochadesign.pt</dd></div>
              <div><dt className="d-mono">Studio</dt><dd>{studio.place}, Portugal</dd></div>
              <div><dt className="d-mono">Reply</dt><dd>Within <Tbc v={studio.replyTime} /></dd></div>
            </dl>
          </div>
        </div>
      ),
    },
  ]

  const total = slides.length
  const [i, setI] = useState(() => {
    const h = parseInt((typeof location !== 'undefined' && location.hash.slice(1)) || '1', 10)
    return Math.min(Math.max(1, h || 1), total) - 1
  })
  const [scale, setScale] = useState(1)

  useEffect(() => {
    if (PRINT) return
    const fit = () => setScale(Math.min(window.innerWidth / W, window.innerHeight / H))
    fit()
    window.addEventListener('resize', fit)
    const key = (e) => {
      if (['ArrowRight', 'PageDown', ' '].includes(e.key)) setI((v) => Math.min(total - 1, v + 1))
      else if (['ArrowLeft', 'PageUp'].includes(e.key)) setI((v) => Math.max(0, v - 1))
      else if (e.key === 'Home') setI(0)
      else if (e.key === 'End') setI(total - 1)
      else if (e.key === 'f') document.documentElement.requestFullscreen?.()
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', key)
    return () => { window.removeEventListener('resize', fit); window.removeEventListener('keydown', key) }
  }, [total])

  useEffect(() => { if (!PRINT) history.replaceState(null, '', `#${i + 1}`) }, [i])

  if (PRINT)
    return (
      <div className="d-print">
        {slides.map((s, k) => (
          <section key={k} className="d-slide">{s.body}<Chrome n={k + 1} total={total} section={s.section} /></section>
        ))}
      </div>
    )

  const s = slides[i]
  return (
    <div className="d-viewer" onClick={(e) => setI((v) => (e.clientX > window.innerWidth / 2 ? Math.min(total - 1, v + 1) : Math.max(0, v - 1)))}>
      <section key={i} className="d-slide d-live" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
        {s.body}
        <Chrome n={i + 1} total={total} section={s.section} />
      </section>
    </div>
  )
}
