import { useRef } from 'react'
import { Flag } from '../art/Flag'
import { indiaPrograms } from '../data/india'
import { studioFragment } from '../indiaStudio'
import { openJetLink } from '../routing'
import { useIndiaMotion } from '../useIndiaMotion'
import { useReveal } from '../useReveal'
import { ConceptHangar, goToStudio } from './ConceptHangar'
import { LiveryStudio } from './LiveryStudio'
import { Icon } from './ui'

function RealPrograms() {
  const [ref, visible] = useReveal<HTMLElement>()
  return <section ref={ref} className={`india-block ${visible ? 'entered-view' : ''}`} aria-labelledby="india-programs-title">
    <div className="india-subheading"><div><p className="india-micro"><i /> 01 / PROGRAM RECORDS</p><h3 id="india-programs-title">Indian aircraft programs</h3></div><p>Four real programs spanning Tejas development, naval aviation and a fifth-generation fighter.</p></div>
    <div className="india-program-grid">{indiaPrograms.map(({ name, tag, status, note, link }, i) => <article className="india-program" key={name}>
      <div className="program-top"><span className="program-number">IN / 0{i + 1}</span><span className={`status-chip ${status === 'Entering service' ? 'active-service' : 'other-service'}`}><i />{status}</span></div>
      <h4>{name}</h4><p className="program-tag">{tag}</p><p>{note}</p>
      {'aircraftId' in link ? <a href={`#/jet/${link.aircraftId}`} onClick={openJetLink} aria-label={`Aircraft record — ${name}`}>Aircraft record <Icon name="arrow" /></a> : <a href={link.source} target="_blank" rel="noreferrer" aria-label={`Program source — ${name}`}>Program source <Icon name="diagonal" /></a>}
    </article>)}</div>
  </section>
}

export function IndiaSection({ hash }: { hash: string }) {
  const chakra = useRef<SVGGElement>(null)
  const stage = useRef<SVGSVGElement>(null)
  useIndiaMotion(chakra, stage)

  return <section id="india" className="india-section section" aria-labelledby="india-title">
    <div className="container-shell">
      <header className="india-hero">
        <div className="india-hero-copy">
          <p className="india-stencil"><Flag code="IN" /><span><span lang="hi" className="devanagari">भारतीय वायुशक्ति</span> <i>//</i> INDIAN AIR POWER</span></p>
          <h2 id="india-title" tabIndex={-1}>India<span>.</span></h2>
          <p>Explore India’s homegrown fighter programs, from Tejas to the next generation.<br className="india-intro-break"/> Then step into a fictional hangar inspired by Indian art and tradition.</p>
          <a href={studioFragment} className="button india-hero-action" onClick={goToStudio}>Enter the livery studio <Icon name="arrow" /></a>
        </div>
        <div className="india-reticle" aria-hidden="true">
          <svg viewBox="0 0 256 256" fill="none">
            <path d="M128 5v246M5 128h246" stroke="#ffc88a" strokeOpacity=".38" strokeDasharray="2 5" />
            <circle cx="128" cy="128" r="117" stroke="#ffbe77" strokeOpacity=".52" strokeDasharray="1 5" />
            <circle cx="128" cy="128" r="110" stroke="#ffbe77" strokeOpacity=".34" />
            <path d="M128 11a117 117 0 0 1 77 29m40 88a117 117 0 0 1-33 81m-84 36a117 117 0 0 1-77-29m-40-88a117 117 0 0 1 33-81" stroke="#ffc88a" />
            <g ref={chakra} stroke="#e7ac67"><circle cx="128" cy="128" r="86" strokeWidth="2" /><circle cx="128" cy="128" r="80" strokeOpacity=".5" /><circle cx="128" cy="128" r="15" strokeWidth="1.35" />
              {Array.from({ length: 24 }, (_, i) => <path key={i} d="M128 47 130 102 128 113 126 102Z" fill="#ffbf76" fillOpacity=".36" strokeWidth=".45" transform={`rotate(${i * 15} 128 128)`} />)}
              <circle cx="128" cy="128" r="5" fill="#e7ac67" fillOpacity=".52" />
            </g>
          </svg>
          <div className="india-reticle-label"><span>24 SPOKES</span><span>ASHOKA CHAKRA</span></div>
        </div>
      </header>
      <RealPrograms /><ConceptHangar /><LiveryStudio hash={hash} svgRef={stage} />
    </div>
  </section>
}
