import { useEffect } from 'react'
import type { RefObject } from 'react'

export function useIndiaMotion(chakraRef: RefObject<SVGGElement | null>, stageRef: RefObject<SVGSVGElement | null>) {
  useEffect(() => {
    const chakra = chakraRef.current!
    const stage = stageRef.current!
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const header = chakra.ownerSVGElement!
    let headerVisible = false
    let stageVisible = false
    let frame = 0
    let lastTime = 0
    let angle = 0
    let exhaustTime = 0
    let repaint: SVGRectElement | null = null
    let repaintTime = 0

    function draw(time: number) {
      frame = 0
      const dt = lastTime ? Math.min(time - lastTime, 48) : 0
      lastTime = time
      if (headerVisible) {
        angle = (angle + dt * .006) % 360
        chakra.setAttribute('transform', `rotate(${angle} 128 128)`)
      }
      if (stageVisible) {
        exhaustTime += dt
        const sweep = stage.querySelector<SVGRectElement>('[data-repaint]')
        if (sweep !== repaint) {
          repaint = sweep
          repaintTime = 0
        }
        if (repaint && repaintTime < 400) {
          repaintTime = Math.min(400, repaintTime + dt)
          const progress = repaintTime / 400
          repaint.setAttribute('width', String(640 * (1 - (1 - progress) ** 2)))
        }
        stage.querySelectorAll<SVGGElement>('[data-exhaust-plume]').forEach((plume, i) => {
          const phase = exhaustTime * .039 + i * 2
          plume.setAttribute('opacity', String(.86 + .085 * Math.sin(phase) + .04 * Math.sin(phase * 2.71)))
          plume.setAttribute('transform', `scale(${1 + .14 * Math.sin(phase * 1.31)} ${1 + .07 * Math.cos(phase)})`)
        })
      }
      sync()
    }

    function sync() {
      if (!motion.matches && !document.hidden && (headerVisible || stageVisible)) {
        if (!frame) frame = requestAnimationFrame(draw)
      } else {
        cancelAnimationFrame(frame)
        frame = lastTime = 0
        if (motion.matches) {
          repaint = stage.querySelector<SVGRectElement>('[data-repaint]')
          repaint?.setAttribute('width', '640')
          repaintTime = 400
          chakra.removeAttribute('transform')
          stage.querySelectorAll('[data-exhaust-plume]').forEach((plume) => {
            plume.setAttribute('opacity', '.9')
            plume.removeAttribute('transform')
          })
        }
      }
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === header) headerVisible = entry.isIntersecting
        else stageVisible = entry.isIntersecting
      }
      sync()
    })
    observer.observe(header)
    observer.observe(stage)
    document.addEventListener('visibilitychange', sync)
    motion.addEventListener('change', sync)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', sync)
      motion.removeEventListener('change', sync)
    }
  }, [chakraRef, stageRef])
}
