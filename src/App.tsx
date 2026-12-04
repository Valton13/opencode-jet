import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Detail } from './components/Detail'
import { Compare, CompareTray } from './components/Compare'
import { Fleet } from './components/Fleet'
import { Hero } from './components/Hero'
import { IndiaSection } from './components/IndiaSection'
import { Nav } from './components/Nav'
import { Footer, Glossary, Nations, Timeline, Watchlist } from './components/Reference'
import { filterFleet, loadFilters, sections, writeStorage } from './model'
import { aircraft, aircraftById } from './data/aircraft'
import type { VariantId } from './data/aircraft'
import { comparisonLimit, getComparedJets, loadComparison } from './comparison'
import { jetFromHash, useRoute } from './routing'

export function App() {
  const [filters, setFilters] = useState(loadFilters)
  const [comparison, setComparison] = useState(loadComparison)
  const [notice, setNotice] = useState<{ message: string; overflow?: boolean }>()
  const search = useRef<HTMLInputElement>(null)
  const jets = useMemo(() => filterFleet(filters), [filters])
  const hash = useRoute()
  const jet = jetFromHash(hash)
  const selected = comparison.find((item) => item.id === jet?.id)
  const comparedJets = getComparedJets(comparison)

  useLayoutEffect(() => {
    // Fragment navigation can run before React mounts the section elements.
    const section = sections.find((id) => `#${id}` === location.hash)
    if (section) document.getElementById(section)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  useEffect(() => { writeStorage('filters', filters) }, [filters])
  useEffect(() => { writeStorage('comparison', comparison) }, [comparison])
  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(undefined), 2700)
    return () => window.clearTimeout(timer)
  }, [notice])

  function addToCompare(id: string, variant?: VariantId) {
    const existing = comparison.some((item) => item.id === id)
    if (!existing && comparison.length === comparisonLimit) {
      setNotice({ message: 'Compare is full. Remove an aircraft to add another.', overflow: true })
      return
    }
    setComparison((current) => existing ? current.map((item) => item.id === id ? { id, variant } : item) : [...current, { id, variant }])
    const name = variant ? `F-35${variant}` : aircraftById.get(id)?.short
    setNotice({ message: `${name} ${existing ? 'updated in' : 'added to'} compare.` })
  }

  function focusSearch() {
    search.current?.focus({ preventScroll: true })
    document.getElementById('fleet')?.scrollIntoView()
  }

  function removeFromCompare(id: string) {
    setComparison((current) => current.filter((item) => item.id !== id))
    setNotice(undefined)
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.ctrlKey || event.altKey || event.metaKey || event.defaultPrevented) return
      if (event.target instanceof HTMLElement && (event.target.isContentEditable || event.target.closest('input, textarea, select, dialog'))) return
      event.preventDefault()
      focusSearch()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Nav generation={filters.generation} onGeneration={(generation) => setFilters((current) => ({ ...current, generation }))} onSearch={focusSearch} />
    <main id="main-content" tabIndex={-1}>
      <div id="top" /><Hero /><Fleet filters={filters} setFilters={setFilters} jets={jets} search={search} /><Nations /><IndiaSection hash={hash} />
      <Compare jets={comparedJets} onRemove={removeFromCompare} onClear={() => { setComparison([]); setNotice(undefined) }} />
      <Timeline /><Glossary /><Watchlist />
    </main>
    <Footer hasTray={comparison.length > 0} />
    <CompareTray jets={comparedJets} onRemove={removeFromCompare} />
    {jet && <Detail jet={jet} sequence={jets.some((item) => item.id === jet.id) ? jets : aircraft} compareVariant={selected && (selected.variant ?? 'selected')} onCompare={addToCompare} notice={notice} />}
  </>
}
