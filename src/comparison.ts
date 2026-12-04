import { aircraftById } from './data/aircraft'
import type { Aircraft, Figure, Scores, Specs, VariantId } from './data/aircraft'
import { bounds, readStorage } from './model'

export const comparisonLimit = 3
export type Selection = { id: string; variant?: VariantId }
export type ComparedJet = { jet: Aircraft; variant?: VariantId; name: string; short: string; specs: Specs; scores: Scores; color: string }
const colors = ['#55ecff', '#ffbe58', '#db9bff'] as const

export function getComparedJets(selection: readonly Selection[]): ComparedJet[] {
  return selection.flatMap(({ id, variant }, i) => {
    const jet = aircraftById.get(id)
    if (!jet) return []
    const version = jet.variants?.find((item) => item.id === variant)
    return [{ jet, variant, name: version ? `F-35${version.id} Lightning II` : jet.name, short: version ? `F-35${version.id}` : jet.short, specs: version?.specs ?? jet.specs, scores: version?.scores ?? jet.scores, color: colors[i] }]
  })
}

export function bestValues(values: readonly Figure[], lower = false): Set<number> {
  const ranked = values.flatMap((value, index) => {
    if (value === null) return []
    const [min, max] = bounds(value)
    return [{ min, max, index }]
  })
  if (ranked.length < 2) return new Set()
  return new Set(ranked.filter((candidate) => ranked.every((other) => {
    if (candidate.index === other.index) return true
    if (candidate.min === other.min && candidate.max === other.max) return Number.isFinite(candidate.max)
    return lower ? candidate.max < other.min : candidate.min > other.max
  })).map(({ index }) => index))
}

export function loadComparison(): Selection[] {
  const stored = readStorage('comparison')
  if (!Array.isArray(stored)) return []
  const result: Selection[] = []
  for (const entry of stored) {
    const id = typeof entry === 'string' ? entry : entry?.id
    const jet = typeof id === 'string' ? aircraftById.get(id) : undefined
    if (!jet || result.some((item) => item.id === id)) continue
    const variant = jet.variants?.find(({ id }) => id === entry?.variant)?.id ?? jet.variants?.[0].id
    result.push({ id: jet.id, variant })
    if (result.length === comparisonLimit) break
  }
  return result
}
