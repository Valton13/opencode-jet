import { aircraft } from './data/aircraft'
import type { Aircraft, Figure, FigureRange, Generation, Role, Status } from './data/aircraft'
import { nations } from './data/nations'

export const sections = ['fleet', 'nations', 'india', 'compare', 'timeline', 'glossary'] as const
export type SectionId = typeof sections[number]
export const generations = ['all', '5', '4.5'] as const
export const roleOptions: readonly Role[] = ['Air superiority', 'Multirole', 'Strike', 'Carrier', 'Light multirole']
export const statusOptions: readonly Status[] = ['In service', 'Entering service', 'In service (limited)', 'Limited service']
export const sortOptions = { roster: 'Roster order', name: 'Name A–Z', speed: 'Top speed', radius: 'Combat radius', payload: 'Max payload', cost: 'Flyaway cost' } as const
export const origins = [...new Set(aircraft.flatMap((jet) => jet.origin))].sort((a, b) => nations[a][0].localeCompare(nations[b][0]))
export const operatorCodes = [...new Set(aircraft.flatMap((jet) => jet.operators.map(({ nation }) => nation)))].sort((a, b) => nations[a][0].localeCompare(nations[b][0]))

export type Filters = { query: string; generation: 'all' | Generation; country: string; role: string; status: string; sort: keyof typeof sortOptions }
export const defaultFilters: Filters = { query: '', generation: 'all', country: '', role: '', status: '', sort: 'roster' }

export function readStorage(key: string): unknown {
  try { return JSON.parse(localStorage.getItem(`airpower-db:${key}`) ?? 'null') as unknown }
  catch { return null }
}

export function writeStorage(key: string, value: unknown) {
  try { localStorage.setItem(`airpower-db:${key}`, JSON.stringify(value)) }
  catch { /* The app remains usable when storage is disabled. */ }
}

export function loadFilters(): Filters {
  const stored = readStorage('filters')
  if (!stored || typeof stored !== 'object') return defaultFilters
  const f = stored as Partial<Filters>
  return {
    query: typeof f.query === 'string' ? f.query : '',
    generation: f.generation && generations.includes(f.generation) ? f.generation : 'all',
    country: origins.some((code) => code === f.country) ? f.country! : '',
    role: roleOptions.some((role) => role === f.role) ? f.role! : '',
    status: statusOptions.some((status) => status === f.status) ? f.status! : '',
    sort: f.sort && Object.hasOwn(sortOptions, f.sort) ? f.sort : 'roster',
  }
}

const numbers = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })
export const number = (value: number) => numbers.format(value)
export function midpoint(value: Figure) {
  if (typeof value === 'number' || value === null) return value
  return 'kind' in value ? value.value : (value[0] + value[1]) / 2
}

export function bounds(value: Exclude<Figure, null>): FigureRange {
  if (typeof value === 'number') return [value, value]
  if ('kind' in value) return [value.value, value.kind === 'minimum' ? Infinity : value.value]
  return value
}

export function figure(value: Figure, unit = '', showEstimate = true): string {
  if (value === null) return 'Not disclosed'
  const qualified = typeof value === 'object' && 'kind' in value
  const minimum = qualified && value.kind === 'minimum'
  const text = typeof value === 'number' ? number(value) : qualified ? `${minimum ? '≥' : ''}${number(value.value)}` : `${number(value[0])}–${number(value[1])}`
  const withUnit = unit === 'Mach' ? `Mach ${text}` : unit ? `${text} ${unit}` : text
  return typeof value !== 'number' && showEstimate && !minimum ? `${withUnit} est.` : withUnit
}

const simplify = (text: string) => text.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '')
const searchText = new Map(aircraft.map((jet) => [jet.id, simplify([
  jet.name, jet.maker, jet.role, jet.status, jet.specs.radar, ...jet.origin.map((code) => `${code} ${nations[code][0]}`),
  ...jet.operators.map(({ nation }) => nations[nation][0]), jet.origin.includes('US') ? 'USA' : '',
].join(' '))]))

export function filterFleet(filters: Filters): Aircraft[] {
  const terms = filters.query.trim().split(/\s+/).map(simplify).filter(Boolean)
  const result = aircraft.filter((jet) =>
    (filters.generation === 'all' || jet.generation === filters.generation)
    && (!filters.country || jet.origin.some((code) => code === filters.country))
    && (!filters.role || jet.roles.some((role) => role === filters.role))
    && (!filters.status || jet.status === filters.status)
    && terms.every((term) => searchText.get(jet.id)!.includes(term)),
  )
  const sort = filters.sort
  if (sort === 'roster') return result
  if (sort === 'name') return result.sort((a, b) => a.name.localeCompare(b.name))
  return result.sort((a, b) => {
    const first = midpoint(a.specs[sort])
    const second = midpoint(b.specs[sort])
    if (first === null) return second === null ? 0 : 1
    if (second === null) return -1
    return sort === 'cost' ? first - second : second - first
  })
}
