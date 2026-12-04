import type { Figure, Specs } from './data/aircraft'
import { figure } from './model'

type Row = { label: string; text: (specs: Specs) => string; numeric?: (specs: Specs) => Figure; lower?: boolean }
const metric = (label: string, key: 'crew' | 'length' | 'span' | 'height' | 'empty' | 'mtow' | 'speed' | 'radius' | 'ferry' | 'ceiling' | 'g' | 'payload' | 'hardpoints' | 'cost', unit = '', direction?: 'higher' | 'lower', estimate = true): Row => ({
  label, text: (specs) => figure(specs[key], unit, estimate),
  ...(direction && { numeric: (specs: Specs) => specs[key], lower: direction === 'lower' }),
})

export const speed = metric('Top speed', 'speed', 'Mach', 'higher')
export const radius = metric('Combat radius', 'radius', 'km', 'higher')
export const payload = metric('Max payload', 'payload', 'kg', 'higher')
export const cost = metric('Flyaway cost', 'cost', 'USD M', 'lower')
export const radar: Row = { label: 'Radar', text: (s) => s.radar }
export const bays: Row = { label: 'Internal weapons bays', text: (s) => s.bays ? 'Yes' : 'No' }

export const overviewSpecs = [speed, radius, radar, payload]
export const flightSpecs: Row[] = [
  speed, radius, metric('Ferry range', 'ferry', 'km', 'higher'), metric('Service ceiling', 'ceiling', 'm', 'higher'), metric('Positive g-limit', 'g', 'g', 'higher'),
  { label: 'Propulsion', text: (s) => `${s.engine.count} × ${s.engine.model}` },
  { label: 'Thrust per engine', text: (s) => figure(s.engine.thrust, 'kN') },
]
export const airframeSpecs: Row[] = [
  metric('Crew', 'crew', '', undefined, false), metric('Length', 'length', 'm'), metric('Wingspan', 'span', 'm'), metric('Height', 'height', 'm'),
  metric('Empty weight', 'empty', 'kg'), metric('Max takeoff weight', 'mtow', 'kg'), cost,
]
export const sensorSpecs: Row[] = [radar, { label: 'Infrared and electro-optical', text: (s) => s.irst }, { label: 'Electronic warfare', text: (s) => s.ew }, { label: 'RCS class', text: (s) => s.rcs }]
export const armamentSpecs: Row[] = [bays, { label: 'Gun', text: (s) => s.gun }, metric('Hardpoints / stations', 'hardpoints', '', undefined, false), payload]
