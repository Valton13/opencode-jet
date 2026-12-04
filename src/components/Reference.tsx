import type { CSSProperties } from 'react'
import { Flag } from '../art/Flag'
import { aircraft } from '../data/aircraft'
import type { Aircraft } from '../data/aircraft'
import { nations } from '../data/nations'
import { glossary, watchlist } from '../data/reference'
import { number, operatorCodes } from '../model'
import { openJetLink } from '../routing'
import { useReveal } from '../useReveal'
import { Brand, GenBadge, Icon, SectionTitle } from './ui'

const typhoon = aircraft.find(({ id }) => id === 'typhoon')!
const timeline = [...aircraft].sort((a, b) => a.year - b.year)
const operatorPanels = operatorCodes.map((code) => ({ code, jets: aircraft.filter((jet) => jet.operators.some(({ nation }) => nation === code)) }))
  .sort((a, b) => b.jets.length - a.jets.length || nations[a.code][0].localeCompare(nations[b.code][0]))

function JetChip({ jet }: { jet: Aircraft }) {
  return <a className={`jet-chip chip-${jet.generation === '5' ? 'five' : 'four'}`} href={`#/jet/${jet.id}`} onClick={openJetLink} aria-label={jet.name === jet.short ? jet.name : `${jet.short} — ${jet.name}`}>{jet.short}<Icon name="diagonal" /></a>
}

export function Nations() {
  return <section id="nations" className="section section-band" aria-labelledby="nations-title"><div className="container-shell">
    <SectionTitle title="Operator nations" index="02" label="GLOBAL FLEET" detail={`${number(operatorCodes.length)} nations operate aircraft or documented export variants from the directory. Orders alone do not count.`} id="nations-title" />
    <div className="consortium"><div className="consortium-heading"><span className="stat-icon"><Icon name="globe" /></span><div><p className="eyebrow">MULTINATIONAL PROGRAM</p><h3>Eurofighter consortium</h3></div></div><p>Four partners share Typhoon development. Membership and planned Tranche 4 procurement are separate from operational acceptance.</p><ul>{typhoon.origin.map((code) => <li key={code}><Flag code={code} />{nations[code][0]}</li>)}</ul><JetChip jet={typhoon} /></div>
    <div className="nation-grid">{operatorPanels.map(({ code, jets }) => <article className="nation-card" key={code}><div className="nation-head"><Flag code={code} /><h3>{nations[code][0]}</h3><span>{jets.length} {jets.length === 1 ? 'JET' : 'JETS'}</span></div><p>{nations[code][1]}</p><div className="nation-jets">{jets.map((jet) => <JetChip key={jet.id} jet={jet} />)}</div></article>)}</div>
  </div></section>
}

function TimelineEntry({ jet, index }: { jet: Aircraft; index: number }) {
  const [ref, revealed] = useReveal<HTMLLIElement>()
  return <li ref={ref} className={`timeline-entry ${jet.generation === '5' ? 'time-five' : 'time-four'} ${revealed ? 'entered-view' : ''}`} style={{ '--reveal-delay': `${index % 3 * 55}ms` } as CSSProperties}>
    <span className="timeline-node" aria-hidden="true" />
    <a className="timeline-card" href={`#/jet/${jet.id}`} onClick={openJetLink}><span className="timeline-first"><time dateTime={String(jet.year)}>{jet.year}</time>{jet.yearEstimated && <span>EST.</span>}<GenBadge generation={jet.generation} /></span><h3>{jet.name}</h3><span className="timeline-maker"><span className="flag-stack">{jet.origin.map((code) => <Flag code={code} key={code} />)}</span>{jet.maker}</span><Icon name="diagonal" className="timeline-arrow" /></a>
  </li>
}

export function Timeline() {
  return <section id="timeline" className="section container-shell" aria-labelledby="timeline-title">
    <SectionTitle title="First-flight timeline" index="04" label="PROGRAM CHRONOLOGY" detail="From the Rafale demonstrator in 1986 to the Tejas Mk1A in 2024. Detail records distinguish family and variant milestones." id="timeline-title" />
    <ol className="timeline-list">{timeline.map((jet, index) => <TimelineEntry key={jet.id} jet={jet} index={index} />)}</ol>
  </section>
}

export function Glossary() {
  return <section id="glossary" className="section section-band" aria-labelledby="glossary-title"><div className="container-shell">
    <SectionTitle title="Field glossary" index="05" label="REFERENCE MANUAL" detail="The technology and terminology behind the specifications in this directory." id="glossary-title" />
    <div className="glossary-grid"><aside className="gen-explainer"><span className="stat-icon"><Icon name="layers" /></span><p className="eyebrow">GENERATION BRIEF</p><h3>What separates 4.5 from 5th gen?</h3><p>There is no universal certification for fighter generations. The labels describe a broad design philosophy and the way capabilities are integrated into the airframe.</p><div><GenBadge generation="4.5" /><p>Advanced derivatives and newer conventional designs often add modern radars, networked avionics and signature reduction. Weapons generally remain on external stations.</p></div><div><GenBadge generation="5" /><p>Typically designed from the start around low observability, internal weapons carriage and integrated sensor fusion. Supercruise and thrust vectoring vary by aircraft.</p></div></aside>
      <div className="glossary-list">{glossary.map(([term, expansion, explanation], index) => <details key={term} name="aviation-glossary"><summary><span className="glossary-number">{String(index + 1).padStart(2, '0')}</span><span className="glossary-term">{term}</span><span className="glossary-expansion">{expansion}</span><Icon name="plus" /></summary><p>{explanation}</p></details>)}</div></div>
  </div></section>
}

export function Watchlist() {
  return <section className="section container-shell" id="watchlist" aria-labelledby="watchlist-title">
    <SectionTitle title="On the watchlist" index="06" label="PROGRAMS IN DEVELOPMENT" detail="Three programs to follow as prototypes and development milestones become public." id="watchlist-title" />
    <div className="watch-grid">{watchlist.map(({ nation, name, maker, note, source }) => <article key={name} className="watch-card"><div><Flag code={nation} /><span>{nations[nation][0]} · {maker}</span><span className="watch-badge">IN DEVELOPMENT</span></div><h3>{name}</h3><p>{note}</p><a href={source} target="_blank" rel="noreferrer" aria-label={`Read program source for ${name}`}>Program source <Icon name="diagonal" /></a></article>)}</div>
  </section>
}

export function Footer({ hasTray }: { hasTray: boolean }) {
  return <footer className={`site-footer ${hasTray ? 'with-tray' : ''}`}><div className="container-shell footer-inner"><div><Brand /><p>Independent fighter aircraft encyclopedia.</p></div><div className="footer-sources"><p><strong>Data note</strong> · Publicly published figures; estimates vary by source. Some figures are not disclosed. Operator and production notes reflect the cited snapshots, with a late-2026 editorial cutoff.</p><p>Sources include manufacturers, service fact sheets and aviation reporting. Each aircraft detail includes its references.</p><p>The India Concept Hangar’s Vajra-35 and Garuda-22 are fictional design studies; their figures, markings and liveries do not represent announced programs or official aircraft.</p></div><a href="#top" className="back-top">BACK TO TOP <Icon name="down" /></a><div className="footer-colophon"><span>BUILT WITH REACT · TYPESCRIPT · TAILWIND CSS</span><span>ORIGINAL INLINE SVG ILLUSTRATIONS</span></div></div></footer>
}
