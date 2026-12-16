import { useCallback, useEffect, useRef, useState } from 'react'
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

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
function initialStill() {
  const saved = localStorage.getItem('motion')
  if(saved === 'on') return false
  if(saved === 'off') return true
  return reducedMotion.matches
}

function Project({ project, lang, t, selectedTech }) {
  const matched = !selectedTech || project.uses.includes(selectedTech)
  const highlighted = Boolean(selectedTech && matched)
  const side = highlighted ? sideOf(selectedTech) : undefined

  return (
    <li id={project.id} className={`project${highlighted ? ' match' : ''}${!matched ? ' dim' : ''}`} data-side={side}>
      <div className="title">
        <h3>{project.name[lang]}</h3>
        {project.url && <a href={project.url}>{t.live}</a>}
        {project.source && <a href={project.source}>{t.source}</a>}
      </div>
      <p>{project.desc[lang]}</p>
      {(project.notes.length > 0 || project.extra) && (
        <p className="extra">
          {project.notes.map(n => <b key={n.name} data-side={n.side}>{n.name}</b>)}
          {project.extra && <span>{project.extra}</span>}
        </p>
      )}
    </li>
  )
}

function Group({ group, lang, t, selectedTech }) {
  const items = projects.filter(p => p.group === group.id)
  if(!items.length) return null
  return (
    <section className={`group ${group.id}`}>
      <div className="group-head">
        <h2>{t[group.id]}</h2>
        <p className="group-stack">
          {group.stack.map(name => (
            <b key={name} data-side={sideOf(name)} className={selectedTech === name ? 'active' : ''}>{name}</b>
          ))}
        </p>
      </div>
      <ul>
        {items.map(p => <Project key={p.id} project={p} lang={lang} t={t} selectedTech={selectedTech} />)}
      </ul>
    </section>
  )
}

export default function App() {
  const [lang, setLang] = useState(firstLanguage)
  const [still, setStill] = useState(initialStill)
  const [selectedTech, setSelectedTech] = useState(null)
  const headerRef = useRef(null)
  const skyRef = useRef(null)
  const t = text[lang]

  const toggleTech = useCallback(name => {
    setSelectedTech(cur => cur === name ? null : name)
  }, [])

  const toggleMotion = () => {
    setStill(cur => {
      const next = !cur
      localStorage.setItem('motion', next ? 'off' : 'on')
      return next
    })
  }

  useEffect(() => {
    document.documentElement.lang = lang
    localStorage.setItem('lang', lang)
  }, [lang])

  useEffect(() => {
    const follow = () => {
      if(!localStorage.getItem('motion')) setStill(reducedMotion.matches)
    }
    reducedMotion.addEventListener('change', follow)
    return () => reducedMotion.removeEventListener('change', follow)
  }, [])

  return (
    <>
      <header ref={headerRef}>
        <canvas ref={skyRef} className="sky" aria-hidden="true" />
        <Constellation
          technologies={technologies}
          still={still}
          selectedTech={selectedTech}
          onSelectTech={toggleTech}
          headerRef={headerRef}
          skyRef={skyRef}
        />
        <nav>
          {locales.map(l => (
            <button key={l} aria-pressed={l === lang} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
          ))}
          <button className="motion-toggle" aria-pressed={!still} onClick={toggleMotion}>{t.motion}</button>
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
        <div className="legend">
          <span className="server">{t.server}</span>
          <span className="browser">{t.client}</span>
          {selectedTech && (
            <button className="clear-filter" onClick={() => setSelectedTech(null)}>
              {selectedTech}: {t.showAll}
            </button>
          )}
        </div>
      </header>

      <main>
        {groups.map(g => <Group key={g.id} group={g} lang={lang} t={t} selectedTech={selectedTech} />)}
      </main>

      <footer>
        <p>{t.write}</p>
        <a href={`mailto:${email}`}>{email}</a>
      </footer>
    </>
  )
}
