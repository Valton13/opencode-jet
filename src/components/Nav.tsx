import { useEffect, useRef, useState } from 'react'
import { sections } from '../model'
import type { Filters, SectionId } from '../model'
import { GenPills } from './Fleet'
import { Brand, Icon } from './ui'

export function Nav({ generation, onGeneration, onSearch }: { generation: Filters['generation']; onGeneration: (value: Filters['generation']) => void; onSearch: () => void }) {
  const [active, setActive] = useState<SectionId>()
  const [compact, setCompact] = useState(false)
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const targets = sections.flatMap((id) => {
      const node = document.getElementById(id)
      return node ? [{ id, node }] : []
    }).sort((a, b) => a.node.offsetTop - b.node.offsetTop)
    const sync = () => {
      setCompact(window.scrollY > 36)
      // Keep the current section active until the next heading clears the nav.
      setActive(targets.filter(({ node }) => node.getBoundingClientRect().top <= 148).at(-1)?.id)
    }
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    return () => { window.removeEventListener('scroll', sync); window.removeEventListener('resize', sync) }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); menu.current?.focus() }
    }
    const onPointer = (event: PointerEvent) => {
      if (event.target instanceof Element && !event.target.closest('.site-header')) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('pointerdown', onPointer) }
  }, [open])

  const links = sections.map((id) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{id}</a>)
  const applyGeneration = (value: Filters['generation']) => {
    onGeneration(value)
    setOpen(false)
    if (location.hash !== '#fleet') location.hash = 'fleet'
    else document.getElementById('fleet')?.scrollIntoView()
  }

  return <header className={`site-header ${compact ? 'nav-compact' : ''}`} onBlur={(event) => { if (open && event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}>
    <div className="container-shell nav-row">
      <Brand />
      <nav className="nav-links" aria-label="Main navigation">{links}</nav>
      <div className="nav-actions">
        <div className="nav-generations"><GenPills value={generation} onChange={applyGeneration} /></div>
        <button className="icon-button nav-search" type="button" aria-label="Focus fleet search" aria-keyshortcuts="/" onClick={() => { setOpen(false); onSearch() }}><Icon name="search" /><kbd>/</kbd></button>
        <button ref={menu} className="icon-button nav-toggle" type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button>
      </div>
    </div>
    <div id="mobile-navigation" className="mobile-nav" hidden={!open}>
      <nav aria-label="Mobile navigation">{links}</nav>
      <GenPills value={generation} onChange={applyGeneration} />
    </div>
  </header>
}
