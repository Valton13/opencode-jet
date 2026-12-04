import type { CSSProperties, RefObject } from 'react'
import { Airframe } from '../art/Airframe'
import { Flag } from '../art/Flag'
import { aircraft } from '../data/aircraft'
import type { Aircraft } from '../data/aircraft'
import { nations } from '../data/nations'
import { defaultFilters, figure, generations, origins, roleOptions, sortOptions, statusOptions } from '../model'
import type { Filters } from '../model'
import { openJetLink } from '../routing'
import { useReveal } from '../useReveal'
import { GenBadge, Icon, SectionTitle, StatusChip } from './ui'

export function GenPills({ value, onChange }: { value: Filters['generation']; onChange: (value: Filters['generation']) => void }) {
  return <div className="gen-pills" role="group" aria-label="Generation filter">{generations.map((gen) => <button key={gen} type="button" className={`pill pill-${gen === '5' ? 'five' : gen === '4.5' ? 'four' : 'all'}`} aria-pressed={value === gen} onClick={() => onChange(gen)}>{gen === 'all' ? 'All' : gen === '5' ? '5th' : '4.5th'}</button>)}</div>
}

function JetCard({ jet, index }: { jet: Aircraft; index: number }) {
  const { name, id, maker, generation, status, origin, specs } = jet
  const [ref, revealed] = useReveal<HTMLElement>()
  const readouts = [['TOP SPEED', figure(specs.speed, 'Mach')], ['COMBAT RADIUS', figure(specs.radius, 'km')], ['RADAR', specs.radarShort ?? specs.radar], ['MAX PAYLOAD', figure(specs.payload, 'kg')]]
  return <article ref={ref} className={`jet-card ${generation === '5' ? 'jet-five' : 'jet-four'} ${revealed ? 'entered-view' : ''}`} style={{ '--reveal-delay': `${index % 3 * 55}ms` } as CSSProperties}>
    <a href={`#/jet/${id}`} onClick={openJetLink} className="jet-card-link" aria-label={`View ${name}`} />
    <div className="jet-visual">
      <span className="jet-tag"><span className="jet-tag-icon"><Icon name="crosshair" /></span> {jet.short}</span>
      <GenBadge generation={generation} />
      <div className="jet-reticle" aria-hidden="true" />
      <Airframe id={id} className="card-airframe" />
      <span className="visual-caption">TOP VIEW <i /> NOT TO SCALE</span>
      <span className="jet-open" aria-hidden="true"><Icon name="diagonal" /></span>
    </div>
    <div className="jet-copy">
      <h3>{name}</h3>
      <div className="jet-meta"><span className="jet-maker" title={origin.map((code) => nations[code][0]).join(' / ')}><span className="flag-stack">{origin.map((code) => <Flag key={code} code={code} />)}</span>{maker}</span><StatusChip status={status} /></div>
      <dl className="jet-readouts">{readouts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </div>
  </article>
}

export function Fleet({ filters, setFilters, jets, search }: { filters: Filters; setFilters: (filters: Filters) => void; jets: Aircraft[]; search: RefObject<HTMLInputElement | null> }) {
  const dirty = Object.entries(filters).some(([key, value]) => value !== defaultFilters[key as keyof Filters])
  function reset() {
    setFilters(defaultFilters)
    search.current?.focus({ preventScroll: true })
  }
  return <section id="fleet" className="section container-shell" aria-labelledby="fleet-title">
    <SectionTitle title="The Fleet" index="01" label="AIRCRAFT DIRECTORY" detail="Browse the airframes. Filter by generation, origin, role or service status." id="fleet-title" />
    <div className="fleet-toolbar">
      <div className="fleet-search"><Icon name="search" /><input ref={search} id="fleet-search" type="search" placeholder="Search aircraft, maker, radar…" aria-label="Search aircraft, maker, radar or nation" value={filters.query} onChange={(e) => setFilters({ ...filters, query: e.target.value })} /><kbd>/</kbd></div>
      <GenPills value={filters.generation} onChange={(generation) => setFilters({ ...filters, generation })} />
      <div className="selects">
        <div className="select-wrap"><select aria-label="Origin country" value={filters.country} onChange={(e) => setFilters({ ...filters, country: e.target.value })}><option value="">All origins</option>{origins.map((code) => <option key={code} value={code}>{nations[code][0]}</option>)}</select></div>
        <div className="select-wrap"><select aria-label="Role" value={filters.role} onChange={(e) => setFilters({ ...filters, role: e.target.value })}><option value="">All roles</option>{roleOptions.map((role) => <option key={role}>{role}</option>)}</select></div>
        <div className="select-wrap"><select aria-label="Service status" value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}><option value="">All statuses</option>{statusOptions.map((status) => <option key={status}>{status}</option>)}</select></div>
        <div className="select-wrap sort-select"><Icon name="sliders" /><select aria-label="Sort aircraft" value={filters.sort} onChange={(e) => setFilters({ ...filters, sort: e.target.value as Filters['sort'] })}>{Object.entries(sortOptions).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></div>
      </div>
    </div>
    <div className="fleet-results"><p role="status"><span>{String(jets.length).padStart(2, '0')}</span> / {aircraft.length} AIRFRAMES</p>{dirty && <button className="text-button" type="button" onClick={reset}><Icon name="close" /> Clear filters</button>}</div>
    {jets.length ? <div className="fleet-grid">{jets.map((jet, index) => <JetCard key={jet.id} jet={jet} index={index} />)}</div> : <div className="empty-panel"><Icon name="search" /><h3>No matching aircraft</h3><p>Try a different search term or clear your filters to see the full fleet.</p><button className="button secondary" type="button" onClick={reset}>Reset filters</button></div>}
  </section>
}
