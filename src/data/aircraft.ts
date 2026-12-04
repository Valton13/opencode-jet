export type Generation = '5' | '4.5'
export type NationCode = 'US' | 'CN' | 'RU' | 'FR' | 'GB' | 'DE' | 'IT' | 'ES' | 'SE' | 'KR' | 'IN' | 'AU' | 'JP' | 'IL' | 'NL' | 'NO' | 'DK' | 'BE' | 'PL' | 'FI' | 'BH' | 'SK' | 'BG' | 'TW' | 'GR' | 'BR' | 'PK' | 'DZ' | 'TR' | 'ID'
export type Status = 'In service' | 'Entering service' | 'In service (limited)' | 'Limited service'
export type Role = 'Air superiority' | 'Multirole' | 'Strike' | 'Carrier' | 'Light multirole'
export type FigureRange = readonly [low: number, high: number]
export type QualifiedFigure = { value: number; kind: 'estimate' | 'minimum' }
export type Figure = number | FigureRange | QualifiedFigure | null
export type VariantId = 'A' | 'B' | 'C'
export const axes = ['Speed', 'Range', 'Stealth', 'Payload', 'Sensors', 'Agility'] as const
export type Scores = readonly [speed: number, range: number, stealth: number, payload: number, sensors: number, agility: number]
type Engine = { model: string; count: number; thrust: Figure }
export type Operator = { nation: NationCode; note: string }
type Source = readonly [title: string, url: `https://${string}`]

export type Specs = {
  crew: Figure; length: Figure; span: Figure; height: Figure; empty: Figure; mtow: Figure;
  engine: Engine; speed: Figure; radius: Figure; ferry: Figure; ceiling: Figure; g: Figure;
  radar: string; radarShort?: string; irst: string; ew: string; rcs: string; bays: boolean;
  gun: string; hardpoints: Figure; payload: Figure; weapons: readonly string[]; cost: Figure;
}

export type Variant = {
  id: VariantId; label: string; year: number; specs: Specs; scores: Scores; operators: readonly Operator[];
}

export type Aircraft = {
  id: string; name: string; short: string; maker: string; origin: readonly NationCode[];
  generation: Generation; generationNote?: string; role: string; roles: readonly Role[];
  year: number; milestone?: string; yearEstimated?: boolean; status: Status; statusNote?: string; specs: Specs;
  built: Figure; builtNote: string; operators: readonly Operator[]; description: string;
  doctrine: string; scores: Scores; sources: readonly Source[]; variants?: readonly Variant[];
}

const operator = (nation: NationCode, note: string): Operator => ({ nation, note })
const estimate = (value: number): QualifiedFigure => ({ value, kind: 'estimate' })
const minimum = (value: number): QualifiedFigure => ({ value, kind: 'minimum' })

const f35A: Specs = {
  crew: 1, length: 15.7, span: 10.7, height: 4.38, empty: 13_290, mtow: 31_751,
  engine: { model: 'Pratt & Whitney F135-PW-100', count: 1, thrust: 191 },
  speed: 1.6, radius: minimum(1_093), ferry: null, ceiling: minimum(15_240), g: 9,
  radar: 'AN/APG-81 AESA', radarShort: 'AN/APG-81',
  irst: 'AN/AAQ-37 Distributed Aperture System and AN/AAQ-40 electro-optical targeting system.',
  ew: 'AN/ASQ-239 Barracuda integrated electronic warfare suite.', rcs: 'Very low observable; exact value undisclosed.', bays: true,
  gun: 'Internal 25 mm GAU-22/A', hardpoints: 10, payload: 8_160,
  weapons: ['AIM-120 AMRAAM', 'AIM-9X Sidewinder', 'GBU-31 JDAM', 'GBU-53/B StormBreaker'], cost: 82.5,
}
const f35Variants: readonly Variant[] = [
  { id: 'A', label: 'CTOL · conventional runway', year: 2006, specs: f35A, scores: [6, 7.5, 9.5, 7.5, 9.5, 7.5], operators: [
    operator('US', 'U.S. Air Force'), operator('AU', 'Royal Australian Air Force'), operator('BE', 'Belgian Air Component'),
    operator('DK', 'Royal Danish Air Force'), operator('FI', 'Finnish Air Force; first aircraft arrived in Finland in 2026'), operator('DE', 'German Air Force; initial delivery for U.S.-based training in 2026'),
    operator('IL', 'Israeli Air Force; the F-35I Adir is an A-derived national variant'), operator('IT', 'Italian Air Force'),
    operator('JP', 'Japan Air Self-Defense Force'), operator('NL', 'Royal Netherlands Air Force'), operator('NO', 'Royal Norwegian Air Force'),
    operator('PL', 'Polish Air Force; first aircraft arrived in Poland in 2026'), operator('KR', 'Republic of Korea Air Force'),
  ] },
  { id: 'B', label: 'STOVL · short takeoff / vertical landing', year: 2008, specs: {
    ...f35A, length: 15.6, height: 4.36, empty: 14_651, mtow: 27_216, engine: { model: 'F135-PW-600 with Rolls-Royce LiftSystem', count: 1, thrust: 191 },
    radius: minimum(833), g: 7, gun: 'Optional external 25 mm GAU-22/A pod', payload: 6_800,
    weapons: ['AIM-120 AMRAAM', 'AIM-9X Sidewinder', 'GBU-32 JDAM', 'GBU-12 Paveway II'], cost: 109,
  }, scores: [6, 5.5, 9.5, 6.5, 9.5, 6.5], operators: [operator('US', 'U.S. Marine Corps'), operator('GB', 'Royal Air Force and Royal Navy joint Lightning Force'), operator('IT', 'Italian Navy and Italian Air Force'), operator('JP', 'Japan Air Self-Defense Force; initial deliveries began in 2025')] },
  { id: 'C', label: 'CV · catapult carrier', year: 2010, specs: {
    ...f35A, span: 13.1, height: 4.48, empty: 15_686, engine: { model: 'Pratt & Whitney F135-PW-400', count: 1, thrust: 191 },
    radius: minimum(1_100), g: 7.5, gun: 'Optional external 25 mm GAU-22/A pod', cost: 102.1,
  }, scores: [6, 8.5, 9.5, 7.5, 9.5, 7], operators: [operator('US', 'U.S. Navy and U.S. Marine Corps')] },
]

export const aircraft: readonly Aircraft[] = [
  {
    id: 'f-22', name: 'F-22A Raptor', short: 'F-22A', maker: 'Lockheed Martin', origin: ['US'], generation: '5',
    role: 'Air superiority', roles: ['Air superiority'], year: 1997, status: 'In service',
    specs: {
      crew: 1, length: 18.9, span: 13.56, height: 5.08, empty: 19_700, mtow: 38_000,
      engine: { model: 'Pratt & Whitney F119-PW-100', count: 2, thrust: 156 }, speed: [2, 2.25], radius: [740, 850], ferry: minimum(2_960), ceiling: 19_812, g: 9,
      radar: 'AN/APG-77 AESA', radarShort: 'AN/APG-77', irst: 'No dedicated IRST on the original production baseline.',
      ew: 'AN/ALR-94 passive warning and electronic support suite.', rcs: 'Very low observable; exact value undisclosed.', bays: true,
      gun: '20 mm M61A2 Vulcan', hardpoints: 4, payload: null, weapons: ['AIM-120 AMRAAM', 'AIM-9 Sidewinder', 'GBU-32 JDAM', 'GBU-39 Small Diameter Bomb'], cost: 143,
    }, built: 195, builtNote: '187 production aircraft plus eight test airframes.', operators: [operator('US', 'U.S. Air Force; sole operator')],
    description: 'The Raptor grew out of the U.S. Air Force’s Advanced Tactical Fighter competition, which selected the YF-22 over the YF-23. The production F-22A first flew in 1997 with a redesigned airframe, and the type reached initial operational capability in 2005. Its sharply swept diamond wings, canted tails and rectangular exhausts distinguish it from later stealth fighters. The airframe combines low-observable shaping with sustained supersonic flight without afterburner and two-dimensional thrust vectoring. Congress barred export, so the Raptor has never left the U.S. Air Force inventory. Production ended in 2012; modernization has continued since the final delivery.',
    doctrine: 'A dedicated air-superiority aircraft built around low observability, speed and altitude.', scores: [9.5, 6, 10, 6, 9, 9.5],
    sources: [['U.S. Air Force fact sheet', 'https://www.af.mil/About-Us/Fact-Sheets/Display/Article/104506/f-22-raptor/'], ['Lockheed Martin program profile', 'https://www.lockheedmartin.com/en-us/products/f-22.html']],
  },
  {
    id: 'f-35', name: 'F-35A/B/C Lightning II', short: 'F-35', maker: 'Lockheed Martin', origin: ['US'], generation: '5',
    role: 'Multirole · CTOL / STOVL / carrier', roles: ['Multirole', 'Strike', 'Carrier'], year: 2006, milestone: 'F-35A first flight; B and C followed in 2008 and 2010.', status: 'In service',
    specs: f35A, variants: f35Variants, built: 1_420, builtNote: 'Over 1,420 family deliveries in the manufacturer’s late-2026 snapshot; not a production total for one variant.',
    operators: f35Variants.flatMap(({ operators }) => operators).filter((item, index, list) => list.findIndex(({ nation }) => nation === item.nation) === index),
    description: 'The Joint Strike Fighter program created three related aircraft around a common engine family, avionics architecture and low-observable design. The F-35A operates from conventional runways, the F-35B adds a lift fan and swiveling exhaust for short takeoff and vertical landing, and the F-35C uses a larger, folding wing and stronger landing gear for catapult carriers. An emphasis on sensor fusion gives the pilot a combined picture rather than separate raw displays. International participation made the Lightning II a widely adopted stealth fighter. Block upgrades and radar changes mean a fleet’s configuration depends on its production lot and retrofit history.',
    doctrine: 'A common sensor-fusion platform adapted to conventional, expeditionary and carrier aviation.', scores: f35Variants[0].scores,
    sources: [['F-35 program: variant figures and mission profiles', 'https://www.f35.com/content/dam/lockheed-martin/aero/f35/documents/F-35%20Fast%20Facts%20-%20March%202021.pdf'], ['Lockheed Martin: Lots 15–17 flyaway costs', 'https://www.lockheedmartin.com/f35/about/economic-impact.html'], ['F-35 program: delivery snapshots', 'https://www.f35.com/f35/about/fast-facts.html'], ['NATO: first German aircraft', 'https://ac.nato.int/archive/2026/germany-receives-first-f35-fighter-jet-.aspx'], ['Congressional Research Service', 'https://www.congress.gov/crs-product/RL30563']],
  },
  {
    id: 'j-20', name: 'J-20 Mighty Dragon', short: 'J-20', maker: 'Chengdu', origin: ['CN'], generation: '5',
    role: 'Air superiority / strike', roles: ['Air superiority', 'Strike'], year: 2011, status: 'In service',
    specs: {
      crew: 1, length: [20.3, 21.2], span: [12.9, 13.5], height: [4.4, 4.7], empty: [17_000, 19_400], mtow: [34_000, 37_000],
      engine: { model: 'WS-10C (representative production batch)', count: 2, thrust: [132, 145] }, speed: [1.8, 2], radius: [1_100, 1_500], ferry: null, ceiling: [18_000, 20_000], g: null,
      radar: 'AESA; official model designation undisclosed', radarShort: 'AESA · model n/d', irst: 'Chin-mounted electro-optical window and distributed apertures visible on production aircraft.',
      ew: 'Integrated suite reported; designations and performance are not disclosed.', rcs: 'Low-observable design; exact performance unverified.', bays: true,
      gun: 'No internal gun publicly identified', hardpoints: null, payload: null, weapons: ['PL-15', 'PL-10', 'PL-16 (reported)'], cost: null,
    }, built: [200, 300], builtNote: 'Open-source production estimates from the mid-2020s; no official cumulative total.', operators: [operator('CN', 'People’s Liberation Army Air Force')],
    description: 'Chengdu’s J-20 made its first flight in January 2011 and became the first Chinese stealth fighter to enter service. Its long fuselage, forward canards, clipped delta wings and widely spaced twin engines make it recognizable even in silhouette. The aircraft has a central internal bay and smaller side bays. Early examples used Russian-derived engines, later production aircraft moved to Chinese powerplants, and newer examples have been associated with the WS-15 program. Most performance figures remain outside public manufacturer documentation. The original single-seat aircraft is represented here; the separately unveiled two-seat J-20S is a development of the family.',
    doctrine: 'A long-reach air-superiority platform with internal carriage and a large airframe.', scores: [8, 9, 8.5, 6.5, 8.5, 8],
    sources: [['CSIS ChinaPower: J-20 program', 'https://chinapower.csis.org/china-chengdu-j-20/'], ['Mitchell Institute aircraft data', 'https://www.mitchellaerospacepower.org/weapons/j-20/'], ['Public program and specification summary', 'https://en.wikipedia.org/wiki/Chengdu_J-20']],
  },
  {
    id: 'j-35', name: 'J-35', short: 'J-35', maker: 'Shenyang', origin: ['CN'], generation: '5',
    role: 'Carrier multirole', roles: ['Multirole', 'Carrier'], year: 2021, yearEstimated: true, milestone: 'Estimated naval-prototype flight; the earlier FC-31 and land-based J-35A are distinct configurations.', status: 'Entering service',
    specs: {
      crew: 1, length: estimate(17.3), span: estimate(11.5), height: estimate(4.8), empty: [12_000, 14_000], mtow: [28_000, 30_000],
      engine: { model: 'WS-21 reported; naval production fit unconfirmed', count: 2, thrust: null }, speed: estimate(1.8), radius: [1_000, 1_250], ferry: null, ceiling: estimate(16_000), g: null,
      radar: 'AESA reported; naval model undisclosed', radarShort: 'AESA · model n/d', irst: 'Chin-mounted electro-optical housing visible on public imagery.',
      ew: 'Naval production suite not publicly characterized.', rcs: 'Low-observable design; exact performance unverified.', bays: true,
      gun: 'No internal gun publicly identified', hardpoints: null, payload: estimate(8_000), weapons: ['PL-15 (reported)', 'PL-10 (reported)', 'PL-16 (reported association)'], cost: null,
    }, built: null, builtNote: 'No verified naval-variant production total.', operators: [operator('CN', 'People’s Liberation Army Navy; public carrier workup aboard Fujian')],
    description: 'The carrier-oriented J-35 traces its ancestry to Shenyang’s privately initiated FC-31 demonstrators, but the naval aircraft is a distinct design with substantial changes. Public imagery shows a twin-engine, low-observable layout with a strengthened nose undercarriage, folding outer wings and features suited to carrier recovery. Chinese officials publicized electromagnetic catapult launches and arrested landings aboard Fujian in September 2025, confirming the design’s carrier role. The land-based J-35A was presented separately and should not be used as the source for naval specifications. Detailed performance, radar and fleet totals for the carrier version remain largely unverified in public reporting.',
    doctrine: 'A low-observable multirole design for China’s catapult-carrier air wing.', scores: [7, 6.5, 8.5, 6, 7.5, 7],
    sources: [['Xinhua: confirmed Fujian carrier trials', 'https://english.news.cn/20250922/8362573694ed4630b54f1a0d04b10843/c.html'], ['Mitchell Institute aircraft data', 'https://www.mitchellaerospacepower.org/weapons/j-35/'], ['AeroCorner public estimates', 'https://aerocorner.com/aircraft/shenyang-j-35'], ['Public variant and development summary', 'https://en.wikipedia.org/wiki/Shenyang_J-35']],
  },
  {
    id: 'su-57', name: 'Su-57 Felon', short: 'Su-57', maker: 'Sukhoi', origin: ['RU'], generation: '5',
    role: 'Multirole', roles: ['Multirole', 'Air superiority', 'Strike'], year: 2010, status: 'In service (limited)',
    specs: {
      crew: 1, length: 20.1, span: 14.1, height: 4.6, empty: 18_500, mtow: [34_000, 35_000],
      engine: { model: 'Saturn AL-41F1 (initial production)', count: 2, thrust: 147 }, speed: 2, radius: [1_200, 1_500], ferry: 4_500, ceiling: 20_000, g: 9,
      radar: 'N036 Byelka AESA suite', radarShort: 'N036 Byelka', irst: '101KS-V infrared search and track within the 101KS electro-optical suite.',
      ew: 'L402 Himalayas electronic warfare system.', rcs: 'Low-observable shaping; exact performance unverified.', bays: true,
      gun: '30 mm 9A1-4071K', hardpoints: 6, payload: [7_500, 10_000], weapons: ['R-77M (reported)', 'R-74M2 (reported)', 'Kh-69', 'Kh-58UShK'], cost: null,
    }, built: [30, 45], builtNote: 'Mid-2020s open-source estimate across prototypes and serial airframes; batch sizes vary by report.', operators: [operator('RU', 'Russian Aerospace Forces'), operator('DZ', 'Algerian Air Force; Su-57E deliveries reported from late 2025')],
    description: 'The Su-57 originated as Sukhoi’s PAK FA project, with the first T-50 prototype flying from Komsomolsk-on-Amur in 2010. A broad blended fuselage, spaced engine nacelles and small canted tails distinguish it from Sukhoi’s earlier Flanker family. The aircraft combines internal weapons carriage with thrust-vectoring engines and a distributed sensor architecture. Early serial airframes use the AL-41F1 engine, while a newer engine has been developed for later production. Russia accepted its first serial example in 2020. Public reporting on production, configuration and exports is uneven, so figures often describe a particular batch or a manufacturer’s export offer rather than the entire fleet.',
    doctrine: 'A low-observable multirole fighter that retains Sukhoi’s emphasis on maneuverability.', scores: [8.5, 8.5, 8, 8, 8.5, 9.5],
    sources: [['Public development, specifications and operator summary', 'https://en.wikipedia.org/wiki/Sukhoi_Su-57'], ['Army Recognition technical profile', 'https://armyrecognition.com/military-products/air/fighter/su-57']],
  },
  {
    id: 'f-15ex', name: 'F-15EX Eagle II', short: 'F-15EX', maker: 'Boeing', origin: ['US'], generation: '4.5',
    role: 'Multirole / strike', roles: ['Multirole', 'Strike', 'Air superiority'], year: 2021, status: 'In service',
    specs: {
      crew: [1, 2], length: 19.45, span: 13.05, height: 5.64, empty: [14_300, 15_900], mtow: 36_741,
      engine: { model: 'GE F110-GE-129', count: 2, thrust: 131 }, speed: 2.5, radius: [1_250, 1_850], ferry: [3_900, 4_450], ceiling: 18_288, g: 9,
      radar: 'AN/APG-82(V)1 AESA', radarShort: 'AN/APG-82(V)1', irst: 'Optional podded infrared search and track; not a fixed airframe sensor.',
      ew: 'AN/ALQ-250 Eagle Passive/Active Warning and Survivability System (EPAWSS).', rcs: 'Conventional airframe with external carriage.', bays: false,
      gun: '20 mm M61A1 Vulcan', hardpoints: 12, payload: 13_381, weapons: ['AIM-120 AMRAAM', 'AIM-9X Sidewinder', 'GBU-31 JDAM', 'AGM-158 JASSM'], cost: [94, 115],
    }, built: 25, builtNote: 'Boeing reported 25 deliveries to the U.S. Air Force in November 2026.', operators: [operator('US', 'U.S. Air Force and Air National Guard')],
    description: 'The Eagle II is a new-build member of the Advanced Eagle family, drawing on work done for export versions of the F-15 rather than simply refitting an older airframe. Its first flight took place in 2021. The design retains the original Eagle’s large twin-engine layout while adding digital flight controls, an open mission-system architecture, a modern radar and electronic warfare equipment. Two seats are fitted, but the jet can be flown with one pilot. The Air National Guard began receiving the type to replace aging F-15C/D aircraft. Its published external payload is the largest in this directory.',
    doctrine: 'A high-capacity conventional platform for air defense and multirole missions.', scores: [10, 9.5, 3.5, 10, 9, 8],
    sources: [['Boeing F-15EX specifications', 'https://www.boeing.com/defense/fighters-and-bombers/f-15ex-eagle'], ['The War Zone: Boeing delivery count', 'https://www.twz.com/air/first-f-15exs-arrive-in-okinawa-25-now-delivered-to-the-usaf'], ['Air & Space Forces: flyaway cost reporting', 'https://www.airandspaceforces.com/new-acquisition-report-f-15ex-unit-cost/']],
  },
  {
    id: 'f-a-18', name: 'F/A-18E/F Super Hornet Block III', short: 'F/A-18E/F', maker: 'Boeing', origin: ['US'], generation: '4.5',
    role: 'Carrier multirole', roles: ['Multirole', 'Carrier', 'Strike'], year: 1995, milestone: 'Super Hornet family first flight; Block III is a later production and upgrade standard.', status: 'In service',
    specs: {
      crew: [1, 2], length: 18.31, span: 13.62, height: 4.88, empty: 14_552, mtow: 29_937,
      engine: { model: 'GE F414-GE-400', count: 2, thrust: 98 }, speed: [1.6, 1.8], radius: [720, 930], ferry: 3_330, ceiling: 15_240, g: 7.5,
      radar: 'AN/APG-79 AESA', radarShort: 'AN/APG-79', irst: 'IRST21 can be carried in a modified centerline fuel tank.',
      ew: 'Integrated Defensive Electronic Countermeasures (IDECM); fit changes by lot.', rcs: 'Signature reduction on a conventional externally armed airframe.', bays: false,
      gun: '20 mm M61A2 Vulcan', hardpoints: 11, payload: 8_050, weapons: ['AIM-120 AMRAAM', 'AIM-9X Sidewinder', 'AGM-84 Harpoon', 'GBU-31 JDAM'], cost: [65, 80],
    }, built: 600, builtNote: 'More than 600 family aircraft built; Block III totals are separate and include upgrades.', operators: [operator('US', 'U.S. Navy; Block III fielded on E and F models')],
    description: 'The Super Hornet is larger and substantially redesigned compared with the earlier F/A-18 Hornet. It flew in 1995 and became a principal U.S. Navy carrier fighter in the following decade. The E is a single-seater and the F is a two-seater. Block III brings an advanced cockpit display, improved networking and a longer design service life, adding to the AESA radar already present on earlier Block II aircraft. New production and upgrades both contribute to the U.S. configuration. Australia and Kuwait operate Super Hornets, but their aircraft are not counted here as verified Block III operators.',
    doctrine: 'A carrier air-wing workhorse designed to switch between air defense and strike roles.', scores: [6.5, 6.5, 5, 7.5, 8.5, 7.5],
    sources: [['U.S. Naval Air Systems Command fact file', 'https://www.navair.navy.mil/product/FA-18EF-Super-Hornet'], ['Boeing Super Hornet program', 'https://www.boeing.com/defense/fighters-and-bombers/fa-18-super-hornet-and-ea-18-growler']],
  },
  {
    id: 'f-16v', name: 'F-16V Block 70/72 Viper', short: 'F-16V', maker: 'Lockheed Martin', origin: ['US'], generation: '4.5',
    role: 'Multirole', roles: ['Multirole', 'Strike', 'Light multirole'], year: 2015, milestone: 'F-16V unveiled in 2012, upgrade demonstrator flown in 2015, first new-build Block 70 flown in 2023.', status: 'In service',
    specs: {
      crew: [1, 2], length: 15.03, span: 9.96, height: 5.09, empty: [9_200, 10_000], mtow: 21_772,
      engine: { model: 'GE F110-GE-129 (70) / Pratt & Whitney F100-PW-229 (72)', count: 1, thrust: [129, 132] },
      speed: 2, radius: [550, 920], ferry: [3_200, 4_220], ceiling: 15_240, g: 9,
      radar: 'AN/APG-83 SABR AESA', radarShort: 'AN/APG-83', irst: 'No integral IRST; electro-optical pods vary by customer.',
      ew: 'Customer-specific; AN/ALQ-254(V)1 Viper Shield on selected new-build aircraft.', rcs: 'Conventional airframe with external carriage.', bays: false,
      gun: '20 mm M61A1 Vulcan', hardpoints: 9, payload: [7_000, 7_700], weapons: ['AIM-120 AMRAAM', 'AIM-9X Sidewinder', 'AGM-88 HARM', 'GBU-31 JDAM'], cost: [60, 70],
    }, built: 48, builtNote: 'New-build Block 70/72 deliveries in Lockheed Martin’s November 2026 snapshot. Completed F-16V retrofits are counted separately.', operators: [operator('TW', 'Republic of China Air Force; F-16V retrofits and initial Block 70 deliveries'), operator('GR', 'Hellenic Air Force; F-16V retrofits'), operator('BH', 'Royal Bahraini Air Force; Block 70'), operator('SK', 'Slovak Air Force; Block 70'), operator('BG', 'Bulgarian Air Force; Block 70'), operator('KR', 'Republic of Korea Air Force; KF-16 Viper-standard upgrades')],
    description: 'The Viper modernizes the long-running F-16 around the AN/APG-83 electronically scanned radar, new mission computers and a more capable cockpit. Lockheed Martin unveiled the configuration in 2012, flew the first F-16V conversion in 2015 and flew the first new-build Block 70 in 2023. Block 70 and Block 72 differ in engine choice; upgrade packages apply many of the same features to existing aircraft. New-build airframes also have an extended design service life. The familiar single engine, undernose intake and bubble canopy remain. Equipment, carriage clearances and aircraft weights depend on the customer and on whether the airframe is new or converted.',
    doctrine: 'A compact multirole design modernized through both new production and fleet upgrades.', scores: [8, 6, 3.5, 7, 8, 8.5],
    sources: [['Lockheed Martin F-16 Block 70/72', 'https://www.lockheedmartin.com/en-us/products/f-16.html'], ['Lockheed Martin: F-16V first flight', 'https://news.lockheedmartin.com/2015-10-20-F-16V-Takes-Flight'], ['Lockheed Martin: Block 70 first flight', 'https://news.lockheedmartin.com/2023-01-24-Lockheed-Martin-Announces-Successful-First-Flight-of-F-16-Block-70-Aircraft'], ['Lockheed Martin: November 2026 delivery snapshot', 'https://www.lockheedmartin.com/content/dam/lockheed-martin/aero/documents/F-16/26-01416_001_F-16FastFacts_11_2026.pdf']],
  },
  {
    id: 'rafale', name: 'Rafale F4', short: 'Rafale F4', maker: 'Dassault', origin: ['FR'], generation: '4.5',
    role: 'Omnirole', roles: ['Multirole', 'Carrier', 'Strike'], year: 1986, milestone: 'Rafale A technology demonstrator first flight; F4.1 was qualified in 2023.', status: 'In service',
    specs: {
      crew: [1, 2], length: 15.27, span: 10.9, height: 5.34, empty: [9_850, 10_600], mtow: 24_500,
      engine: { model: 'Safran M88-2', count: 2, thrust: 75 }, speed: 1.8, radius: [1_300, 1_850], ferry: [3_700, 3_900], ceiling: 15_240, g: 9,
      radar: 'Thales RBE2-AA AESA', radarShort: 'RBE2-AA', irst: 'OSF front-sector optronics; sensor fit varies with standard.',
      ew: 'Thales/MBDA SPECTRA self-protection suite.', rcs: 'Signature-managed design; external weapons carriage.', bays: false,
      gun: '30 mm GIAT 30/M791', hardpoints: [13, 14], payload: 9_500, weapons: ['Meteor', 'MICA', 'SCALP-EG', 'AASM Hammer'], cost: null,
    }, built: 300, builtNote: 'Dassault reached 300 family airframes in October 2025; this is not an F4-only total.', operators: [operator('FR', 'French Air and Space Force and French Navy; F4.1 standard'), operator('ID', 'Indonesian Air Force; initial Rafale F4 deliveries in 2026')],
    description: 'Dassault designed the Rafale as one aircraft family for French land-based and carrier aviation. The Rafale A demonstrator flew in 1986, followed by production-representative versions in the next decade. Its close-coupled canards, delta wing and twin M88 engines are shared by the single-seat C, two-seat B and carrier-capable M. The F4 standard is an incremental upgrade in connectivity, sensor processing and maintenance rather than a replacement airframe. France calls the jet omnirole to emphasize that several mission functions can coexist on the same aircraft. Many countries fly earlier Rafale standards; that alone does not establish F4 operation.',
    doctrine: 'A common French land- and sea-based aircraft optimized for flexible mission assignment.', scores: [7.5, 9, 5.5, 8.5, 9, 9],
    sources: [['Dassault Rafale performance data', 'https://www.dassault-aviation.com/en/defense/rafale/specifications-and-performance-data/'], ['Dassault: F4.1 standard in service', 'https://www.dassault-aviation.com/en/defense/rafale/evolve-and-innovate/'], ['European Security & Defence: first Indonesian deliveries', 'https://euro-sd.com/2026/01/major-news/48920/indonesia-gets-first-rafales/'], ['Dassault: 300-aircraft milestone', 'https://www.dassault-aviation.com/en/group/press/press-kits/delivery-of-the-300th-rafale/']],
  },
  {
    id: 'typhoon', name: 'Eurofighter Typhoon Tranche 4', short: 'Typhoon', maker: 'Eurofighter GmbH', origin: ['GB', 'DE', 'IT', 'ES'], generation: '4.5',
    role: 'Multirole', roles: ['Multirole', 'Air superiority', 'Strike'], year: 1994, milestone: 'Eurofighter DA1 first flight; Tranche 4 is a much later procurement standard.', status: 'In service', statusNote: 'In service refers to the Typhoon family. German Quadriga and Spanish Halcón I Tranche 4 aircraft reached flight testing in 2026; operational acceptance is not established in this snapshot.',
    specs: {
      crew: [1, 2], length: 15.96, span: 10.95, height: 5.28, empty: 11_000, mtow: 23_500,
      engine: { model: 'Eurojet EJ200', count: 2, thrust: 90 }, speed: 2, radius: [1_100, 1_390], ferry: [3_600, 3_790], ceiling: 16_765, g: 9,
      radar: 'Captor-E / ECRS configuration varies by customer', radarShort: 'Captor-E / ECRS', irst: 'PIRATE passive infrared sensor where fitted.',
      ew: 'Praetorian defensive aids subsystem; customer fit varies.', rcs: 'Signature-managed design; external weapons carriage.', bays: false,
      gun: '27 mm Mauser BK-27', hardpoints: 13, payload: [7_500, 9_000], weapons: ['Meteor', 'IRIS-T', 'AIM-120 AMRAAM', 'Paveway IV'], cost: null,
    }, built: 600, builtNote: 'More than 600 family deliveries; not a Tranche 4 production count.', operators: [],
    description: 'The Typhoon emerged from a multinational effort shared by the United Kingdom, Germany, Italy and Spain. The first development aircraft flew in 1994. Its canard-delta layout and EJ200 engines reflect the program’s early emphasis on air defense, while later upgrades enlarged its multirole capability. Tranche 4 is a production standard associated with newer European orders; the exact radar, software and weapons baseline depends on the nation. Captor-E is a family of electronically scanned radars, not one interchangeable installation across all Typhoons. Consortium membership, legacy Typhoon operations and Tranche 4 procurement are distinct and are identified separately in this directory.',
    doctrine: 'A consortium fighter evolving from air defense toward a broader, nationally configured multirole platform.', scores: [8.5, 8, 5, 8, 8.5, 9],
    sources: [['Eurofighter aircraft features', 'https://www.eurofighter.com/the-aircraft/features'], ['Airbus: Quadriga first flight', 'https://www.airbus.com/en/newsroom/stories/2026-07-i-pushed-it-to-its-limits-on-board-the-maiden-flight-of-the-quadriga-eurofighter'], ['The Aviationist: Halcón I first flight', 'https://theaviationist.com/2026/12/04/spanish-eurofighter-halcon-i-flies-for-the-first-time/']],
  },
  {
    id: 'gripen-e', name: 'JAS 39 Gripen E', short: 'Gripen E', maker: 'Saab', origin: ['SE'], generation: '4.5',
    role: 'Multirole', roles: ['Multirole', 'Light multirole'], year: 2017, status: 'Entering service',
    specs: {
      crew: 1, length: 15.2, span: 8.6, height: 4.5, empty: [7_900, 8_300], mtow: 16_500,
      engine: { model: 'GE F414G', count: 1, thrust: 98 }, speed: 2, radius: [1_100, 1_500], ferry: 4_000, ceiling: 16_000, g: 9,
      radar: 'Leonardo Raven ES-05 AESA', radarShort: 'Raven ES-05', irst: 'Leonardo Skyward-G infrared search and track.',
      ew: 'Saab integrated electronic warfare suite with distributed warning sensors.', rcs: 'Compact conventional airframe with signature management.', bays: false,
      gun: '27 mm Mauser BK-27', hardpoints: 10, payload: [5_300, 6_000], weapons: ['Meteor', 'IRIS-T', 'AIM-120 AMRAAM', 'GBU-49 Paveway II'], cost: null,
    }, built: minimum(11), builtNote: 'Saab reported ten delivered to Brazil in March 2026; Sweden had also fielded its first example. A combined total is not published in the cited snapshots.', operators: [operator('SE', 'Swedish Air Force; initial Gripen E deliveries'), operator('BR', 'Brazilian Air Force; locally designated F-39E')],
    description: 'The Gripen E is a more extensive redesign than its resemblance to the Gripen C suggests. Saab enlarged the airframe for more internal fuel, moved the main landing gear, added stores stations and adopted the more powerful F414G engine. The first E-model development aircraft flew in 2017. Its Raven AESA radar sits on a repositionable mounting, and an infrared sensor provides a separate passive sensing channel. Sweden’s tradition of dispersed operations influenced the emphasis on short-ground-time servicing and smaller operating sites. Brazil is the first export operator and participates in production and development; older Gripen C/D exports are separate from the E roster.',
    doctrine: 'A compact multirole aircraft shaped by Sweden’s dispersed basing and sustainment requirements.', scores: [8, 8, 5, 6, 8.5, 8.5],
    sources: [['Saab Gripen E-series data', 'https://www.saab.com/products/gripen-e-series'], ['Saab: Brazilian production and deliveries', 'https://www.saab.com/newsroom/press-releases/2026/first-gripen-e-fighter-produced-in-brazil-is-unveiled'], ['Public Gripen E/F development and operators', 'https://en.wikipedia.org/wiki/Saab_JAS_39_Gripen_E/F']],
  },
  {
    id: 'su-35', name: 'Su-35S Flanker-E', short: 'Su-35S', maker: 'Sukhoi', origin: ['RU'], generation: '4.5',
    role: 'Air superiority', roles: ['Air superiority', 'Multirole'], year: 2008, milestone: 'First flight of the modern Su-35BM/S configuration, distinct from the earlier Su-27M.', status: 'In service',
    specs: {
      crew: 1, length: 21.9, span: 15.3, height: 5.9, empty: 19_000, mtow: 34_500,
      engine: { model: 'Saturn AL-41F1S', count: 2, thrust: 142 }, speed: 2.25, radius: [1_500, 1_600], ferry: 4_500, ceiling: 18_000, g: 9,
      radar: 'N035 Irbis-E PESA', radarShort: 'N035 Irbis-E', irst: 'OLS-35 infrared search and track.', ew: 'Khibiny-family countermeasures; fit depends on customer and batch.',
      rcs: 'Large conventional airframe with exterior stores.', bays: false,
      gun: '30 mm GSh-30-1', hardpoints: 12, payload: 8_000, weapons: ['R-77-1', 'R-73', 'R-37M', 'Kh-31'], cost: null,
    }, built: [140, 180], builtNote: 'Mid-2020s approximate production across domestic and export aircraft.', operators: [operator('RU', 'Russian Aerospace Forces; Su-35S'), operator('CN', 'People’s Liberation Army Air Force; export Su-35'), operator('DZ', 'Algerian Air Force; export aircraft documented in-country in 2025')],
    description: 'The modern Su-35 is a deep redevelopment of the Su-27 Flanker rather than the earlier canard-equipped aircraft that also carried the Su-35 name. Sukhoi removed the canards, revised the avionics, enlarged internal fuel capacity and fitted thrust-vectoring AL-41F1S engines. The resulting design flew in 2008. Its Irbis-E is a mechanically repositioned passive electronically scanned radar, not an AESA. A prominent infrared sensor, tall twin tails and the Flanker family’s widely separated nacelles give it a distinct outline. Russia fields the Su-35S; Chinese and Algerian examples use the related export configuration. Published range varies with tanks, stores and flight profile.',
    doctrine: 'A large, long-reach derivative of the Flanker built around air superiority and agility.', scores: [9, 9, 4, 7.5, 7.5, 9.5],
    sources: [['Public Su-35 variants and specification summary', 'https://en.wikipedia.org/wiki/Sukhoi_Su-35'], ['United Aircraft Corporation performance data', 'https://uacrussia.ru/en/aircraft/lineup/military/su-35/'], ['IISS: Algerian Su-35 observations', 'https://www.iiss.org/online-analysis/military-balance/2025/04/felon-outflanked/']],
  },
  {
    id: 'mig-35', name: 'MiG-35 Fulcrum-F', short: 'MiG-35', maker: 'Mikoyan', origin: ['RU'], generation: '4.5',
    role: 'Multirole', roles: ['Multirole'], year: 2016, milestone: 'Flight of the later MiG-35 production-standard airframe; earlier demonstrators used the same designation.', status: 'Limited service',
    specs: {
      crew: [1, 2], length: 17.32, span: 12, height: 4.73, empty: [11_000, 11_500], mtow: 24_500,
      engine: { model: 'Klimov RD-33MK', count: 2, thrust: 88 }, speed: 2.25, radius: [850, 1_000], ferry: [2_900, 3_100], ceiling: 17_500, g: 9,
      radar: 'Zhuk-M/ME slotted array reported; Zhuk-A/AE AESA offered', radarShort: 'Zhuk-M / Zhuk-AE', irst: 'OLS-UEM front-sector electro-optical search and track.',
      ew: 'Integrated defensive suite; exact configuration depends on airframe and offer.', rcs: 'Conventional airframe with external carriage.', bays: false,
      gun: '30 mm GSh-30-1', hardpoints: 9, payload: 6_500, weapons: ['R-77', 'R-73', 'Kh-31', 'Kh-35'], cost: null,
    }, built: [6, 10], builtNote: 'Small initial batch; public counts differ on inclusion of prototypes.', operators: [operator('RU', 'Russian Aerospace Forces; small operational and evaluation fleet')],
    description: 'The MiG-35 develops the later MiG-29M/M2 and naval MiG-29K branches of the Fulcrum family. Compared with early MiG-29s, it uses revised engines, greater internal fuel volume and a modernized cockpit. Single- and two-seat versions share much of the airframe. Multiple demonstrators used the MiG-35 designation, so the date here refers to the later configuration rather than the first marketing demonstrator. A Zhuk-family AESA appeared in demonstrations and export offers, but publicly reported Russian production fits have not consistently included it. Russia ordered only a small initial batch, and no foreign operator of the MiG-35 itself is verified here.',
    doctrine: 'A multirole modernization of the Fulcrum with a small fielded fleet.', scores: [8.5, 6.5, 3.5, 6.5, 6.5, 8.5],
    sources: [['Public MiG-35 development and specification summary', 'https://en.wikipedia.org/wiki/Mikoyan_MiG-35'], ['Airforce Technology aircraft profile', 'https://www.airforce-technology.com/projects/mig35/']],
  },
  {
    id: 'j-16', name: 'J-16', short: 'J-16', maker: 'Shenyang', origin: ['CN'], generation: '4.5',
    role: 'Strike / multirole', roles: ['Strike', 'Multirole'], year: 2011, yearEstimated: true, status: 'In service',
    specs: {
      crew: 2, length: [21.9, 22], span: 14.7, height: [5.9, 6.4], empty: [17_700, 19_000], mtow: [35_000, 36_000],
      engine: { model: 'Shenyang WS-10B', count: 2, thrust: [130, 140] }, speed: [1.8, 2], radius: [1_250, 1_500], ferry: [3_500, 4_000], ceiling: [17_000, 20_000], g: null,
      radar: 'AESA; official model designation undisclosed', radarShort: 'AESA · model n/d', irst: 'Offset electro-optical search-and-track turret visible ahead of the cockpit.',
      ew: 'Integrated defensive suite; the specialized J-16D is a separate aircraft.', rcs: 'Large conventional airframe with external carriage.', bays: false,
      gun: '30 mm cannon; exact model not consistently identified', hardpoints: 12, payload: [8_000, 12_000], weapons: ['PL-15', 'PL-10', 'PL-17 (reported)', 'YJ-91'], cost: null,
    }, built: [250, 350], builtNote: 'Mid-2020s open-source estimate; no official cumulative count.', operators: [operator('CN', 'People’s Liberation Army Air Force')],
    description: 'Shenyang’s J-16 is a two-seat Chinese derivative of the Flanker layout, developed from the domestically produced J-11 family and influenced by the Su-30MKK. It retains the widely spaced engines and twin tails but adds Chinese engines, a modernized cockpit and an electronically scanned radar. Its large airframe can support a broad external stores inventory. The J-16D electronic warfare derivative has distinctive wingtip pods and omits some equipment from the standard fighter; it is not the aircraft represented here. China has not released a complete public technical sheet, so some figures remain estimates borrowed from reporting or airframe analysis.',
    doctrine: 'A two-seat multirole and strike platform with substantial external carriage capacity.', scores: [8, 8.5, 3.5, 9, 8, 8],
    sources: [['Mitchell Institute aircraft data', 'https://www.mitchellaerospacepower.org/weapons/j-16/'], ['Public J-16 development and specifications summary', 'https://en.wikipedia.org/wiki/Shenyang_J-16']],
  },
  {
    id: 'j-10c', name: 'J-10C Vigorous Dragon', short: 'J-10C', maker: 'Chengdu', origin: ['CN'], generation: '4.5',
    role: 'Multirole', roles: ['Multirole', 'Light multirole'], year: 2013, milestone: 'C-model first flight; the original J-10 prototype flew in 1998.', status: 'In service',
    specs: {
      crew: 1, length: 16.9, span: 9.75, height: 5.7, empty: [9_700, 10_300], mtow: 19_277,
      engine: { model: 'WS-10B; earlier batches used AL-31FN', count: 1, thrust: [123, 140] }, speed: 1.8, radius: [550, 900], ferry: [2_900, 3_200], ceiling: 18_000, g: 9,
      radar: 'AESA; model designation disputed in public sources', radarShort: 'AESA · model n/d', irst: 'Forward infrared search-and-track sensor introduced on J-10B and retained on C.',
      ew: 'Updated integrated defensive systems; exact fit is not publicly detailed.', rcs: 'Conventional single-engine airframe with external stores.', bays: false,
      gun: '23 mm twin-barrel cannon', hardpoints: 11, payload: [5_600, 6_000], weapons: ['PL-15 / PL-15E', 'PL-10', 'PL-12', 'LS-6 guided bomb'], cost: null,
    }, built: [250, 350], builtNote: 'Mid-2020s C-model estimate; official total and export accounting are not completely public.', operators: [operator('CN', 'People’s Liberation Army Air Force; J-10C'), operator('PK', 'Pakistan Air Force; export J-10CE')],
    description: 'The J-10C is the mature single-seat version of Chengdu’s J-10 canard-delta family. It retains the diverterless intake introduced on the J-10B and adds an active electronically scanned radar and updated avionics. Public images show both Russian-engined and Chinese-engined production examples, so engine data depends on the batch. The compact single-engine airframe fills a different fleet niche from larger twin-engine fighters such as the J-16. Pakistan publicly inducted the export J-10CE in 2022, making it the first confirmed export operator of the family. Public accounts disagree about the exact designation of the domestic radar and several performance limits.',
    doctrine: 'A compact multirole fighter that complements China’s larger twin-engine aircraft.', scores: [7.5, 6, 4, 6, 8, 8.5],
    sources: [['Public J-10 configuration and operator summary', 'https://en.wikipedia.org/wiki/Chengdu_J-10'], ['J-10C published specification summary', 'https://defenseandtech.com/defense-systems/j-10c'], ['Pakistan Air Force: induction announcement', 'https://paf.gov.pk/public/press_release/uploaded/pressnews/7f76b859f165bc2a9e5555a311b44feb.pdf']],
  },
  {
    id: 'kf-21', name: 'KF-21 Boramae', short: 'KF-21', maker: 'KAI', origin: ['KR'], generation: '4.5', generationNote: '5th-generation evolution planned',
    role: 'Multirole', roles: ['Multirole', 'Air superiority'], year: 2022, status: 'Entering service',
    specs: {
      crew: [1, 2], length: 16.9, span: 11.2, height: 4.7, empty: [11_800, 12_000], mtow: 25_600,
      engine: { model: 'GE F414-GE-400K', count: 2, thrust: 98 }, speed: 1.8, radius: null, ferry: 2_900, ceiling: [15_000, 16_000], g: 9,
      radar: 'Hanwha Systems KF-21 AESA (ADD/Hanwha)', radarShort: 'Hanwha AESA', irst: 'Integral Hanwha Systems infrared search-and-track sensor.',
      ew: 'LIG Nex1 integrated electronic warfare suite.', rcs: 'Signature-shaped airframe with exposed stores on initial blocks.', bays: false,
      gun: '20 mm M61-series cannon', hardpoints: 10, payload: 7_700, weapons: ['Meteor', 'IRIS-T', 'AIM-120 AMRAAM (planned integration)'], cost: null,
    }, built: minimum(1), builtNote: 'First production aircraft handed over in September 2026; six flying prototypes are separate.', operators: [operator('KR', 'Republic of Korea Air Force; initial production delivery in 2026')],
    description: 'Korea Aerospace Industries developed the Boramae to replace aging fighters and give South Korea more control over future aircraft upgrades. The first prototype flew in July 2022. Its canted tails and carefully aligned edges reflect signature-conscious design, but the initial aircraft carry weapons externally, including semi-recessed fuselage stations. Hanwha Systems developed the AESA radar with South Korea’s Agency for Defense Development. Early production emphasizes air-to-air capability, with broader air-to-ground integration scheduled in subsequent blocks. Indonesia participated in development; it is not listed as an operator. Later concepts explore internal weapons carriage, which is not a feature of the initial Boramae.',
    doctrine: 'An indigenous multirole program fielding capabilities incrementally across production blocks.', scores: [7.5, 7, 6.5, 7.5, 8, 8],
    sources: [['Janes: initial production, speed and payload', 'https://www.janes.com/defence-intelligence-insights/defence-news/defence/first-production-kf-21-rolled-out'], ['South Korean government: first delivery', 'https://korea.kr/news/policyNewsView.do?newsId=148974973'], ['Public block and specification summary', 'https://en.wikipedia.org/wiki/KAI_KF-21_Boramae']],
  },
  {
    id: 'tejas', name: 'Tejas Mk1A', short: 'Tejas Mk1A', maker: 'HAL', origin: ['IN'], generation: '4.5', generationNote: '4.5-generation classification claimed',
    role: 'Light multirole', roles: ['Light multirole', 'Multirole'], year: 2024, status: 'Entering service', statusNote: 'India is the customer. First Mk1A acceptance was still pending in the late-2026 snapshot.',
    specs: {
      crew: 1, length: 13.2, span: 8.2, height: 4.4, empty: [6_500, 6_800], mtow: 13_500,
      engine: { model: 'GE F404-IN20', count: 1, thrust: 85 }, speed: 1.6, radius: [500, 750], ferry: [1_700, 2_000], ceiling: 15_240, g: 8,
      radar: 'EL/M-2052 AESA on initial aircraft; Uttam AESA planned for later batches', radarShort: 'EL/M-2052', irst: 'No integral IRST on publicly documented Mk1A baseline.',
      ew: 'Updated radar warning and self-protection equipment; jammer pod on selected fits.', rcs: 'Compact composite-intensive airframe with external carriage.', bays: false,
      gun: '23 mm GSh-23', hardpoints: 8, payload: [3_500, 4_000], weapons: ['Astra Mk1', 'Derby', 'Python-5', 'R-73'], cost: null,
    }, built: minimum(5), builtNote: 'HAL reported five aircraft ready for delivery in early 2026. This is not an acceptance count or a cumulative production total.', operators: [],
    description: 'The Tejas Mk1A is an incremental development of India’s Light Combat Aircraft, an indigenous tailless delta designed by the Aeronautical Development Agency and manufactured by HAL. The Mk1A made its maiden flight in March 2024. Compared with the earlier Mk1, it introduces an active electronically scanned radar, changes to electronic warfare equipment and improvements intended to ease maintenance. The airframe uses substantial composite structure and retains the single F404 engine. Initial and follow-on radar fits should be distinguished, as should contract package values and unit flyaway cost. India is the intended customer; acceptance of the Mk1A is distinct from service with the older Mk1.',
    doctrine: 'A lightweight national fighter program aimed at replacing older Indian short-range types.', scores: [6.5, 5.5, 4.5, 5, 7.5, 8],
    sources: [['HAL Tejas product profile', 'https://hal-india.co.in/Product_Details.aspx?CKey=20&Mkey=54'], ['Public Mk1A flight and production chronology', 'https://en.wikipedia.org/wiki/HAL_Tejas'], ['BusinessLine: HAL production snapshot', 'https://www.thehindubusinessline.com/economy/logistics/hal-says-five-lca-mk1a-fighter-jets-ready-for-delivery-assures-to-meet-guidance-for-current-fy/article70594725.ece'], ['Hindustan Times: Mk1A delivery update', 'https://www.hindustantimes.com/india-news/first-batch-of-delayed-lcas-to-be-delivered-by-march-hal-to-indian-air-force-101795481112038.html']],
  },
]

export const aircraftById = new Map(aircraft.map((jet) => [jet.id, jet]))
