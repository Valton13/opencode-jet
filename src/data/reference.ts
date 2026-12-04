import type { NationCode } from './aircraft'

export const glossary = [
  ['AESA', 'Active electronically scanned array', 'A radar built from many individually controlled transmit/receive modules. It steers its beam electronically, so it can switch between directions and functions without physically swinging the whole antenna. Some AESA radars also use movable mounts to widen their field of regard.'],
  ['RCS', 'Radar cross section', 'A measure of how strongly an object reflects radar energy back toward a receiver, expressed in square metres. It is not the object’s physical size. RCS changes with viewing angle, radar frequency, external stores and configuration, which is why this directory uses qualitative classes.'],
  ['IRST', 'Infrared search and track', 'A passive sensor that detects and tracks objects using their infrared emissions. It does not emit a radar signal; its performance depends on factors including atmospheric conditions, viewing geometry and the contrast between the object and its background.'],
  ['Supercruise', 'Sustained supersonic flight without afterburner', 'The ability to maintain flight above Mach 1 using dry thrust once established in supersonic flight. A published supercruise claim is most meaningful when it specifies speed, altitude and aircraft configuration. It is separate from an aircraft’s maximum speed.'],
  ['Sensor fusion', 'One picture from multiple sensors', 'Software combines observations from on-board and sometimes off-board sensors into a common track or display. Fusion can help reconcile duplicate observations and present a clearer picture than showing radar, infrared and datalink returns as separate feeds.'],
  ['Thrust vectoring', 'Steerable engine thrust', 'A system that changes the direction of an engine’s thrust, typically through movable exhaust nozzles. It can supplement aerodynamic control surfaces, including at high angles of attack. Range of motion and the axes controlled depend on the aircraft and engine.'],
  ['BVR', 'Beyond visual range', 'A broad aviation term for activity beyond the distance at which a pilot can visually identify or track another aircraft. It describes a flight or engagement context, not a fixed distance or a single equipment standard.'],
  ['STOVL', 'Short takeoff and vertical landing', 'An operating capability combining a short rolling takeoff with a vertical recovery. A rolling takeoff lets the wing contribute lift, so STOVL does not imply that the aircraft can depart vertically at its normal operating weight. The F-35B is the STOVL member of its family.'],
  ['Combat radius', 'Out-and-back mission distance', 'The distance from the departure point an aircraft can reach and return from on a defined mission profile, with stated reserves. It varies with altitude, speed, payload, tanks and time on station. Ferry range is a separate one-way transfer measure.'],
  ['Flyaway cost', 'Cost of the completed aircraft', 'A procurement measure for the aircraft as delivered, typically including its installed engine and mission equipment. It differs from program acquisition cost or an export package that also includes training, spares, weapons and support. Lot, configuration and currency year matter.'],
] as const

type WatchItem = { nation: NationCode; name: string; maker: string; note: string; source: string }
export const watchlist: readonly WatchItem[] = [
  { nation: 'RU', name: 'Su-75 Checkmate', maker: 'Sukhoi', note: 'Shown publicly in 2021 as a lightweight single-engine fighter concept; first-flight schedules have shifted.', source: 'https://aerospaceglobalnews.com/news/russia-sukhoi-su-75-checkmate-what-we-know/' },
  { nation: 'TR', name: 'TAI TF Kaan', maker: 'Turkish Aerospace', note: 'Türkiye’s national fighter prototype first flew in February 2024; the program remains in development.', source: 'https://www.tusas.com/en/products/aircraft/indigenous-development/tf' },
  { nation: 'IN', name: 'HAL AMCA', maker: 'ADA / Indian industry', note: 'India approved an execution model for its Advanced Medium Combat Aircraft development program in 2025.', source: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2131528' },
]
