import { useEffect, useRef } from 'react'
import { Airframe } from '../art/Airframe'
import { aircraft } from '../data/aircraft'
import { number, operatorCodes } from '../model'
import { Icon } from './ui'

const stats = [
  { icon: 'plane', label: 'Aircraft indexed', value: aircraft.length },
  { icon: 'globe', label: 'Operator nations', value: operatorCodes.length },
  { icon: 'layers', label: 'Generations', value: new Set(aircraft.map((jet) => jet.generation)).size },
] as const

const tau = Math.PI * 2
const echoes = Array.from({ length: 30 }, (_, i) => ({
  x: (Math.sin(i * 94.43) + 1) / 2, y: (Math.cos(i * 31.88) + 1) / 2, size: i % 5 === 0 ? 1.7 : .8,
}))

function RadarFace() {
  return <svg className="radar-face" viewBox="0 0 500 500" aria-hidden="true">
    <g fill="none" stroke="currentColor">
      {[77, 121, 169, 209, 225].map((radius) => <circle key={radius} cx="250" cy="250" r={radius} opacity={radius === 209 ? .52 : .23} strokeDasharray={radius === 225 ? '1 5' : undefined} />)}
      <path d="M250 16v468M16 250h468M102 102l296 296m0-296L102 398" strokeDasharray="3 7" opacity=".32" />
      <path d="M250 25a225 225 0 0 1 158 65m67 160a225 225 0 0 1-63 156M250 475a225 225 0 0 1-158-65M25 250A225 225 0 0 1 89 93" opacity=".43" />
      {Array.from({ length: 72 }, (_, i) => <path key={i} d={`M250 ${i % 6 === 0 ? 34 : 38}v${i % 6 === 0 ? 10 : 4}`} transform={`rotate(${i * 5} 250 250)`} opacity={i % 6 === 0 ? .7 : .26} />)}
      <path d="M76 135h44l43 41m176 127 44 48h51M92 351h39l44-31" strokeDasharray="2 3" opacity=".62" />
      <path d="M76 131v8m-4-4h8M434 347v8m-4-4h8M92 347v8m-4-4h8" opacity=".8" />
      <rect x="359" y="100" width="5" height="5" fill="currentColor" opacity=".85" />
      <rect x="122" y="302" width="4" height="4" fill="currentColor" opacity=".6" />
      <path d="M202 189h-14v14m110-14h14v14m0 94v14h-14m-110-14v14h14" opacity=".52" />
    </g>
    <g fill="currentColor" opacity=".85" fontSize="8" textAnchor="middle"><text x="250" y="19">000</text><text x="483" y="253">090</text><text x="250" y="489">180</text><text x="17" y="253">270</text></g>
  </svg>
}

export function Hero() {
  const host = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const counters = useRef<Array<HTMLSpanElement | null>>([])

  useEffect(() => {
    const element = host.current!
    const surface = canvas.current!
    const ctx = surface.getContext('2d')
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let frame = 0
    let previous = 0
    let elapsed = 0
    let width = 0
    let height = 0

    function paint() {
      if (ctx && width && height) {
        ctx.clearRect(0, 0, width, height)
        const x = width / 2, y = height / 2, radius = Math.min(x, y) * .9
        const angle = -.85 + elapsed * .0005
        const sweep = .87
        const glow = ctx.createConicGradient(angle - sweep, x, y)
        glow.addColorStop(0, 'rgba(61,255,160,0)')
        glow.addColorStop(sweep / tau, 'rgba(61,255,160,0.25)')
        glow.addColorStop(sweep / tau + .002, 'rgba(61,255,160,0)')
        glow.addColorStop(1, 'rgba(61,255,160,0)')
        ctx.fillStyle = glow
        ctx.beginPath(); ctx.arc(x, y, radius, 0, tau); ctx.fill()
        ctx.strokeStyle = 'rgba(97,255,185,.62)'
        ctx.lineWidth = .75
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius); ctx.stroke()
        for (const echo of echoes) {
          const px = (echo.x - .5) * width + Math.sin(elapsed * .00065 + echo.y * 9) * 9
          const py = (echo.y - .5) * height + Math.cos(elapsed * .00042 + echo.x * 7) * 7
          if (Math.hypot(px, py) > radius) continue
          const fade = ((angle - Math.atan2(py, px)) % tau + tau) % tau
          ctx.fillStyle = `rgba(98,255,182,${.21 + .62 * Math.exp(-1.7 * fade)})`
          ctx.fillRect(x + px, y + py, echo.size, echo.size)
        }
      }
      const progress = motion.matches ? 1 : Math.min(elapsed / 1150, 1)
      if (progress < 1 || progress === 1 && elapsed < 1200 || motion.matches) {
        stats.forEach(({ value }, i) => {
          const counter = counters.current[i]
          if (counter) counter.textContent = number(Math.round(value * (1 - (1 - progress) ** 3)))
        })
      }
    }

    function tick(now: number) {
      frame = 0
      if (previous) elapsed += Math.min(now - previous, 50)
      previous = now
      paint()
      sync()
    }

    function sync() {
      if (visible && !document.hidden && !motion.matches) {
        if (!frame) frame = requestAnimationFrame(tick)
      } else {
        cancelAnimationFrame(frame)
        frame = previous = 0
        if (motion.matches && visible && !document.hidden) paint()
      }
    }

    function resize() {
      const ratio = Math.min(devicePixelRatio || 1, 2)
      width = surface.clientWidth
      height = surface.clientHeight
      surface.width = Math.round(width * ratio)
      surface.height = Math.round(height * ratio)
      ctx?.setTransform(ratio, 0, 0, ratio, 0, 0)
      if (visible && !document.hidden) paint()
    }

    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    const resizeObserver = new ResizeObserver(resize)
    observer.observe(element)
    resizeObserver.observe(surface)
    document.addEventListener('visibilitychange', sync)
    motion.addEventListener('change', sync)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resizeObserver.disconnect()
      document.removeEventListener('visibilitychange', sync)
      motion.removeEventListener('change', sync)
    }
  }, [])

  return <section ref={host} className="hero" aria-labelledby="hero-title">
    <div className="container-shell hero-inner">
      <div className="hero-main">
        <div className="hero-copy">
          <p className="hero-kicker"><i /> FIELD INTELLIGENCE <span>// VOLUME 01</span></p>
          <h1 id="hero-title">AIRPOWER<span className="hero-period">.</span><br/><span className="hero-gradient">DECODED.</span></h1>
          <p className="hero-lede">An illustrated field guide to the aircraft, technology and history of the 4.5th and 5th generations.</p>
          <div className="hero-actions"><a className="button primary" href="#fleet">Explore the fleet <Icon name="arrow" /></a><a className="button secondary" href="#compare"><Icon name="compare" /> Compare jets</a></div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-tag hero-tag-top"><span>FIG. 01</span> AIRFRAME SCAN</div>
          <div className="radar-screen"><RadarFace /><canvas ref={canvas} /><Airframe id="f-22" className="hero-airframe" /><span className="radar-label radar-label-top">TRACK <b>01</b></span><span className="radar-label radar-label-bottom">RETURN <b>LOCKED</b></span></div>
          <div className="hero-tag hero-tag-bottom"><i /><div><b>F-22A RAPTOR</b><span>LOCKHEED MARTIN · 5TH GEN</span></div></div>
        </div>
      </div>
      <div className="hero-bottom">
        <ul className="hero-stats">{stats.map(({ icon, label, value }, i) => <li key={label}><span className="stat-icon"><Icon name={icon} /></span><div><strong aria-hidden="true" ref={(node) => { counters.current[i] = node }}>{number(value)}</strong><span className="sr-only">{number(value)} </span><span>{label}</span></div></li>)}</ul>
        <a className="scroll-cue" href="#fleet">SCROLL TO EXPLORE <Icon name="down" /></a>
      </div>
    </div>
  </section>
}
