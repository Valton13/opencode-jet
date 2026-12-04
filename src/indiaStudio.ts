import { concepts, conceptViews } from './data/india'
import type { ConceptId, ConceptView } from './data/india'
import { liveries, liveryById } from './data/liveries'
import type { LiveryId } from './data/liveries'
import { readStorage } from './model'

export const studioKey = 'india-studio'
export const studioFragment = '#india/hangar'
export const placements = { tail: 'Tail', fuselage: 'Fuselage', wing: 'Wing' } as const
export const backdrops = { apron: 'Night apron', dawn: 'Dawn sky', radar: 'Radar grid' } as const
export type Placement = keyof typeof placements
export type Backdrop = keyof typeof backdrops

export type StudioSettings = {
  jet: ConceptId; livery: LiveryId; view: ConceptView; primary: string | null; accent: string | null;
  intensity: number; scale: number; placement: Placement; markings: boolean; weathering: number;
  afterburner: boolean; backdrop: Backdrop;
}

export const defaults: StudioSettings = {
  jet: 'vajra', livery: 'kartikeya', view: 'top', primary: null, accent: null, intensity: 87, scale: 100,
  placement: 'tail', markings: true, weathering: 24, afterburner: false, backdrop: 'apron',
}

function option<T extends string>(value: unknown, list: readonly T[], fallback: T): T {
  return list.find((item) => item === value) ?? fallback
}

function slider(value: unknown, min: number, max: number, fallback: number) {
  return typeof value === 'number' && Number.isFinite(value) ? Math.round(Math.min(max, Math.max(min, value))) : fallback
}

function color(value: unknown) {
  return typeof value === 'string' && /^#[\da-f]{6}$/i.test(value) ? value : null
}

export function readStudioHash(hash: string): Partial<Pick<StudioSettings, 'jet' | 'livery'>> | null {
  const [path, search] = hash.split('?', 2)
  if (path !== studioFragment) return null
  const params = new URLSearchParams(search)
  const jet = params.get('jet')
  const livery = liveries.find(({ id }) => id === params.get('livery'))
  return { ...(jet === 'vajra' || jet === 'garuda' ? { jet } : {}), ...(livery && { livery: livery.id }) }
}

export function studioHash({ jet, livery }: Pick<StudioSettings, 'jet' | 'livery'>) {
  return `${studioFragment}?${new URLSearchParams({ jet, livery })}`
}

export function loadStudio(hash: string): StudioSettings {
  const raw = readStorage(studioKey)
  const saved = raw && typeof raw === 'object' ? raw as Partial<StudioSettings> : {}
  return {
    jet: option(saved.jet, ['vajra', 'garuda'], defaults.jet),
    livery: option(saved.livery, liveries.map(({ id }) => id), defaults.livery),
    view: option(saved.view, Object.keys(conceptViews) as ConceptView[], defaults.view),
    primary: color(saved.primary), accent: color(saved.accent),
    intensity: slider(saved.intensity, 0, 100, defaults.intensity), scale: slider(saved.scale, 60, 160, defaults.scale),
    placement: option(saved.placement, Object.keys(placements) as Placement[], defaults.placement),
    markings: typeof saved.markings === 'boolean' ? saved.markings : defaults.markings,
    weathering: slider(saved.weathering, 0, 100, defaults.weathering),
    afterburner: typeof saved.afterburner === 'boolean' ? saved.afterburner : defaults.afterburner,
    backdrop: option(saved.backdrop, Object.keys(backdrops) as Backdrop[], defaults.backdrop),
    ...readStudioHash(hash),
  }
}

export function studioColors(settings: StudioSettings) {
  const [primary, secondary, highlight] = liveryById.get(settings.livery)!.palette
  return {
    primary: settings.primary ?? primary,
    secondary,
    accent: settings.accent ?? highlight ?? secondary,
  }
}

function pick<T>(items: readonly T[]) {
  return items[Math.floor(Math.random() * items.length)]
}

export function randomStudio(current: StudioSettings): StudioSettings {
  return {
    ...current,
    jet: pick(Object.keys(concepts) as ConceptId[]),
    livery: pick(liveries.filter(({ id }) => id !== current.livery)).id,
    view: pick(Object.keys(conceptViews) as ConceptView[]),
    backdrop: pick(Object.keys(backdrops) as Backdrop[]),
    placement: pick(Object.keys(placements) as Placement[]),
    intensity: 65 + Math.floor(Math.random() * 36),
    scale: 90 + Math.floor(Math.random() * 31),
    weathering: Math.floor(Math.random() * 51),
    primary: null, accent: null,
  }
}

export const artboard = { width: 960, height: 560 } as const

export async function exportStudioPng(svg: SVGSVGElement, fileName: string) {
  const snapshot = svg.cloneNode(true) as SVGSVGElement
  snapshot.setAttribute('width', String(artboard.width * 2))
  snapshot.setAttribute('height', String(artboard.height * 2))
  const source = new XMLSerializer().serializeToString(snapshot)
  const svgUrl = URL.createObjectURL(new Blob([source], { type: 'image/svg+xml;charset=utf-8' }))
  try {
    const image = new Image()
    image.src = svgUrl
    await image.decode()
    const canvas = document.createElement('canvas')
    canvas.width = artboard.width * 2
    canvas.height = artboard.height * 2
    const context = canvas.getContext('2d')
    if (!context) throw new Error('PNG canvas is unavailable')
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
    const png = await new Promise<Blob>((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('Could not encode PNG')), 'image/png'))
    const pngUrl = URL.createObjectURL(png)
    const link = document.createElement('a')
    link.href = pngUrl
    link.download = `${fileName}.png`
    document.body.append(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(pngUrl), 1000)
  } finally {
    URL.revokeObjectURL(svgUrl)
  }
}
