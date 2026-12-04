import { useId } from 'react'
import type { RefObject } from 'react'
import { conceptDrawings } from '../art/indiaAirframes'
import type { Projection } from '../art/indiaAirframes'
import { LiveryEmblem, SignaturePaint } from '../art/LiveryMotif'
import { concepts, conceptViews, fictionalLabel } from '../data/india'
import { liveryById } from '../data/liveries'
import { artboard, backdrops, studioColors } from '../indiaStudio'
import type { StudioSettings } from '../indiaStudio'

const rayEnds = [-680, -370, -175, 8, 166, 335, 480, 625, 794, 952, 1135, 1330, 1640]
const scratches = Array.from({ length: 47 }, (_, n) => {
  const x = 82 + (n * 101) % 487
  const y = 51 + (n * 71) % 235
  return `M${x} ${y}l${2 + n % 7} ${n % 2 ? 1 : -1}`
}).join(' ')

function Backdrop({ id, settings }: { id: string; settings: StudioSettings }) {
  const { primary, accent } = studioColors(settings)
  const dawn = settings.backdrop === 'dawn'
  const radar = settings.backdrop === 'radar'
  const line = dawn ? '#e49064' : radar ? '#64d8dc' : '#658395'
  return <>
    <defs>
      <linearGradient id={`${id}-sky`} x2="0" y2="1"><stop stopColor={dawn ? '#2f1731' : '#080e1b'} /><stop offset=".59" stopColor={dawn ? '#693b38' : '#111f30'} /><stop offset="1" stopColor="#070b12" /></linearGradient>
      <radialGradient id={`${id}-ambient`} cx=".57" cy=".47" r=".56"><stop stopColor={primary} stopOpacity=".57"/><stop offset=".58" stopColor={accent} stopOpacity=".1"/><stop offset="1" stopColor={primary} stopOpacity="0"/></radialGradient>
      <linearGradient id={`${id}-ground`} x2="0" y2="1"><stop stopColor={dawn ? '#36272e' : '#102132'}/><stop offset="1" stopColor="#060b12"/></linearGradient>
      <pattern id={`${id}-grid`} width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke={line} strokeOpacity=".24" /></pattern>
      <pattern id={`${id}-scanlines`} width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 3h4" stroke="#001018" strokeOpacity=".19" /></pattern>
    </defs>
    <rect width="960" height="560" fill={`url(#${id}-sky)`} />
    {radar ? <>
      <rect x="18" y="18" width="924" height="524" fill={`url(#${id}-grid)`} />
      <g transform="translate(480 274)" stroke={line} fill="none" opacity=".47">
        {[87, 144, 206, 244].map((radius) => <circle key={radius} r={radius} strokeDasharray={radius === 244 ? '1 6' : undefined} />)}
        <path d="M-368 0H368M0-242v484m-169-171 338 342m0-342-338 342" strokeDasharray="4 6" />
        <path d="M-237 0a237 237 0 0 1 80-178m394 178a237 237 0 0 1-74 172" strokeWidth="2" />
      </g>
    </> : <>
      {dawn ? <g><circle cx="728" cy="264" r="102" fill="#ffad6f" opacity=".12" /><circle cx="728" cy="264" r="63" fill="#ffba80" opacity=".29" /><path d="M0 345l98-30 63 19 108-31 135 37 100-30 112 23 64-18 98 14 91-30 91 30v55H0Z" fill="#281f2a" /><path d="M0 355q118-17 220-12l120 7 113-13 180 11 119-12 208 6v23H0Z" fill="#161824" /></g> : <g fill="#0a1320" stroke="#263645" strokeWidth="1"><path d="M0 321h82l39-42 98-16 88 43v45H0zM681 332v-27l76-46 112 15 38 42h53v37H681z" /><path d="M122 309h141v30H122zm608 0h140v30H730z"/><path d="M156 314v22m35-22v22m35-22v22m539-22v22m35-22v22m35-22v22"/><path d="M14 302v37m45-22v22m844-38v37m40-45v45" /><path d="M8 303h12m877-1h12m28-10h12" stroke="#eab879" opacity=".56" /></g>}
      <path d="M0 351h960v209H0z" fill={`url(#${id}-ground)`} />
      <path d="M0 351h960" stroke={line} opacity=".48" />
      <g fill="none" stroke={line} opacity=".24">
        {rayEnds.map((x) => <path key={x} d={`M480 351 ${x} 560`} />)}
        <path d="M0 363h960M0 380h960M0 406h960M0 448h960M0 501h960" />
      </g>
      <path d="M411 510l35-72m68 0 35 72M371 490h36m146 0h36" stroke={line} opacity=".64" strokeDasharray="13 9" />
    </>}
    <rect width="960" height="560" fill={`url(#${id}-ambient)`} />
    <rect width="960" height="560" fill={`url(#${id}-scanlines)`} />
    <path d="M42 122V43h77m722 0h77v79m0 316v79h-77m-722 0H42v-79" fill="none" stroke={line} strokeOpacity=".68" />
    <path d="M24 280h21m-11-11v22m881-11h21m-10-11v22M480 42v21m-10-10h21m-11 444v21m-10-10h21" fill="none" stroke={line} opacity=".62" />
  </>
}

function Coat({ settings, drawing, id }: { settings: StudioSettings; drawing: Projection; id: string }) {
  const { primary, secondary, accent } = studioColors(settings)
  const flameGradient = settings.livery === 'agni'
  const [ex, ey] = drawing.anchors[settings.placement]
  return <>
    <defs>
      <linearGradient id={`${id}-paint`} gradientUnits="userSpaceOnUse" x1="564" y1="102" x2="65" y2="230">
        <stop stopColor={primary} /><stop offset={flameGradient ? '.45' : '.51'} stopColor={flameGradient ? secondary : primary} /><stop offset="1" stopColor={flameGradient ? '#1a1a1a' : secondary} />
      </linearGradient>
      <linearGradient id={`${id}-metal`} x2=".87" y2="1"><stop stopColor="#f1fcff" stopOpacity=".47"/><stop offset=".38" stopColor="#edfbff" stopOpacity=".03"/><stop offset="1" stopColor="#020713" stopOpacity=".57"/></linearGradient>
      <linearGradient id={`${id}-canopy`} x2=".9" y2="1"><stop stopColor="#a8c9c4"/><stop offset=".23" stopColor="#365767"/><stop offset=".57" stopColor="#102032"/><stop offset="1" stopColor="#050b18"/></linearGradient>
      <clipPath id={`${id}-hull`}><path d={drawing.shape}/></clipPath>
      {settings.weathering > 0 && <filter id={`${id}-wear`} x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".44 .79" numOctaves="3" seed="18"/><feColorMatrix type="matrix" values="0 0 0 0 .9  0 0 0 0 .85  0 0 0 0 .75  2.8 0 0 0 -1.19"/></filter>}
    </defs>
    <path d={drawing.shape} fill={`url(#${id}-paint)`}/>
    <path d={drawing.shape} fill={`url(#${id}-metal)`}/>
    <path d={drawing.shadow} fill="#0b1426" opacity=".34" />
    <g clipPath={`url(#${id}-hull)`}>
      <path d={drawing.trim} fill={accent} fillOpacity=".67" stroke="#eaf7ff" strokeOpacity=".18" strokeWidth=".65" />
      <g data-decal="true" color={accent} stroke={accent} fill="none" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" opacity={settings.intensity / 100}>
        <SignaturePaint id={settings.livery} drawing={drawing} />
        <g data-emblem="true" transform={`translate(${ex} ${ey}) scale(${settings.scale / 100})`}><circle r="33" fill="#071320" fillOpacity=".5" strokeOpacity=".64" strokeDasharray="2 4" strokeWidth="1" /><LiveryEmblem id={settings.livery} /></g>
      </g>
      <path d={drawing.panels} fill="none" stroke="#071525" strokeOpacity=".75" strokeWidth="1.8" strokeLinejoin="round" />
      <path d={drawing.panels} fill="none" stroke="#dfeced" strokeOpacity=".32" strokeWidth=".65" transform="translate(.6 -.7)" />
      <path d={drawing.canopy} fill={`url(#${id}-canopy)`} stroke="#d0ebe8" strokeOpacity=".83" strokeWidth="1.25" />
      {settings.markings && <g data-markings="true">
        {drawing.roundels.map(([x, y]) => <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}><circle r="10" fill="#ff9933" stroke="#151827" strokeWidth="1.5" /><circle r="6.7" fill="#fff4e4" /><circle r="3.6" fill="#138808" /></g>)}
        <g transform={`translate(${drawing.flash.join(' ')})`}><path d="m-9-6 18-1 2 11-18 1Z" fill="#fff7ed" stroke="#171a25" strokeWidth=".85"/><path d="m-9-6 6-.35 2 11-6 .35Z" fill="#ff9933"/><path d="m3-6.7 6-.3 2 11-6 .3Z" fill="#138808"/></g>
        <text x={drawing.serial[0]} y={drawing.serial[1]} fill="#f8f4e9" stroke="#151b29" strokeWidth="2.4" paintOrder="stroke" fontSize="11" fontWeight="700" fontFamily="monospace" letterSpacing="1">IAF-X01</text>
      </g>}
      {settings.weathering > 0 && <g data-weathering="true" opacity={settings.weathering / 100}><path d={scratches} fill="none" stroke="#f5e8cf" strokeWidth=".9" opacity=".72" /><rect x="34" y="36" width="575" height="268" fill="#fff" opacity=".46" filter={`url(#${id}-wear)`} /></g>}
    </g>
    <path data-jet-outline="true" d={drawing.shape} fill="none" stroke="#c8e4e5" strokeOpacity=".84" strokeWidth="1.35" strokeLinejoin="round" />
  </>
}

function Afterburner({ id, drawing }: { id: string; drawing: Projection }) {
  return <>
    <defs>
      <linearGradient id={`${id}-afterburner`} x1="1" y1=".5" x2="0" y2=".5"><stop stopColor="#fff5cf"/><stop offset=".18" stopColor="#ffca76"/><stop offset=".53" stopColor="#ff664d" stopOpacity=".78"/><stop offset="1" stopColor="#ff305e" stopOpacity="0"/></linearGradient>
      <filter id={`${id}-heat`} x="-40%" y="-90%" width="180%" height="280%"><feGaussianBlur stdDeviation="6" /></filter>
    </defs>
    {drawing.exhaust.map(([x, y, angle]) => <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${angle})`}>
      <g data-exhaust-plume="true" opacity=".9"><path d="M6-13Q-39-15-102 0-51 15 6 13Z" fill="#ff6546" opacity=".6" filter={`url(#${id}-heat)`} /><path d="M6-9Q-40-12-102 0-54 11 6 9Z" fill={`url(#${id}-afterburner)`}/><path d="M6-4Q-17-8-46 0-18 7 6 4Z" fill="#fff3da" opacity=".84"/><path d="m-12-4-7 4 7 4m-16-6-5 2 5 2" fill="none" stroke="#ffe8be" strokeOpacity=".77"/></g>
    </g>)}
  </>
}

function StageReadout({ settings }: { settings: StudioSettings }) {
  const jet = concepts[settings.jet]
  const livery = liveryById.get(settings.livery)!
  return <g fontFamily="monospace">
    <rect x="62" y="62" width="233" height="49" rx="5" fill="#0b131e" fillOpacity=".88" stroke="#8591a1" strokeOpacity=".52" />
    <path d="M76 76h8v8h-8z" fill="#ffb46d" />
    <text x="95" y="86" fill="#ffce9b" fontSize="13" fontWeight="700" letterSpacing="2.1">HANGAR // INDIA</text>
    <text x="76" y="101" fill="#bcc8da" fontSize="10.5" letterSpacing="1.3">{backdrops[settings.backdrop].toUpperCase()} / {conceptViews[settings.view].toUpperCase()} VIEW</text>
    <path d="M740 87h151m-151 9h151" stroke="#8591a1" strokeOpacity=".37" strokeDasharray="4 3" />
    <text x="891" y="79" fill="#e0e8f7" fontSize="13" letterSpacing="1.4" textAnchor="end">{`HAL / ${jet.name.toUpperCase()}`}</text>
    <text x="62" y="472" fill="#f2f4fa" fontSize="22" fontWeight="700" letterSpacing=".6">{livery.deity.toUpperCase()}</text>
    <text x="63" y="493" fill="#c5ccd8" fontSize="12" letterSpacing="1.1">{livery.domain.toUpperCase()}</text>
    <rect x="530" y="463" width="370" height="35" rx="4" fill="#111620" stroke="#f1b873" strokeOpacity=".8" />
    <text x="715" y="485" textAnchor="middle" fill="#ffdaab" fontSize="11.5" fontWeight="700" letterSpacing=".48">{fictionalLabel}</text>
  </g>
}

export function JetSVG({ settings, previousPaint, repaintKey, svgRef, study = false }: {
  settings: StudioSettings; previousPaint?: StudioSettings; repaintKey?: number; svgRef?: RefObject<SVGSVGElement | null>; study?: boolean;
}) {
  const id = useId()
  const drawing = conceptDrawings[settings.jet][settings.view]
  const name = concepts[settings.jet].name
  const viewBox = study ? '28 27 597 286' : `0 0 ${artboard.width} ${artboard.height}`
  const paintId = `${id}-paint-wipe`

  return <svg ref={svgRef} xmlns="http://www.w3.org/2000/svg" className={study ? 'concept-svg' : 'studio-svg'} viewBox={viewBox} role="img" aria-labelledby={`${id}-name`}>
    <title id={`${id}-name`}>{name} · {conceptViews[settings.view]} view{!study && ` · ${liveryById.get(settings.livery)!.deity} livery`} · fictional design study</title>
    {!study && <Backdrop id={id} settings={settings} />}
    <g transform={study ? undefined : 'translate(149 106)'}>
      {settings.afterburner && <Afterburner id={id} drawing={drawing} />}
      {previousPaint && <><defs><clipPath id={paintId}><rect key={repaintKey} data-repaint="true" x="0" y="15" width="0" height="330" /></clipPath></defs><Coat id={`${id}-previous`} drawing={drawing} settings={previousPaint} /></>}
      <g clipPath={previousPaint ? `url(#${paintId})` : undefined}><Coat id={`${id}-current`} drawing={drawing} settings={settings} /></g>
    </g>
    {!study && <StageReadout settings={settings} />}
  </svg>
}
