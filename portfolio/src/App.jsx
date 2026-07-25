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
      en: 'Write and run real SQL in the browser: SQLite compiled to WebAssembly, a live schema explorer, and 12 guided exercises checked against actual result sets, so any correct query passes. TypeScript throughout, 58 unit tests with Vitest.',
      de: 'Echtes SQL im Browser schreiben und ausführen: SQLite als WebAssembly, ein Schema-Explorer und 12 Übungen, die gegen echte Ergebnismengen geprüft werden, jede korrekte Abfrage zählt. Durchgehend TypeScript, 58 Unit-Tests mit Vitest.',
    },
  },
  {
    name: 'CS Courses', featured: true,
    tags: ['React', 'Vite', 'KaTeX'],
    url: 'https://cs-courses.vercel.app',
    source: 'https://github.com/jelenProgramming/projects/tree/main/projects/cs-courses',
    desc: {
      en: '118-topic interactive reference for core CS: algorithms, data structures, calculus, discrete math and more. 52 live visualizers, two study modes, KaTeX math, in English, German and Slovene.',
      de: '118 Themen als interaktives Nachschlagewerk für die zentrale Informatik: Algorithmen, Datenstrukturen, Analysis, diskrete Mathematik und mehr. 52 Live-Visualisierungen, zwei Lernmodi, KaTeX für Formeln, auf Englisch, Deutsch und Slowenisch.',
    },
  },
  {
    name: 'Shortify', featured: true,
    tags: ['React', 'Laravel', 'MySQL', 'REST API'],
    url: 'https://linkshort-web-six.vercel.app',
    source: 'https://github.com/jelenProgramming/projects/tree/main/projects/link-shortener',
    desc: {
      en: 'A URL shortener that logs every click without hoarding visitor data. The last octet of each IP is zeroed before the row is ever written, and a scheduled command deletes clicks older than 90 days, so the referrer charts and per-day counts still work but nothing precise sits in the database waiting to leak. Laravel API, React dashboard, Sanctum tokens for link ownership.',
      de: 'Ein URL-Shortener, der jeden Klick protokolliert, ohne Besucherdaten zu horten. Das letzte Oktett jeder IP wird genullt, bevor die Zeile überhaupt geschrieben wird, und ein geplanter Befehl löscht Klicks, die älter als 90 Tage sind. Referrer-Statistiken und Tageszahlen funktionieren weiterhin, aber nichts Genaues liegt in der Datenbank herum. Laravel-API, React-Dashboard, Sanctum-Tokens für die Link-Verwaltung.',
    },
  },
  {
    name: 'JobTrack', featured: true,
    tags: ['React', 'Laravel', 'Sanctum', 'Pest'],
    url: 'https://job-tracker-web-fawn.vercel.app',
    source: 'https://github.com/jelenProgramming/projects/tree/main/projects/job-tracker',
    desc: {
      en: 'Applications move wishlist to applied to interview to offer, and every status change writes itself into a timeline you can edit later. What I would actually point at is the authorization: ownership checks live in Laravel Policies instead of being copy-pasted into each controller method, and the Pest suite proves it by creating a second user and asserting a 403 on every single endpoint.',
      de: 'Bewerbungen wandern von der Wunschliste über beworben und Gespräch bis zum Angebot, und jeder Statuswechsel schreibt sich selbst in eine Timeline, die sich später bearbeiten lässt. Zeigen würde ich eigentlich auf die Autorisierung: Die Besitzprüfungen stecken in Laravel-Policies, statt in jede Controller-Methode kopiert zu werden, und die Pest-Suite weist das nach, indem sie einen zweiten Nutzer anlegt und bei jedem Endpoint einen 403 erwartet.',
    },
  },
  {
    name: 'Invoicer', featured: true,
    tags: ['React', 'Laravel', 'Sanctum', 'PDF'],
    url: 'https://invoicer-web-five.vercel.app',
    source: 'https://github.com/jelenProgramming/projects/tree/main/projects/invoicer',
    desc: {
      en: 'Clients, invoices, line items, and a PDF at the end of it. Money was the part worth being careful about: subtotal, tax and total are model accessors computed from the line items rather than columns anyone can update independently, so a stored total can never quietly disagree with the rows above it. An invoice and all its items are written in one request, and dompdf renders the document server-side off a Blade template.',
      de: 'Kunden, Rechnungen, Positionen, und am Ende ein PDF. Sorgfalt brauchte vor allem das Rechnen mit Geld: Zwischensumme, Steuer und Gesamtbetrag sind Model-Accessors, die aus den Positionen berechnet werden, statt Spalten, die sich unabhängig ändern lassen. So kann ein gespeicherter Gesamtbetrag nie stillschweigend von den Zeilen darüber abweichen. Eine Rechnung wird samt aller Positionen in einem einzigen Request geschrieben, und dompdf rendert das Dokument serverseitig aus einem Blade-Template.',
    },
  },
  {
    name: 'Konjugationstrainer', featured: false,
    tags: ['React', 'Vite'],
    url: 'https://deutsch-trainer-orcin.vercel.app',
    source: 'https://github.com/jelenProgramming/projects/tree/main/projects/deutsch-trainer',
    desc: {
      en: 'German verb drill built around the two things that actually trip learners up: the haben/sein split in the Perfekt, and separable prefixes. Cards are picked by a five-box Leitner scheme kept in localStorage, so a verb you keep missing comes back sooner and one you know stops wasting your time. Wrong answers show a character-level diff rather than just the right form.',
      de: 'Verbtrainer für genau die Stellen, an denen es hakt: die Wahl zwischen haben und sein im Perfekt und trennbare Präfixe. Die Auswahl läuft über ein Leitner-System mit fünf Fächern im localStorage, ein Verb, das man ständig falsch hat, kommt früher zurück, ein sitzendes seltener. Bei Fehlern erscheint ein zeichengenauer Vergleich statt nur der richtigen Form.',
    },
  },
  {
    name: 'GitHub Dev Tracker', featured: false,
    tags: ['React', 'Vite', 'GitHub API'],
    url: 'https://github-dev-card-generator-gamma.vercel.app',
    source: 'https://github.com/jelenProgramming/projects/tree/main/projects/devcard',
    desc: {
      en: 'Look up any GitHub user and get their stats, best repos and language mix, saveable as a PNG. Language shares are weighted by bytes written rather than repo count, so one real Rust project does not lose to twenty abandoned HTML scratchpads.',
      de: 'Beliebige GitHub-Nutzer nachschlagen: Statistiken, beste Repos und Sprachverteilung, als PNG speicherbar. Die Sprachanteile zählen geschriebene Bytes statt Repos, damit ein echtes Rust-Projekt nicht gegen zwanzig verwaiste HTML-Spielwiesen verliert.',
    },
  },
  {
    name: 'Weather App', featured: false,
    tags: ['React', 'Vite', 'REST API'],
    url: 'https://weather-app-jelen.vercel.app',
    source: 'https://github.com/jelenProgramming/projects/tree/main/projects/weather-app',
    desc: {
      en: 'Search weather by city, temperature, humidity, wind and conditions. Bilingual EN/DE.',
      de: 'Wetter nach Stadt suchen, Temperatur, Luftfeuchte, Wind und Bedingungen. Zweisprachig EN/DE.',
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
