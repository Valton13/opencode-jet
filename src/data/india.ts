export type ConceptId = 'vajra' | 'garuda'
export type ConceptView = 'top' | 'side' | 'quarter'
export const fictionalLabel = 'FICTIONAL DESIGN STUDY — not an announced program'

type Concept = {
  id: ConceptId; name: string; fileName: string; role: string; description: string;
  crew: number; length: number; span: number; engines: { count: number; name: string; thrust: number };
  speed: number; supercruise?: number; radius: number; ceiling: number; radar: string; sensors?: string;
  controls?: string; variant?: string; cost: number;
  carriage: { location: string; description: string }[];
}

export const concepts: Record<ConceptId, Concept> = {
  vajra: {
    id: 'vajra', name: 'Vajra-35', fileName: 'vajra35', role: 'Single-engine multirole stealth',
    description: 'Vajra-35 imagines an Indian take on the compact F-35/J-35 class. Its broad wing roots, single exhaust and clipped wing tips give the illustration a different profile from the larger Garuda. The name Vajra refers to the thunderbolt associated with Indra.',
    crew: 1, length: 15.7, span: 10.8, engines: { count: 1, name: 'Kaveri-DTX', thrust: 180 },
    speed: 1.8, radius: 1250, ceiling: 16500, radar: 'Uttam-X AESA (fictional)', sensors: 'Electro-optical targeting system (EOTS) and infrared search and track (IRST)',
    variant: 'Vajra-N is the imagined carrier-capable variant of this design study.', cost: 110,
    carriage: [{ location: 'Two internal bays', description: 'Four air-to-air missiles, or two air-to-air missiles and two precision-guided munitions.' }],
  },
  garuda: {
    id: 'garuda', name: 'Garuda-22', fileName: 'garuda22', role: 'Twin-engine air-superiority stealth',
    description: 'Garuda-22 imagines an air-superiority fighter in the F-22 class. Its long forebody, angular wings and two widely spaced exhausts give it a broader stance than Vajra-35. It takes its name from Garuda, the divine bird associated with Vishnu.',
    crew: 1, length: 19.2, span: 13.6, engines: { count: 2, name: 'Kaveri-TX', thrust: 150 },
    speed: 2.4, supercruise: 1.7, radius: 1500, ceiling: 19800, radar: 'Uttam-S GaN AESA (fictional)',
    controls: 'Two-dimensional thrust vectoring', cost: 180,
    carriage: [{ location: 'Main internal bays', description: 'Six air-to-air missiles.' }, { location: 'Side bays', description: 'Two additional air-to-air missiles.' }],
  },
}

export const conceptViews: Record<ConceptView, string> = { top: 'Top', side: 'Side', quarter: '3-Quarter' }

type ProgramLink = { aircraftId: 'tejas' } | { source: `https://${string}` }
type Program = { name: string; tag: string; status: 'Entering service' | 'In development'; note: string; link: ProgramLink }

export const indiaPrograms: readonly Program[] = [
  { name: 'HAL Tejas Mk1A', tag: '4.5 GEN · LIGHT MULTIROLE', status: 'Entering service', note: 'An upgrade of the Tejas Mk1 with an AESA radar and updated avionics. First IAF acceptance was still pending in the December 2026 snapshot.', link: { aircraftId: 'tejas' } },
  { name: 'Tejas Mk2', tag: 'LCA AF MK II · MULTIROLE', status: 'In development', note: 'ADA’s larger follow-on to Tejas Mk1, designed for the Indian Air Force and developed with HAL.', link: { source: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2211249&lang=1&reg=3' } },
  { name: 'AMCA', tag: '5TH GEN · STEALTH PROGRAM', status: 'In development', note: 'India’s Advanced Medium Combat Aircraft is a fifth-generation program led by ADA through industry partnerships.', link: { source: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2261387&lang=1&reg=1' } },
  { name: 'TEDBF', tag: 'NAVAL · TWIN-ENGINE', status: 'In development', note: 'The Twin Engine Deck Based Fighter is an ADA design for future Indian Navy carrier operations.', link: { source: 'https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2101182' } },
]
