import type { CSSProperties } from 'react'
import { Airframe } from '../art/Airframe'
import { bestValues, comparisonLimit } from '../comparison'
import type { ComparedJet } from '../comparison'
import { midpoint } from '../model'
import { openJetLink } from '../routing'
import { airframeSpecs, armamentSpecs, cost, flightSpecs, payload, radar, radius, speed } from '../specs'
import { useReveal } from '../useReveal'
import { GenBadge, Icon, SectionTitle } from './ui'
import { indexLabel, RadarChart } from './RadarChart'

type CompareProps = { jets: ComparedJet[]; onRemove: (id: string) => void; onClear: () => void }
const chartMetrics = [speed, radius, payload, cost]

export function CompareTray({ jets, onRemove }: Omit<CompareProps, 'onClear'>) {
  if (!jets.length) return null
  return <aside className="compare-tray" aria-label="Quick comparison tray"><div className="container-shell compare-tray-inner"><div className="tray-label"><Icon name="compare" /><span>COMPARE <b>{jets.length}/{comparisonLimit}</b></span></div><ul>{jets.map(({ jet, variant, short, name, color }) => <li key={jet.id} style={{ '--series': color } as CSSProperties}><a href={`#/jet/${jet.id}`} onClick={openJetLink} aria-label={`View ${name}`}><Airframe id={jet.id} variant={variant} />{short}</a><button type="button" aria-label={`Remove ${name} from comparison tray`} onClick={() => onRemove(jet.id)}><Icon name="close" /></button></li>)}</ul><a className="button primary tray-cta" href="#compare"><span>View compare</span><Icon name="arrow" /></a></div></aside>
}

function MetricBars({ jets }: { jets: ComparedJet[] }) {
  const [ref, revealed] = useReveal<HTMLDivElement>()
  return <div ref={ref} className={`metric-panel compare-panel ${revealed ? 'bars-visible' : ''}`}><p className="eyebrow">SPEC // BENCHMARKS</p><h3>Performance figures</h3><p className="compare-caption">Bars use midpoints for ranges and the quoted figure for minimums. Lower cost is preferable.</p><div className="metric-grid">
    {chartMetrics.map((row) => {
      const values = jets.map(({ specs }) => midpoint(row.numeric!(specs)))
      const max = Math.max(1, ...values.map((value) => value ?? 0))
      return <div className="metric-group" key={row.label}><h4>{row.label}</h4>{jets.map(({ jet, specs, short, color }, i) => <div className="metric-series" key={jet.id} style={{ '--series': color, '--bar': `${values[i] === null ? 0 : 100 * values[i]! / max}%`, '--series-delay': `${i * 80}ms` } as CSSProperties}><div><span>{short}</span><span>{row.text(specs)}</span></div><div className="metric-track" aria-hidden="true"><i /></div></div>)}</div>
    })}
  </div></div>
}

const comparisonRows = [...flightSpecs, ...airframeSpecs, radar, ...armamentSpecs]

export function Compare({ jets, onRemove, onClear }: CompareProps) {
  return <section id="compare" className="section section-band" aria-labelledby="compare-title"><div className="container-shell">
    <SectionTitle title="Compare aircraft" index="03" label="SIDE-BY-SIDE ANALYSIS" detail="Compare up to three aircraft by published specifications and the editorial capability index." id="compare-title" />
    {jets.length === 0 ? <div className="empty-panel compare-empty"><span className="empty-reticle"><Icon name="compare" /></span><h3>Start a comparison</h3><p>Open an aircraft from the fleet and select <strong>Add to compare</strong>. Choose two or three to compare their specs and capability profiles side by side.</p><a className="button secondary" href="#fleet">Browse the fleet <Icon name="arrow" /></a></div> : <>
      <div className="compare-controls"><p><span>{jets.length} / {comparisonLimit}</span> AIRCRAFT SELECTED</p>{jets.length < 2 && <a className="text-button" href="#fleet"><Icon name="plus" /> Add another from the fleet</a>}<button type="button" className="text-button" onClick={() => { onClear(); document.getElementById('compare-title')?.focus({ preventScroll: true }) }}><Icon name="close" /> Clear all</button></div>
      <div className="comparison-table-wrap" role="region" aria-label="Scrollable aircraft comparison table" tabIndex={0}>
        <table className="comparison-table" style={{ '--aircraft-count': jets.length } as CSSProperties}>
          <caption className="sr-only">Aircraft specifications side by side</caption>
          <thead><tr><th scope="col"><span className="table-kicker">SPEC // INDEX</span>Specification</th>{jets.map(({ jet, variant, name, color }) => <th key={jet.id} scope="col" style={{ '--series': color } as CSSProperties}><div className="table-aircraft"><Airframe id={jet.id} variant={variant} /><div><a href={`#/jet/${jet.id}`} onClick={openJetLink}>{name}</a><GenBadge generation={jet.generation} /></div><button className="icon-button" type="button" aria-label={`Remove ${name} from comparison`} onClick={() => { onRemove(jet.id); document.getElementById('compare-title')?.focus({ preventScroll: true }) }}><Icon name="close" /></button></div></th>)}</tr></thead>
          <tbody>{comparisonRows.map((row) => {
            const winners = row.numeric ? bestValues(jets.map(({ specs }) => row.numeric!(specs)), row.lower) : new Set<number>()
            return <tr key={row.label}><th scope="row">{row.label}</th>{jets.map(({ jet, specs }, i) => <td key={jet.id} className={winners.has(i) ? 'best-value' : undefined}>{winners.has(i) && <><Icon name="check" /><span className="sr-only">Best published figure: </span></>}{row.text(specs)}</td>)}</tr>
          })}</tbody>
        </table>
      </div>
      <p className="compare-footnote"><Icon name="info" /> Highlights use comparable public figures; overlapping estimates can leave a row without a winner. Costs are nominal USD from different production lots and years.</p>
      <div className="compare-charts"><div className="compare-panel compare-radar"><p className="eyebrow">INDEX // CAPABILITY</p><h3>Capability overlay</h3><p className="compare-caption">{indexLabel} (0–10).</p><RadarChart plots={jets} /><ul className="plot-legend">{jets.map(({ short, color }) => <li key={short}><i style={{ background: color }} />{short}</li>)}</ul></div><MetricBars jets={jets} /></div>
    </>}
  </div></section>
}
