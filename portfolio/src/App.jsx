import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import Constellation from './Constellation.jsx'
import { locales, text, groups, projects, technologies } from './content.js'

const email = 'jelenprogramming@gmail.com'
const github = 'https://github.com/jelenProgramming'
const linkedin = 'https://linkedin.com/in/david-jelen-007067419'
const sideOf = name => technologies.find(t => t.name === name).side

function firstLanguage() {
  const saved = localStorage.getItem('lang')
  if(locales.includes(saved)) return saved
  const browser = navigator.language.slice(0, 2)
  return locales.includes(browser) ? browser : 'en'
}

// no falling stars for people who asked for less motion, or on a one or two core machine
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
const startsStill = () => reducedMotion.matches || navigator.hardwareConcurrency <= 2

// the names sit in their own column left of the text, so a star drops straight onto its name and never through a sentence.
// on a phone there is no room for a column, they make a line under the title
function Project({ project, lang, t }) {
  return (
    <li id={project.id} className="project">
      <p className="stack">
        {project.uses.map(name => <b key={name} data-tech={name} data-side={sideOf(name)}>{name}</b>)}
      </p>
      <div className="title">
        <h3>{project.name[lang]}</h3>
        {project.url && <a href={project.url}>{t.live}</a>}
        {project.source && <a href={project.source}>{t.source}</a>}
      </div>
      <p>{project.desc[lang]}</p>
      {project.extra && <p className="extra">{project.extra}</p>}
    </li>
  )
}

function Group({ group, lang, t }) {
  if(!projects.some(p => p.group === group)) return null
  return (
    <section className={`group ${group}`}>
      <h2>{t[group]}</h2>
      <ul>
        {projects.filter(p => p.group === group).map(p => <Project key={p.id} project={p} lang={lang} t={t} />)}
      </ul>
    </section>
  )
}

export default function App() {
  const [lang, setLang] = useState(firstLanguage)
  const [still, setStill] = useState(startsStill)
  const skyRef = useRef(null)
  const goStill = useCallback(() => setStill(true), [])
  const t = text[lang]
  const legend = <p className="legend"><span className="server">{t.server}</span><span className="browser">{t.client}</span></p>

  useEffect(() => {
    document.documentElement.lang = lang
    localStorage.setItem('lang', lang)
  }, [lang])

  useLayoutEffect(() => { document.documentElement.classList.toggle('still', still) }, [still])

  useEffect(() => {
    const follow = () => setStill(startsStill())
    reducedMotion.addEventListener('change', follow)
    return () => reducedMotion.removeEventListener('change', follow)
  }, [])

  return (
    <>
      <Constellation technologies={technologies} projects={projects} still={still} onSlow={goStill} skyRef={skyRef} />
      <header>
        <canvas ref={skyRef} className="sky" aria-hidden="true" />
        <nav>
          {locales.map(l => (
            <button key={l} aria-pressed={l === lang} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
          ))}
        </nav>
        <h1>David Jelen</h1>
        <div className="intro">
          <p>{t.intro}</p>
          <p>{t.looking}</p>
          <p>{t.spoken}</p>
          <p className="links">
            <a href={`mailto:${email}`}>{email}</a>
            <a href={github}>GitHub</a>
            <a href={linkedin}>LinkedIn</a>
          </p>
        </div>
        {!still && legend}
      </header>
      {still && legend}

      <main>
        {groups.map(g => <Group key={g} group={g} lang={lang} t={t} />)}
      </main>

      <footer>
        <p>{t.write}</p>
        <a href={`mailto:${email}`}>{email}</a>
      </footer>
    </>
  )
}
