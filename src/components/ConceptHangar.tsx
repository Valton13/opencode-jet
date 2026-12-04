import { useId, useState } from 'react'
import type { KeyboardEvent, MouseEvent } from 'react'
import { concepts, fictionalLabel } from '../data/india'
import type { ConceptId } from '../data/india'
import { defaults, studioFragment } from '../indiaStudio'
import { number } from '../model'
import { useReveal } from '../useReveal'
import { JetSVG } from './JetSVG'
import { Icon } from './ui'

const studyTabs = ['Overview', 'Specs', 'Armament'] as const
type StudyTab = typeof studyTabs[number]

export function goToStudio(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
  const title = document.getElementById('india-studio-title')
  title?.focus({ preventScroll: true })
  document.getElementById('india-studio')?.scrollIntoView()
}

function ConceptCard({ id, index }: { id: ConceptId; index: number }) {
  const jet = concepts[id]
  const [tab, setTab] = useState<StudyTab>('Overview')
  const [ref, visible] = useReveal<HTMLElement>()
  const prefix = useId()

  function navigateTab(event: KeyboardEvent<HTMLButtonElement>, offset: number) {
    const index = studyTabs.indexOf(tab)
    const next = studyTabs[(index + offset + studyTabs.length) % studyTabs.length]
    event.preventDefault()
    setTab(next)
    document.getElementById(`${prefix}-tab-${next}`)?.focus()
  }

  const specs = [
    ['Crew', number(jet.crew)], ['Length', `${number(jet.length)} m`], ['Wingspan', `${number(jet.span)} m`],
    ['Engines', `${jet.engines.count} × ${jet.engines.name} (fictional)`], ['Thrust per engine', `≈ ${number(jet.engines.thrust)} kN`],
    ['Top speed', `Mach ${number(jet.speed)}`], ...(jet.supercruise ? [['Supercruise', `≈ Mach ${number(jet.supercruise)}`]] : []),
    ['Combat radius', `≈ ${number(jet.radius)} km`], ['Ceiling', `${number(jet.ceiling)} m`], ['Radar', jet.radar],
    ...(jet.sensors ? [['Sensors', jet.sensors]] : []), ...(jet.controls ? [['Flight controls', jet.controls]] : []), ['Concept cost', `≈ USD ${number(jet.cost)} million`],
  ]

  return <article ref={ref} className={`concept-card ${visible ? 'entered-view' : ''}`} aria-labelledby={`${prefix}-title`}>
    <div className="concept-art">
      <span className="india-micro"><i /> STUDY // 0{index + 1}</span><span className="concept-class">5TH GEN CONCEPT</span>
      <JetSVG settings={{ ...defaults, jet: id, livery: id === 'vajra' ? 'kartikeya' : 'shiva', intensity: 0, markings: false, weathering: 0 }} study />
    </div>
    <div className="concept-content">
      <p className="fictional-badge">{fictionalLabel}</p>
      <h4 id={`${prefix}-title`}>HAL “{jet.name.toUpperCase()}”</h4><p className="concept-role">{jet.role}</p>
      <div className="concept-tabs" role="tablist" aria-label={`${jet.name} design brief`}>
        {studyTabs.map((label, i) => <button type="button" role="tab" key={label} id={`${prefix}-tab-${label}`} aria-selected={tab === label} aria-controls={`${prefix}-panel-${label}`} tabIndex={tab === label ? 0 : -1} onClick={() => setTab(label)} onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') navigateTab(event, -1)
          if (event.key === 'ArrowRight') navigateTab(event, 1)
          if (event.key === 'Home') navigateTab(event, -i)
          if (event.key === 'End') navigateTab(event, studyTabs.length - 1 - i)
        }}>{label}</button>)}
      </div>
      <div className="study-body">
        {studyTabs.map((label) => <div key={label} role="tabpanel" tabIndex={0} aria-labelledby={`${prefix}-tab-${label}`} id={`${prefix}-panel-${label}`} hidden={tab !== label}>
          {label === 'Overview' && <><p>{jet.description}</p>{jet.variant && <p>{jet.variant}</p>}</>}
          {label === 'Specs' && <><p className="india-micro">ALL FIGURES: CONCEPT TARGET (EST.)</p><dl className="concept-specs">{specs.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl></>}
          {label === 'Armament' && <><p className="india-micro">FICTIONAL CARRIAGE · CONCEPT TARGET (EST.)</p><dl className="concept-specs">{jet.carriage.map(({ location, description }) => <div key={location}><dt>{location}</dt><dd>{description}</dd></div>)}</dl></>}
        </div>)}
      </div>
      <a className="button secondary india-action" href={`${studioFragment}?jet=${id}`} onClick={goToStudio} aria-label={`Open in studio — ${jet.name}`}>Open in studio <Icon name="arrow" /></a>
    </div>
  </article>
}

export function ConceptHangar() {
  return <section className="india-block" aria-labelledby="concept-hangar-title">
    <div className="india-subheading"><div><p className="india-micro"><i /> 02 / CONCEPT HANGAR</p><h3 id="concept-hangar-title">Two studies in stealth</h3></div><p>Imagined Indian fifth-generation airframes, drawn as design studies for the livery collection.</p></div>
    <div className="concept-grid">{(['vajra', 'garuda'] as const).map((id, index) => <ConceptCard key={id} id={id} index={index} />)}</div>
  </section>
}
