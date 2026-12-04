import { useId, useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import { Airframe } from '../art/Airframe'
import { Flag } from '../art/Flag'
import type { Aircraft, Specs, VariantId } from '../data/aircraft'
import { nations } from '../data/nations'
import { figure } from '../model'
import { closeJet, replaceJet } from '../routing'
import { airframeSpecs, armamentSpecs, flightSpecs, overviewSpecs, sensorSpecs } from '../specs'
import { GenBadge, Icon, StatusChip } from './ui'
import { indexLabel, RadarChart } from './RadarChart'

const tabs = ['Overview', 'Specs', 'Armament', 'Operators'] as const
type Tab = typeof tabs[number]

function SpecTable({ rows, specs }: { rows: typeof flightSpecs; specs: Specs }) {
  return <dl className="spec-table">{rows.map((row) => <div key={row.label}><dt>{row.label}</dt><dd>{row.text(specs)}</dd></div>)}</dl>
}

function JetProfile({ jet, compareVariant, onCompare }: { jet: Aircraft; compareVariant?: VariantId | 'selected'; onCompare: (id: string, variant?: VariantId) => void }) {
  const [tab, setTab] = useState<Tab>('Overview')
  const [variantId, setVariant] = useState<VariantId>(compareVariant === 'B' || compareVariant === 'C' ? compareVariant : 'A')
  const tabPrefix = useId()
  const variant = jet.variants?.find(({ id }) => id === variantId)
  const { specs, scores, operators } = variant ?? jet
  const accent = jet.generation === '5' ? 'var(--color-cyan)' : 'var(--color-amber)'
  const isSelected = compareVariant === (variant?.id ?? 'selected')
  const compareLabel = isSelected ? 'In compare' : compareVariant ? 'Update compare variant' : 'Add to compare'
  const productionCount = jet.built === null ? 'Count not established.' : `${typeof jet.built === 'object' && 'kind' in jet.built && jet.built.kind === 'minimum' ? '' : 'Approx. '}${figure(jet.built, 'aircraft', false)}.`

  function switchTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const offsets: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, Home: -index, End: tabs.length - 1 - index }
    if (!Object.hasOwn(offsets, event.key)) return
    event.preventDefault()
    const next = (index + offsets[event.key] + tabs.length) % tabs.length
    setTab(tabs[next])
    document.getElementById(`${tabPrefix}-${tabs[next]}`)?.focus()
  }

  const panels: Record<Tab, ReactNode> = {
    Overview: <><p className="profile-description">{jet.description}</p><aside className="doctrine"><Icon name="crosshair" /><div><span>DESIGN DOCTRINE</span><p>{jet.doctrine}</p></div></aside><div className="profile-radar"><div><p className="eyebrow">CAPABILITY PROFILE</p><h3>Editorial index</h3><p>{indexLabel}. Scores are relative within this directory, on a scale of 0–10.</p></div><RadarChart plots={[{ name: variant ? `F-35${variant.id}` : jet.short, scores, color: accent }]} /></div></>,
    Specs: <><h3 className="panel-heading">Flight performance</h3><SpecTable rows={flightSpecs} specs={specs} /><h3 className="panel-heading">Airframe & cost</h3><SpecTable rows={airframeSpecs} specs={specs} /><h3 className="panel-heading">Sensors & signature</h3><SpecTable rows={sensorSpecs} specs={specs} /></>,
    Armament: <><h3 className="panel-heading">Carriage & gun</h3><SpecTable rows={armamentSpecs} specs={specs} /><h3 className="panel-heading">Signature weapons</h3><ul className="weapon-list">{specs.weapons.map((weapon) => <li key={weapon}>{weapon}</li>)}</ul><p className="profile-note">Named examples reflect published integration, reporting or program plans as indicated. Nominal station counts do not describe a single load configuration.</p></>,
    Operators: <><h3 className="panel-heading">{variant ? `F-35${variant.id} operators` : 'Operator nations'}</h3>{operators.length ? <ul className="operator-list">{operators.map(({ nation, note }) => <li key={nation}><Flag code={nation} /><div><strong>{nations[nation][0]}</strong><p>{note}</p></div></li>)}</ul> : <p className="profile-note">No confirmed operational operator for this specific standard in the source snapshot.</p>}<h3 className="panel-heading">Production snapshot</h3><p className="profile-note">{productionCount} {jet.builtNote}</p></>,
  }

  return <div className={`profile ${jet.generation === '5' ? 'profile-five' : 'profile-four'}`}>
    <div className="profile-identification">
      <div className="profile-headline"><div className="profile-flags">{jet.origin.map((code) => <Flag key={code} code={code} />)}<span>{jet.origin.map((code) => nations[code][0]).join(' / ')}</span></div><h2 id="profile-title">{jet.name}</h2><p>{jet.maker} <i /> {jet.role}</p></div>
      <div className="profile-tags"><GenBadge generation={jet.generation} /><StatusChip status={jet.status} /></div>
    </div>
    <div className="profile-grid">
      <div className="profile-left">
        <div className="profile-visual"><span className="profile-crosshair"><Icon name="crosshair" /> AIRFRAME STUDY</span><div className="profile-reticle" /><Airframe id={jet.id} variant={variant?.id} className="profile-airframe" label={`Top-view silhouette of ${variant ? `F-35${variant.id}` : jet.name}`} /><span className="visual-caption">TOP VIEW <i /> NOT TO SCALE</span></div>
        {jet.variants && <div className="variant-control"><div className="variant-buttons" role="group" aria-label="F-35 variant">{jet.variants.map(({ id, label }) => <button key={id} type="button" aria-pressed={variantId === id} onClick={() => setVariant(id)} aria-label={`F-35${id}: ${label}`}>F-35{id}</button>)}</div><p>{variant?.label} · first flight {variant?.year}</p></div>}
        <dl className="profile-quick">{overviewSpecs.map((row) => <div key={row.label}><dt>{row.label}</dt><dd>{row.text(specs)}</dd></div>)}</dl>
        <button type="button" className={`button ${isSelected ? 'secondary' : 'primary'} profile-compare`} aria-disabled={isSelected || undefined} onClick={() => { if (!isSelected) onCompare(jet.id, variant?.id) }}><Icon name={isSelected ? 'check' : 'plus'} />{compareLabel}</button>
      </div>
      <div className="profile-right">
        <div className="profile-tabs" role="tablist" aria-label="Aircraft information">{tabs.map((name, i) => <button key={name} type="button" id={`${tabPrefix}-${name}`} role="tab" aria-selected={tab === name} aria-controls={`${tabPrefix}-panel-${name}`} tabIndex={tab === name ? 0 : -1} onClick={() => setTab(name)} onKeyDown={(event) => switchTab(event, i)}>{name}</button>)}</div>
        {tabs.map((name) => <div key={name} id={`${tabPrefix}-panel-${name}`} role="tabpanel" tabIndex={0} aria-labelledby={`${tabPrefix}-${name}`} hidden={name !== tab} className="profile-panel">{name === tab && panels[name]}</div>)}
        <div className="profile-footnote"><Icon name="info" /><div><p>Figures are public estimates. Configuration and mission profile can change reported performance.</p>
          <p>First flight: {jet.year}{jet.yearEstimated ? ' (est.)' : ''}. {jet.milestone} {jet.generationNote && `${jet.generationNote}.`}</p>{jet.statusNote && <p>{jet.statusNote}</p>}
          <details className="source-details"><summary>Aircraft sources</summary><ul>{jet.sources.map(([label, url]) => <li key={url}><a href={url} target="_blank" rel="noreferrer">{label} <Icon name="diagonal" /></a></li>)}</ul></details>
        </div></div>
      </div>
    </div>
  </div>
}

export function Detail({ jet, sequence, compareVariant, onCompare, notice }: { jet: Aircraft; sequence: readonly Aircraft[]; compareVariant?: VariantId | 'selected'; onCompare: (id: string, variant?: VariantId) => void; notice?: { message: string; overflow?: boolean } }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  const index = sequence.findIndex(({ id }) => id === jet.id)
  const canNavigate = sequence.length > 1
  function move(direction: number) {
    if (canNavigate) replaceJet(sequence[(index + direction + sequence.length) % sequence.length].id)
  }

  useLayoutEffect(() => {
    const modal = dialog.current!
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null
    document.body.classList.add('detail-open')
    modal.showModal()
    close.current?.focus({ preventScroll: true })
    return () => {
      modal.close()
      document.body.classList.remove('detail-open')
      const returnFocus = trigger && trigger !== document.body && trigger.isConnected ? trigger : document.getElementById('fleet-title')
      if (!returnFocus) return
      const hash = location.hash
      returnFocus.focus({ preventScroll: true })
      // Fragment history traversal can clear focus after React closes the dialog.
      requestAnimationFrame(() => {
        if (location.hash === hash && returnFocus.isConnected && document.activeElement === document.body && !document.querySelector('.detail-dialog[open]')) {
          returnFocus.focus({ preventScroll: true })
        }
      })
    }
  }, [])

  useLayoutEffect(() => {
    dialog.current?.scrollTo({ top: 0, behavior: 'instant' })
    if (!dialog.current?.contains(document.activeElement)) close.current?.focus({ preventScroll: true })
  }, [jet.id])

  function handleKey(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      move(event.key === 'ArrowLeft' ? -1 : 1)
    }
    if (event.key === 'Tab') {
      const focusable = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), summary, [tabindex]')).filter((node) => {
        // A closed disclosure can report layout boxes for links that cannot receive focus.
        const disclosure = node.closest('details:not([open])')
        return node.tabIndex >= 0 && node.getClientRects().length > 0 && (!disclosure || disclosure.querySelector(':scope > summary') === node)
      })
      const first = focusable[0], last = focusable.at(-1)
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
    }
  }

  return <dialog ref={dialog} className="detail-dialog" aria-labelledby="profile-title" onKeyDown={handleKey} onCancel={(event) => { event.preventDefault(); closeJet() }} onClick={(event) => { if (event.target === event.currentTarget) { const r = event.currentTarget.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) closeJet() } }}>
    <div className="detail-bar">
      <span><Icon name="crosshair" /> <b>AIRFRAME</b> // {String(index + 1).padStart(2, '0')} OF {String(sequence.length).padStart(2, '0')}</span>
      <div><button type="button" className="icon-button detail-prev" aria-label="Previous aircraft" onClick={() => move(-1)} disabled={!canNavigate}><Icon name="chevron" /></button><button type="button" className="icon-button" aria-label="Next aircraft" onClick={() => move(1)} disabled={!canNavigate}><Icon name="chevron" /></button><button type="button" className="icon-button" ref={close} aria-label="Close aircraft detail" onClick={closeJet}><Icon name="close" /></button></div>
    </div>
    <JetProfile key={jet.id} jet={jet} compareVariant={compareVariant} onCompare={onCompare} />
    <div className={`detail-toast ${notice?.overflow ? 'toast-overflow' : ''}`} role="status">{notice && <><Icon name="info" />{notice.message}</>}</div>
  </dialog>
}
