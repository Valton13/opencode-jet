import type { ReactNode } from 'react'
import type { Generation, Status } from '../data/aircraft'

type IconName = 'search' | 'arrow' | 'diagonal' | 'down' | 'chevron' | 'close' | 'menu' | 'crosshair' | 'sliders' | 'compare' | 'plus' | 'check' | 'layers' | 'plane' | 'globe' | 'info' | 'activity' | 'clock' | 'book'
const icons: Record<IconName, ReactNode> = {
  search: <><circle cx="10.7" cy="10.7" r="5.7" /><path d="m15 15 4.3 4.3" /></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  diagonal: <path d="M6 18 18 6M8 6h10v10" />,
  down: <path d="M12 4v15m-5-5 5 5 5-5" />,
  chevron: <path d="m9 5 7 7-7 7" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  crosshair: <><circle cx="12" cy="12" r="6.5" /><circle cx="12" cy="12" r="1" /><path d="M12 2v5m0 10v5M2 12h5m10 0h5" /></>,
  sliders: <path d="M4 7h16M4 17h16M8 4v6m8 4v6" />,
  compare: <path d="M4 19h16M7 16V9m5 7V5m5 11v-5" />,
  plus: <path d="M5 12h14M12 5v14" />,
  check: <path d="m5 12 4 4L19 6" />,
  layers: <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5" />,
  plane: <path d="M12 3 9 8v3l-6 5v2l6-2v3l-2 2 5-1 5 1-2-2v-3l6 2v-2l-6-5V8Z" />,
  globe: <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8v.2" /></>,
  activity: <path d="M2 12h5l3-7 4 14 3-7h5" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  book: <path d="M12 5v15M3 4h5q4 0 4 3 0-3 4-3h5v14h-5q-4 0-4 2 0-2-4-2H3z" />,
}

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return <svg className={className} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>
}

export function Brand() {
  return <a href="#top" className="brand" aria-label="AIRPOWER DB home">
    <svg viewBox="0 0 36 36" aria-hidden="true" fill="none"><path d="m18 2 14 8v16l-14 8-14-8V10z" stroke="currentColor" strokeOpacity=".58"/><circle cx="18" cy="18" r="8" stroke="currentColor"/><path d="M18 7v6m0 10v6M7 18h6m10 0h6m-11 0 7-7" stroke="currentColor"/><circle cx="18" cy="18" r="2" fill="currentColor"/></svg>
    <span>AIRPOWER<span className="brand-slashes">//</span><span className="brand-db">DB</span></span>
  </a>
}

export function GenBadge({ generation }: { generation: Generation }) {
  return <span className={`gen-badge gen-${generation === '5' ? 'five' : 'four'}`}>{generation === '5' ? '5TH GEN' : '4.5 GEN'}</span>
}

export function StatusChip({ status }: { status: Status }) {
  return <span className={`status-chip ${status === 'In service' ? 'active-service' : 'other-service'}`}><i />{status}</span>
}

export function SectionTitle({ title, index, label, detail, id }: { title: string; index: string; label: string; detail: string; id: string }) {
  return <div className="section-heading">
    <div><p className="eyebrow"><span>{index}</span><i />{label}</p><h2 id={id} tabIndex={-1}>{title}</h2></div>
    <p className="section-subtitle">{detail}</p>
  </div>
}
