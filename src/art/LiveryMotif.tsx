import type { ReactNode } from 'react'
import type { LiveryId } from '../data/liveries'
import type { Projection } from './indiaAirframes'

function RadiantRing({ spokes, radius, rim = true }: { spokes: number; radius: number; rim?: boolean }) {
  return <>{rim && <circle r={radius} fill="none" />}<circle r={radius * .21} fill="none" />{Array.from({ length: spokes }, (_, i) => <path key={i} d={`M0 ${-radius * .26}L0 ${-radius}`} transform={`rotate(${360 * i / spokes})`} />)}</>
}

const feather = <><path d="M-32 22Q-18-17 15-28 36-30 33-12 29 11-32 22ZM-36 28 14-12M-19 17l1-21m6 16 23 2M-10 7l1-20" /><ellipse cx="14" cy="-12" rx="12" ry="8" transform="rotate(-27 14 -12)" /><ellipse cx="14" cy="-12" rx="6" ry="3.5" transform="rotate(-27 14 -12)" fill="currentColor" /></>
const spear = <><path fill="currentColor" strokeWidth="1.2" d="M32 0Q11-4 1-14l-5 12-28 1v2l28 1 5 12Q11 4 32 0Z" /><path d="M-4 0h29" stroke="#101828" opacity=".8" /></>
const trident = <path d="M0 31v-55m0-7-5 10m5-10 5 10m-5 9c-21 0-21-14-21-20m21 20c21 0 21-14 21-20m-21 0-5 8m5-8 6 7m36-7-6 7m6-7 5 8M-6 18H6m-6 13-4-6m4 6 4-6" />
const thunder = <><path d="M-7 0h14m-13-6L-24-19l4 15-12 4 12 4-4 15L-6 6M6-6l18-13-4 15 12 4-12 4 4 15L6 6" /><circle r="7" /></>
const flame = <path d="M-25 18Q-17 16-17 5T-8-13q-2 15 6 16Q-4-13 9-26 7-12 18-4q14 10 7 22-5 9-22 10-17 0-28-10ZM-8 21q16-3 15-17 13 11 5 19" />
const crescent = <path fill="currentColor" stroke="none" d="M22-21A29 29 0 1 0 24 18 23 23 0 1 1 22-21Z" />
const gada = <><path d="m-24 27 19-21m-22 20 5 4M-5 8q-17-12-1-29 15-14 29-1Q38-7 21 7 9 17-5 8Z" /><path d="M-12-11Q-8-26 15-22 8-13 25 0M-9 4Q2-4 2-19m4 31Q16 4 15-15" /></>
const lotus = <>{Array.from({ length: 8 }, (_, i) => <path key={i} d="M0 0C-12-8-12-18 0-27 12-18 12-8 0 0Z" transform={`rotate(${45 * i})`} />)}<circle r="5" fill="currentColor" /></>

// The Om is drawn as calligraphy, so the decal is also portable to the exported image.
const om = <><path d="M-24-14q15-7 21 0 5 7-7 13 15 0 17 10 1 12-15 16-13 3-20-7m17-18q-6 2-12-1M5 10q11-4 14-13 3-7 9-3 7 7-2 16-8 7-19 1M3-24q9 9 23 1" strokeWidth="4" /><circle cx="15" cy="-27" r="2.5" fill="currentColor" stroke="none" /></>

const emblems = {
  kartikeya: feather, indra: thunder, agni: flame, surya: <RadiantRing spokes={7} radius={27} />,
  shiva: trident, vishnu: <><RadiantRing spokes={16} radius={28} /><circle r="21" strokeWidth="1" /></>, hanuman: gada,
  durga: <path fill="currentColor" stroke="none" d="M-32 1q9 7 13 0l5-10 15-1 7-8 10-3 7 3 2 5 8 4-3 5-11 1-2 10 8 8-2 6h-9l-3-5-5-7-11 2-9-4-5 11h-11l4-5 3-12-4-3q-6-4-11-8Z" />,
  kali: <>{crescent}<path d="M12 11 5 27m-3-4 9 5" /></>, ganesha: lotus,
  varuna: <path d="M-30 12Q-38-4-22-8q13-2 16 12-8 2-12-3 9 8 23 3 8-4 11-16l6 2 8-6 6 8-6 8 2 5-12 4Q4 20-8 19q-14-2-22-7Zm44-12 11 1M5 11l6 11 5-10" />,
  krishna: feather,
} satisfies Record<LiveryId, ReactNode>

export function LiveryEmblem({ id }: { id: LiveryId }) {
  return <g fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">{emblems[id]}</g>
}

function WingTridents({ x, y }: { x: number; y: number }) {
  return <>{[-1, 1].map((direction) => <g key={direction} transform={`translate(${x - 118} ${y + 64 * direction}) rotate(${90 + 29 * direction}) scale(.83)`}>{trident}</g>)}</>
}

export function SignaturePaint({ id, drawing }: { id: LiveryId; drawing: Projection }) {
  const [cx, cy] = drawing.anchors.fuselage
  const [wx, wy] = drawing.anchors.wing

  switch (id) {
    case 'kartikeya': return <><path opacity=".57" d={`M5 ${cy + 56}Q208 ${cy + 38} ${cx + 24} ${cy} 191 ${cy - 48} 14 ${cy - 54}M4 ${cy + 73}Q213 ${cy + 51} ${cx + 77} ${cy} 240 ${cy - 46} 0 ${cy - 68}`} /><g transform={`translate(${cx + 4} ${cy - 1}) scale(1.5)`}>{spear}</g></>
    case 'indra': return <>{[0, 1, 2, 3].map((n) => <path key={n} opacity={.4 + n * .13} fill="currentColor" stroke="none" d={`M${cx + 150 - 65 * n} ${cy - 70}l-43 57 35 3-68 76 36-63-35-1 51-72Z`} />)}</>
    case 'agni': return <>{[0, 1, 2].map((n) => <path key={n} opacity={.38 + n * .19} fill="currentColor" stroke="none" transform={`translate(${34 * n} ${cy - 168})`} d="M19 247Q206 209 164 183T63 118q206 67 192 13-7-26-72-55 145 53 207 60 56 10 118-3-65 40-157 55-44 8-35 33 13 13 71 8-57 22-135 10-50-7-80 16Z" />)}</>
    case 'surya': return <g transform={`translate(${cx - 47} ${cy})`}><circle r="28" fill="currentColor" fillOpacity=".24" /><circle r="15" /><path opacity=".66" fill="currentColor" d="M22-15 172-112 32-6ZM25-23 79-185 14-25ZM4-27-34-185-8-29ZM-16-23-174-123-28-14ZM-27 12-195 95-21 24ZM-7 28-57 180 8 27ZM22 20 130 135 33 9Z" /></g>
    case 'shiva': return <><path opacity=".55" strokeWidth="2.2" d={`M86 ${cy - 24}H${cx - 34}l70-38h170M86 ${cy + 23}H${cx - 34}l70 38h170M${wx - 56} ${wy - 16}l68 32 83 4m-83 11 65 3`} /><g transform={`translate(${cx + 29} ${cy}) scale(.98)`}>{crescent}</g></>
    case 'vishnu': return <><g transform={`translate(${cx - 32} ${cy})`}><RadiantRing spokes={16} radius={57} /><circle r="45" opacity=".68" /></g><path opacity=".55" strokeDasharray="7 4" d={`M4 ${cy - 35}H${cx - 76}m106 0H600M4 ${cy + 35}H${cx - 76}m106 0H600`} /></>
    case 'hanuman': return <><path opacity=".63" fill="currentColor" stroke="none" d={`M17 ${cy - 12} 205 ${cy - 16}l166 10 211-4-29 14-191 10-171-12-178 9Z`} /><g transform={`translate(${cx - 18} ${cy - 1}) scale(.9)`}>{gada}</g></>
    case 'durga': return <><WingTridents x={cx} y={cy} /><path opacity=".59" strokeWidth="2.5" d={`m40 ${cy + 58} 147-40 66 8 90-14 95-33 129-10M44 ${cy - 64}l169 31 56-4 69-22`} /></>
    case 'kali': return <><path opacity=".83" d={drawing.trim} strokeWidth="2.6" /><g opacity=".68">{[0, 1, 2, 3, 4, 5].map((n) => <g key={n} transform={`translate(${145 + n * 49} ${cy + (n % 2 ? 26 : -23)}) rotate(${n % 2 ? 180 : 0}) scale(.44)`}>{flame}</g>)}</g><path opacity=".62" strokeDasharray="2 5" d={drawing.panels} /></>
    case 'ganesha': return <><g opacity=".65" transform={`translate(${cx - 26} ${cy}) scale(2.6)`}>{lotus}</g><g transform={`translate(${cx - 26} ${cy}) scale(1.05)`}>{om}</g><path opacity=".53" d={`M37 ${cy - 21}H${cx - 89}m124 0H598M37 ${cy + 21}H${cx - 89}m124 0H598`} /></>
    case 'varuna': return <>{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((column) => <g key={column} opacity={.24 + column * .06} transform={`translate(${column * 68} ${cy - 166})`}>{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((row) => <path key={row} d={`M${row % 2 ? -34 : 0} ${20 + row * 33}q32-39 67 0-20-15-34 8`} />)}</g>)}</>
    case 'krishna': return <><g opacity=".82" transform={`translate(${wx + 4} ${wy + 9}) rotate(18) scale(1.9)`}>{feather}</g><path strokeWidth="3" d={`M140 ${cy + 8}H${cx + 123}m-17-5v10m-178-10v10m-94-10v10`} /><path strokeWidth="3.8" strokeDasharray="1 13" d={`M${cx - 45} ${cy + 14}h101`} /></>
  }
}
