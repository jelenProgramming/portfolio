import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import styles from './App.module.css'
import ConstellationHero from './ConstellationHero.jsx'
import Enhance from './Enhance.jsx'

const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// wrap a state update in a native crossfade where supported
function withTransition(update) {
  if (!document.startViewTransition || reduceMotion()) { update(); return }
  document.startViewTransition(() => flushSync(update))
}

const UI = {
  en: {
    work: 'Work', about: 'About', getInTouch: 'Get in touch',
    titleA: 'I build web apps', titleB: 'and bring them to life.',
    heroSub: 'React, PHP, Laravel, TypeScript, SQL. Open to freelance and junior roles (Slovenia, Austria).',
    seeWork: 'See my work',
    stack: 'Stack',
    selected: 'Selected work', more: 'More projects',
    live: 'Live ↗', source: 'Source',
    aboutTitle: 'About',
    aboutBody: "I'm a Computer Science student in Slovenia. I like carrying an idea all the way to a deployed, tested product, React on the front, Laravel and MySQL on the back. I work in English and German (C1) and I'm looking for junior or freelance work in Slovenia and Austria.",
    contactTitle: "Let's work together",
    contactSub: 'Student rates. Fast replies. English and German.',
    sendEmail: 'Send an email',
    stats: [
      { n: '8', l: 'projects live' },
      { n: '58', l: 'automated tests' },
      { n: 'C1', l: 'German' },
    ],
  },
  de: {
    work: 'Arbeit', about: 'Über mich', getInTouch: 'Kontakt',
    titleA: 'Ich baue Web-Apps', titleB: 'und bringe sie zum Leben.',
    heroSub: 'React, PHP, Laravel, TypeScript, SQL. Offen für Freelance und Junior-Stellen (Slowenien, Österreich).',
    seeWork: 'Meine Arbeit',
    stack: 'Stack',
    selected: 'Ausgewählte Arbeit', more: 'Weitere Projekte',
    live: 'Live ↗', source: 'Quellcode',
    aboutTitle: 'Über mich',
    aboutBody: 'Ich studiere Informatik in Slowenien. Ich bringe eine Idee gern bis zum fertigen, getesteten Produkt, React im Frontend, Laravel und MySQL im Backend. Ich arbeite auf Englisch und Deutsch (C1) und suche eine Junior- oder Freelance-Stelle in Slowenien und Österreich.',
    contactTitle: 'Arbeiten wir zusammen',
    contactSub: 'Studententarife. Schnelle Antworten. Deutsch und Englisch.',
    sendEmail: 'E-Mail schreiben',
    stats: [
      { n: '8', l: 'Projekte live' },
      { n: '58', l: 'automatisierte Tests' },
      { n: 'C1', l: 'Deutsch' },
    ],
  },
}

// featured flag is per project, never a fixed house rule
const projects = [
  {
    name: 'SQL Playground', featured: true,
    tags: ['TypeScript', 'React', 'WebAssembly', 'Vitest'],
    url: 'https://sql-playground-weld.vercel.app',
    source: 'https://github.com/jelenProgramming/projects/tree/main/projects/sql-playground',
    desc: {
      en: 'Write and run real SQL against a database that lives entirely in the browser. SQLite compiled to WebAssembly, TypeScript, 12 guided exercises. Answers are checked against actual result sets, so any query returning the right rows passes.',
      de: 'Echtes SQL schreiben und ausführen, gegen eine Datenbank komplett im Browser. SQLite als WebAssembly, TypeScript, 12 Übungen. Geprüft wird gegen echte Ergebnismengen, jede Abfrage mit dem richtigen Resultat zählt.',
    },
  },
  {
    name: 'CS Courses', featured: true,
    tags: ['React', 'Vite', 'KaTeX'],
    url: 'https://cs-courses.vercel.app',
    source: 'https://github.com/jelenProgramming/projects/tree/main/projects/cs-courses',
    desc: {
      en: 'An interactive reference for core computer science: algorithms, data structures, calculus and discrete maths. React with KaTeX for the formulas and 52 visualisers you can step through. Built because static lecture PDFs never show you what an algorithm actually does.',
      de: 'Ein interaktives Nachschlagewerk für die Kerninformatik: Algorithmen, Datenstrukturen, Analysis, diskrete Mathematik. React mit KaTeX für Formeln und 52 Visualisierungen zum Durchsteppen. Entstanden, weil statische PDFs nie zeigen, was ein Algorithmus tatsächlich tut.',
    },
  },
  {
    name: 'Shortify', featured: true,
    tags: ['React', 'Laravel', 'MySQL', 'REST API'],
    url: 'https://linkshort-web-six.vercel.app',
    source: 'https://github.com/jelenProgramming/projects/tree/main/projects/link-shortener',
    desc: {
      en: 'Shortens URLs and logs every click, with per-day counts and referrer breakdowns. Laravel API, React dashboard, Sanctum tokens for link ownership. Analytics usually means hoarding visitor data, so each IP loses its last octet before the row is written and clicks are deleted after 90 days.',
      de: 'Kürzt URLs und protokolliert jeden Klick, mit Tageszahlen und Referrer-Auswertung. Laravel-API, React-Dashboard, Sanctum-Tokens für die Link-Verwaltung. Statistik heißt sonst Datensammeln, deshalb wird das letzte Oktett jeder IP vor dem Speichern genullt und Klicks nach 90 Tagen gelöscht.',
    },
  },
  {
    name: 'JobTrack', featured: true,
    tags: ['React', 'Laravel', 'Sanctum', 'Pest'],
    url: 'https://job-tracker-web-fawn.vercel.app',
    source: 'https://github.com/jelenProgramming/projects/tree/main/projects/job-tracker',
    desc: {
      en: 'Tracks job applications from wishlist through applied, interview and offer, writing every status change into an editable timeline. React frontend, Laravel API, Sanctum auth. The interesting part is authorisation: ownership lives in Laravel Policies, and a Pest suite creates a second user to assert a 403 on every endpoint.',
      de: 'Verfolgt Bewerbungen von der Wunschliste über beworben und Gespräch bis zum Angebot und schreibt jeden Statuswechsel in eine bearbeitbare Timeline. React-Frontend, Laravel-API, Sanctum. Interessant ist die Autorisierung: Besitzprüfungen stecken in Policies, und eine Pest-Suite legt einen zweiten Nutzer an und erwartet bei jedem Endpoint 403.',
    },
  },
  {
    name: 'Invoicer', featured: true,
    tags: ['React', 'Laravel', 'Sanctum', 'PDF'],
    url: 'https://invoicer-web-five.vercel.app',
    source: 'https://github.com/jelenProgramming/projects/tree/main/projects/invoicer',
    desc: {
      en: 'Manages clients, invoices and line items, then renders the invoice to PDF. Laravel with dompdf server-side, React frontend. Totals are model accessors computed from the line items rather than stored columns, so a saved total can never quietly disagree with the rows above it.',
      de: 'Verwaltet Kunden, Rechnungen und Positionen und rendert die Rechnung als PDF. Laravel mit dompdf serverseitig, React-Frontend. Summen sind Model-Accessors aus den Positionen statt gespeicherter Spalten, damit ein Gesamtbetrag nie stillschweigend von den Zeilen abweicht.',
    },
  },
  {
    name: 'Konjugationstrainer', featured: false,
    tags: ['React', 'Vite'],
    url: 'https://deutsch-trainer-orcin.vercel.app',
    source: 'https://github.com/jelenProgramming/projects/tree/main/projects/deutsch-trainer',
    desc: {
      en: 'A German verb drill: type the conjugated form and get instant feedback. React and Vite, with a five-box Leitner scheme kept in localStorage. It targets where learners actually fail instead of drilling everything equally, so it leans on the haben/sein split in the Perfekt and on separable prefixes.',
      de: 'Ein Verbtrainer: konjugierte Form eintippen, sofort Rückmeldung bekommen. React und Vite, mit Leitner-System in fünf Fächern im localStorage. Geübt wird dort, wo es wirklich hakt, statt alles gleich oft: die Wahl zwischen haben und sein im Perfekt und trennbare Präfixe.',
    },
  },
  {
    name: 'GitHub Dev Tracker', featured: false,
    tags: ['React', 'Vite', 'GitHub API'],
    url: 'https://github-dev-card-generator-gamma.vercel.app',
    source: 'https://github.com/jelenProgramming/projects/tree/main/projects/devcard',
    desc: {
      en: 'Look up any GitHub account and see its stats, top repositories and language mix without leaving the couch. React against the GitHub API, exportable as a PNG. Language shares are weighted by bytes written rather than repo count, so one real Rust project outranks twenty abandoned HTML scratchpads.',
      de: 'Beliebige GitHub-Konten nachschlagen und Statistiken, Top-Repos und Sprachverteilung sehen, ohne aufzustehen. React auf der GitHub-API, als PNG exportierbar. Sprachanteile zählen geschriebene Bytes statt Repos, damit ein echtes Rust-Projekt zwanzig verwaiste HTML-Spielwiesen schlägt.',
    },
  },
  {
    name: 'Weather App', featured: false,
    tags: ['React', 'Vite', 'REST API'],
    url: 'https://weather-app-jelen.vercel.app',
    source: 'https://github.com/jelenProgramming/projects/tree/main/projects/weather-app',
    desc: {
      en: 'Current conditions and forecast for any location, aggregated across several weather models instead of trusting one. React and Vite against public forecast APIs. A single provider is often confidently wrong, so agreement between models is the more honest signal.',
      de: 'Aktuelles Wetter und Vorhersage für jeden Ort, aggregiert aus mehreren Modellen statt nur einem. React und Vite auf öffentlichen Wetter-APIs. Ein einzelner Anbieter liegt oft selbstbewusst daneben, die Übereinstimmung mehrerer Modelle ist das ehrlichere Signal.',
    },
  },
]

const stack = ['React', 'TypeScript', 'PHP', 'Laravel', 'SQL', 'JavaScript', 'HTML / CSS']

const loadLang = () => {
  try { return localStorage.getItem('portfolio:lang') === 'de' ? 'de' : 'en' } catch { return 'en' }
}

// reveal sections as they scroll in
function useReveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll('[data-reveal]')]
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) {
        e.target.setAttribute('data-in', '')
        io.unobserve(e.target)
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
    els.forEach(el => io.observe(el))
    // safety net, above-the-fold content must never stay hidden
    const t = setTimeout(() => els.forEach(el => el.setAttribute('data-in', '')), 1200)
    return () => { io.disconnect(); clearTimeout(t) }
  }, [])
}

// buttons drift toward the cursor
function useMagnetic() {
  useEffect(() => {
    if (reduceMotion()) return
    const els = [...document.querySelectorAll('[data-magnetic]')]
    const move = e => {
      const el = e.currentTarget, r = el.getBoundingClientRect()
      el.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * 0.25}px, ${(e.clientY - (r.top + r.height / 2)) * 0.4}px)`
    }
    const leave = e => { e.currentTarget.style.transform = '' }
    els.forEach(el => { el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave) })
    return () => els.forEach(el => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) })
  }, [])
}

export default function App() {
  const [lang, setLang] = useState(loadLang)
  const [sel, setSel] = useState(0)
  const t = UI[lang]
  const featured = projects.filter(p => p.featured)
  const rest = projects.filter(p => !p.featured)
  const current = featured[sel]

  useEffect(() => { document.documentElement.lang = lang }, [lang])
  useReveal()
  useMagnetic()

  const switchLang = next => {
    if (next === lang) return
    withTransition(() => setLang(next))
    try { localStorage.setItem('portfolio:lang', next) } catch { /* storage blocked */ }
  }

  const pickProject = i => withTransition(() => setSel(i))

  const onListKey = e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); pickProject((sel + 1) % featured.length) }
    if (e.key === 'ArrowUp') { e.preventDefault(); pickProject((sel - 1 + featured.length) % featured.length) }
  }

  return (
    <div className={styles.page}>
      <Enhance />
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <span className={styles.logo}>DJ</span>
          <nav className={styles.nav}>
            <div className="langToggle" role="group" aria-label="Language">
              <button type="button" className={lang === 'en' ? 'langToggle__btn langToggle__btn--on' : 'langToggle__btn'} onClick={() => switchLang('en')}>EN</button>
              <button type="button" className={lang === 'de' ? 'langToggle__btn langToggle__btn--on' : 'langToggle__btn'} onClick={() => switchLang('de')}>DE</button>
            </div>
            <a href="#work" className={styles.navLink}>{t.work}</a>
            <a href="#about" className={styles.navLink}>{t.about}</a>
            <a href="#contact" className={styles.navCta}>{t.getInTouch}</a>
          </nav>
        </div>
      </header>

      <main>
        <section className={styles.hero}>
          <ConstellationHero />
          <div className={styles.heroInner}>
            <h1 className={styles.heroTitle} data-reveal style={{ transitionDelay: '80ms' }}>
              {t.titleA}<br /><em>{t.titleB}</em>
            </h1>
            <p className={styles.heroSub} data-reveal style={{ transitionDelay: '160ms' }}>{t.heroSub}</p>
            <div className={styles.heroCtas} data-reveal style={{ transitionDelay: '240ms' }}>
              <a href="#work" className={styles.btnPrimary} data-magnetic>{t.seeWork}</a>
              <a href="https://github.com/jelenProgramming" target="_blank" rel="noopener noreferrer" className={styles.btnGhost} data-magnetic>GitHub ↗</a>
            </div>
          </div>
        </section>

        <div className={styles.wrap}>
          <section className={styles.stackSection} data-reveal>
            <p className={styles.stackLabel}>{t.stack}</p>
            <ul className={styles.stackList}>
              {stack.map(s => <li key={s} className={styles.stackChip}>{s}</li>)}
            </ul>
          </section>

          <section id="work" className={styles.work}>
            <h2 className={styles.sectionLabel} data-reveal>{t.selected}</h2>
            <div className={styles.switcher} data-reveal>
              <ul className={styles.switchList} onKeyDown={onListKey}>
                {featured.map((p, i) => (
                  <li key={p.name}>
                    <button
                      type="button"
                      className={i === sel ? `${styles.switchItem} ${styles.switchItemOn}` : styles.switchItem}
                      aria-current={i === sel}
                      onClick={() => pickProject(i)}
                    >
                      <span className={styles.switchIndex}>{String(i + 1).padStart(2, '0')}</span>
                      <span>{p.name}</span>
                    </button>
                  </li>
                ))}
              </ul>

              <article className={styles.detail} key={current.name} data-tilt>
                <h3 className={styles.detailName}>{current.name}</h3>
                <div className={styles.detailTags}>
                  {current.tags.map(tag => <span key={tag} className={styles.tag}>{tag}</span>)}
                </div>
                <p className={styles.detailDesc}>{current.desc[lang]}</p>
                <div className={styles.detailLinks}>
                  <a href={current.url} target="_blank" rel="noopener noreferrer" className={styles.linkAccent} data-magnetic>{t.live}</a>
                  <a href={current.source} target="_blank" rel="noopener noreferrer" className={styles.linkMuted}>{t.source}</a>
                </div>
              </article>
            </div>

            <h2 className={`${styles.sectionLabel} ${styles.moreLabel}`} data-reveal>{t.more}</h2>
            <ul className={styles.moreList}>
              {rest.map(p => (
                <li key={p.name} className={styles.moreRow} data-reveal>
                  <div className={styles.moreMain}>
                    <h3 className={styles.moreName}>{p.name}</h3>
                    <p className={styles.moreDesc}>{p.desc[lang]}</p>
                  </div>
                  <div className={styles.moreLinks}>
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className={styles.linkAccent}>{t.live}</a>
                    <a href={p.source} target="_blank" rel="noopener noreferrer" className={styles.linkMuted}>{t.source}</a>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section id="about" className={styles.about}>
            <h2 className={styles.sectionLabel} data-reveal>{t.aboutTitle}</h2>
            <div className={styles.aboutGrid}>
              <p className={styles.aboutBody} data-reveal>{t.aboutBody}</p>
              <div className={styles.stats} data-reveal>
                {t.stats.map(s => (
                  <div key={s.l} className={styles.stat}>
                    <span className={styles.statNum} data-count={s.n}>{s.n}</span>
                    <span className={styles.statLabel}>{s.l}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="contact" className={styles.contact} data-reveal>
            <div className={styles.contactInner}>
              <div className={styles.contactText}>
                <h2>{t.contactTitle}</h2>
                <p>{t.contactSub}</p>
              </div>
              <div className={styles.contactLinks}>
                <a href="mailto:jelenprogramming@gmail.com" className={styles.btnPrimary} data-magnetic>{t.sendEmail}</a>
                <a href="https://linkedin.com/in/david-jelen-007067419" target="_blank" rel="noopener noreferrer" className={styles.btnGhost} data-magnetic>LinkedIn ↗</a>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className={styles.footer}>
        <span>© 2026 David Jelen</span>
        <a href="https://github.com/jelenProgramming" target="_blank" rel="noopener noreferrer">GitHub</a>
      </footer>
    </div>
  )
}
