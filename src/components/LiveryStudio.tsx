import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, RefObject } from 'react'
import { concepts, conceptViews, fictionalLabel } from '../data/india'
import type { ConceptId } from '../data/india'
import { liveries, liveryById } from '../data/liveries'
import type { Livery, LiveryId } from '../data/liveries'
import { LiveryEmblem } from '../art/LiveryMotif'
import { backdrops, defaults, exportStudioPng, loadStudio, placements, randomStudio, readStudioHash, studioColors, studioHash, studioKey } from '../indiaStudio'
import type { StudioSettings } from '../indiaStudio'
import { writeStorage } from '../model'
import { replaceRouteHash } from '../routing'
import { JetSVG } from './JetSVG'
import { Icon } from './ui'

type StudioSession = { settings: StudioSettings; previousPaint?: StudioSettings; repaintKey: number }

function Swatches({ palette }: { palette: Livery['palette'] }) {
  return <span className="palette-swatches" aria-hidden="true">{palette.map((color) => <i key={color} style={{ backgroundColor: color }} />)}</span>
}

function LiveryInfo({ livery }: { livery: Livery }) {
  const accent = livery.palette[2] ?? livery.palette[1]
  return <aside className="livery-info" aria-label="Selected livery information" style={{ '--livery-accent': accent } as CSSProperties}>
    <div className="livery-info-heading"><svg viewBox="-40 -40 80 80" aria-hidden="true"><LiveryEmblem id={livery.id} /></svg><div><p className="india-micro">LIVERY BRIEF / {String(liveries.indexOf(livery) + 1).padStart(2, '0')}</p><h4>{livery.deity}</h4><p>{livery.domain}</p></div><Swatches palette={livery.palette} /></div>
    <dl className="livery-infobox"><div><dt>Signature motif</dt><dd>{livery.motif}</dd></div><div><dt>Tail art</dt><dd>{livery.tail}</dd></div><div><dt>Original palette</dt><dd className="palette-codes">{livery.palette.join(' · ')}</dd></div></dl>
    <div className="livery-mantra"><p className="india-micro">SHORT INVOCATION</p><p lang="sa-Deva" className="devanagari">{livery.mantra}</p><p className="transliteration">{livery.transliteration}</p><p>{livery.meaning}</p></div>
  </aside>
}

function Slider({ label, value, min = 0, max = 100, onChange }: { label: string; value: number; min?: number; max?: number; onChange: (value: number) => void }) {
  return <label className="studio-slider"><span>{label}</span><output aria-hidden="true">{value}%</output><input type="range" aria-label={label} aria-valuetext={`${value} percent`} min={min} max={max} value={value} onChange={(event) => onChange(event.currentTarget.valueAsNumber)} style={{ '--range-progress': `${100 * (value - min) / (max - min)}%` } as CSSProperties}/></label>
}

function Picker({ label, value, overridden, onChange }: { label: string; value: string; overridden: boolean; onChange: (value: string) => void }) {
  return <label className="studio-picker"><span>{label}</span><span className="picker-value"><input type="color" aria-label={label} value={value} onInput={(event) => onChange(event.currentTarget.value)} /><span><strong>{value.toUpperCase()}</strong><small>{overridden ? 'Override' : 'Palette'}</small></span></span></label>
}

function Select<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: Record<T, string>; onChange: (value: T) => void }) {
  return <label className="studio-select"><span>{label}</span><select aria-label={label} value={value} onChange={(event) => onChange(event.currentTarget.value as T)}>{(Object.keys(options) as T[]).map((option) => <option key={option} value={option}>{options[option]}</option>)}</select></label>
}

function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: () => void }) {
  return <button className="studio-toggle" type="button" aria-pressed={value} onClick={onChange}><span>{label}</span><span className="studio-switch" aria-hidden="true"><i /></span></button>
}

export function LiveryStudio({ hash, svgRef }: { hash: string; svgRef: RefObject<SVGSVGElement | null> }) {
  const [session, setSession] = useState<StudioSession>(() => ({ settings: loadStudio(hash), repaintKey: 0 }))
  const [hover, setHover] = useState<LiveryId>()
  const [message, setMessage] = useState('')
  const [exporting, setExporting] = useState(false)
  const host = useRef<HTMLElement>(null)
  const editedHash = useRef<string | undefined>(undefined)
  const chips = useRef<HTMLDivElement>(null)
  const { settings } = session
  const livery = liveryById.get(settings.livery)!
  const colors = studioColors(settings)
  const preview = hover && liveryById.get(hover)

  useLayoutEffect(() => {
    const fromHash = readStudioHash(hash)
    if (fromHash && hash !== editedHash.current) host.current?.scrollIntoView({ behavior: 'instant' })
    editedHash.current = undefined
    if (!fromHash || (!fromHash.jet && !fromHash.livery)) return
    setSession((current) => {
      const next = { ...current.settings, ...fromHash }
      if (next.jet === current.settings.jet && next.livery === current.settings.livery) return current
      return { settings: next, repaintKey: current.repaintKey }
    })
  }, [hash])

  useEffect(() => { writeStorage(studioKey, settings) }, [settings])

  useLayoutEffect(() => {
    const row = chips.current
    const selected = row?.querySelector('[aria-pressed="true"]')
    if (!row || !selected) return
    const group = row.getBoundingClientRect()
    const chip = selected.getBoundingClientRect()
    if (chip.left < group.left + 3) row.scrollLeft += chip.left - group.left - 4
    else if (chip.right > group.right - 3) row.scrollLeft += chip.right - group.right + 4
  }, [settings.livery])

  function commit(next: StudioSettings) {
    const stageBounds = svgRef.current?.getBoundingClientRect()
    const wipe = next.livery !== settings.livery && next.jet === settings.jet && next.view === settings.view && stageBounds && stageBounds.top < innerHeight && stageBounds.bottom > 0 && !matchMedia('(prefers-reduced-motion: reduce)').matches
    setSession({ settings: next, previousPaint: wipe ? settings : undefined, repaintKey: session.repaintKey + 1 })
    const route = readStudioHash(location.hash)
    if (route && (route.jet !== next.jet || route.livery !== next.livery)) {
      editedHash.current = studioHash(next)
      replaceRouteHash(editedHash.current)
    }
  }

  function adjust<T extends keyof StudioSettings>(key: T, value: StudioSettings[T]) {
    if (settings[key] !== value) commit({ ...settings, [key]: value })
  }

  function shortcuts(event: KeyboardEvent<HTMLElement>) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'Escape' && (settings.primary || settings.accent)) {
      event.preventDefault()
      commit({ ...settings, primary: null, accent: null })
      setMessage('Color overrides cleared.')
      return
    }
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    if (event.target instanceof Element && event.target.closest('input, select, textarea, [contenteditable="true"]')) return
    event.preventDefault()
    const delta = event.key === 'ArrowLeft' ? -1 : 1
    const index = liveries.indexOf(livery)
    const next = liveries[(index + delta + liveries.length) % liveries.length]
    adjust('livery', next.id)
    if (event.target instanceof Element && event.target.closest('.livery-chip')) {
      event.currentTarget.querySelector<HTMLButtonElement>(`[data-livery="${next.id}"]`)?.focus()
    }
  }

  async function download() {
    const svg = svgRef.current
    if (!svg || exporting) return
    setMessage('')
    setExporting(true)
    try {
      await exportStudioPng(svg, `${concepts[settings.jet].fileName}-${settings.livery}`)
      setMessage('PNG export ready · 1920 × 1120.')
    } catch {
      setMessage('PNG could not be exported. Please try again.')
    } finally {
      setExporting(false)
    }
  }

  return <section ref={host} className="india-block studio" id="india-studio" aria-labelledby="india-studio-title" onKeyDown={shortcuts}>
    <div className="india-subheading"><div><p className="india-micro"><i /> 03 / PAINT &amp; FINISH</p><h3 id="india-studio-title" tabIndex={-1}>Livery Studio</h3></div><p>Choose an airframe and a tribute. Repaint it live, switch the camera angle and take your artwork with you.</p></div>
    <div className="studio-layout">
      <div className="studio-presenter">
        <div className="studio-stage" tabIndex={0} aria-label="Livery preview. Use left or right arrow keys to cycle liveries." style={{ '--stage-hue': preview ? preview.palette[2] ?? preview.palette[1] : colors.accent } as CSSProperties}>
          <div className="studio-stage-bar"><span><i /> HANGAR FEED</span><span>LIVE SVG <b /> 2× PNG</span></div>
          <JetSVG settings={settings} previousPaint={session.previousPaint} repaintKey={session.repaintKey} svgRef={svgRef} />
          <div className="studio-stage-bar studio-stage-bottom"><span>{concepts[settings.jet].name} / {conceptViews[settings.view]}</span><span>ILLUSTRATION · NOT TO SCALE</span></div>
          <p className="stage-fictional">{fictionalLabel}</p>
        </div>
        <LiveryInfo livery={livery} />
      </div>
      <div className="studio-rail" aria-label="Livery controls">
        <div className="rail-title"><Icon name="sliders" /><h4>Paint controls</h4></div>
        <fieldset className="studio-fieldset"><legend>01 / AIRFRAME</legend><div className="studio-segments">{(['vajra', 'garuda'] as const).map((id: ConceptId) => <button key={id} type="button" aria-pressed={settings.jet === id} onClick={() => adjust('jet', id)}>{concepts[id].name}</button>)}</div></fieldset>
        <fieldset className="studio-fieldset"><legend>02 / LIVERY <span>12 TRIBUTES</span></legend><div ref={chips} className="livery-chips">{liveries.map((item) => <button key={item.id} data-livery={item.id} className="livery-chip" aria-pressed={settings.livery === item.id} type="button" style={{ '--chip-accent': item.palette[2] ?? item.palette[1] } as CSSProperties} onPointerEnter={() => setHover(item.id)} onPointerLeave={() => setHover(undefined)} onFocus={() => setHover(item.id)} onBlur={() => setHover(undefined)} onClick={() => adjust('livery', item.id)}><Swatches palette={item.palette}/><span>{item.deity}</span></button>)}</div></fieldset>
        <fieldset className="studio-fieldset"><legend>03 / PROJECTION &amp; COLOR</legend>
          <div className="studio-control-pairs"><Select label="View" options={conceptViews} value={settings.view} onChange={(value) => adjust('view', value)} /><Select label="Hangar backdrop" options={backdrops} value={settings.backdrop} onChange={(value) => adjust('backdrop', value)} /></div>
          <div className="studio-control-pairs"><Picker label="Primary hue" value={colors.primary} overridden={settings.primary !== null} onChange={(value) => adjust('primary', value)} /><Picker label="Accent hue" value={colors.accent} overridden={settings.accent !== null} onChange={(value) => adjust('accent', value)} /></div>
        </fieldset>
        <fieldset className="studio-fieldset"><legend>04 / DECALS &amp; FINISH</legend>
          <Slider label="Motif intensity" value={settings.intensity} onChange={(value) => adjust('intensity', value)} /><Slider label="Decal scale" value={settings.scale} min={60} max={160} onChange={(value) => adjust('scale', value)} />
          <Select label="Emblem placement" options={placements} value={settings.placement} onChange={(value) => adjust('placement', value)} />
          <Slider label="Weathering" value={settings.weathering} onChange={(value) => adjust('weathering', value)} />
          <div className="studio-control-pairs"><Toggle label="IAF markings" value={settings.markings} onChange={() => adjust('markings', !settings.markings)} /><Toggle label="Afterburner" value={settings.afterburner} onChange={() => adjust('afterburner', !settings.afterburner)} /></div>
        </fieldset>
        <div className="studio-buttons"><button type="button" className="button secondary" onClick={() => { commit({ ...defaults }); setHover(undefined); setMessage('Studio reset to defaults.') }}><Icon name="close" /> Reset</button><button type="button" className="button secondary" onClick={() => { const next = randomStudio(settings); commit(next); setHover(undefined); setMessage(`Divine Roulette selected ${liveryById.get(next.livery)!.deity}.`) }}><Icon name="activity" /> Divine Roulette</button><button className="button studio-export" type="button" onClick={download} aria-disabled={exporting || undefined}><Icon name="down" />{exporting ? 'Exporting…' : 'Export PNG'}</button></div>
        <p className="studio-message" role="status">{message}</p>
        <p className="studio-shortcuts"><kbd>←</kbd> <kbd>→</kbd> Cycle liveries <span><kbd>Esc</kbd> Clear overrides</span></p>
      </div>
    </div>
    <p className="studio-footnote"><Icon name="info" /> Liveries are reverent artistic tributes using stylized iconography.</p>
  </section>
}
