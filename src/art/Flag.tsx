import type { ReactNode } from 'react'
import type { NationCode } from '../data/aircraft'

const white = '#fff'
const rect = (fill: string) => <path fill={fill} d="M0 0h30v20H0z" />
const lines = (colors: string[], vertical = false) => colors.map((color, i) => <rect key={i} fill={color} x={vertical ? i * 30 / colors.length : 0} y={vertical ? 0 : i * 20 / colors.length} width={vertical ? 30 / colors.length : 30} height={vertical ? 20 : 20 / colors.length} />)
const star = (x: number, y: number, r: number, fill: string, rotation = 0) => <path fill={fill} transform={`translate(${x} ${y}) rotate(${rotation}) scale(${r})`} d="M0-1 .225-.31 .951-.31 .363.118 .588.809 0 .382-.588.809-.363.118-.951-.31-.225-.31Z" />
const nordic = (bg: string, cross: string, inner?: string) => <>{rect(bg)}<path stroke={cross} strokeWidth={inner ? 5 : 3.4} d="M10 0v20M0 10h30" />{inner && <path stroke={inner} strokeWidth="2.5" d="M10 0v20M0 10h30" />}</>
const union = <>{rect('#173365')}<path stroke={white} strokeWidth="4.5" d="m0 0 30 20m0-20L0 20" /><path stroke="#cc2540" strokeWidth="1.7" d="m0 0 30 20m0-20L0 20" /><path stroke={white} strokeWidth="6.5" d="M15 0v20M0 10h30" /><path stroke="#cc2540" strokeWidth="3.8" d="M15 0v20M0 10h30" /></>

const flags: Record<NationCode, ReactNode> = {
  US: <>{lines(Array.from({ length: 13 }, (_, i) => i % 2 ? white : '#ba2949'))}<path fill="#233c76" d="M0 0h13v10.8H0z" /><path stroke={white} strokeWidth=".6" strokeDasharray=".7 1.3" d="M1 1.2h11M2 3.2h10M1 5.2h11M2 7.2h10M1 9.2h11" /></>,
  CN: <>{rect('#df3434')}{star(5, 5, 3, '#ffde44')}{star(10, 2.1, 1, '#ffde44', -25)}{star(12, 4, 1, '#ffde44', 25)}{star(12, 7, 1, '#ffde44', 40)}{star(10, 9, 1, '#ffde44', 65)}</>,
  RU: lines([white, '#224da1', '#cf3846']),
  FR: lines(['#193e7e', white, '#e74350'], true),
  GB: union,
  DE: lines(['#161922', '#dc343a', '#ffcb42']),
  IT: lines(['#258860', white, '#d63d4a'], true),
  ES: <>{rect('#ba2540')}<path fill="#ffcf49" d="M0 5h30v10H0z" /><path fill="#ae2440" d="M7 8h4v4l-2 1.5L7 12z" /><path stroke="white" strokeWidth=".75" d="M9 8v4M7.5 10h3" /></>,
  SE: nordic('#2677ae', '#ffd644'),
  KR: <>{rect(white)}<g transform="rotate(33 15 10)"><circle cx="15" cy="10" r="5" fill="#dc4052" /><path fill="#2655a0" d="M10 10a5 5 0 0 0 10 0 2.5 2.5 0 0 0-5 0 2.5 2.5 0 0 1-5 0" /></g><path stroke="#1a222b" strokeWidth=".8" d="m4 6 3-4M5 7l3-4M6 8l3-4m12 0 1.25 1.65m.5.7L24 8m-2-5 3 4m-2-5 1.25 1.65m.5.7L26 6M4 14l3 4m-2-5 1.25 1.65m.5.7L8 17m-2-5 3 4m12 0 1.25-1.65m.5-.7L24 12m-2 5 1.25-1.65m.5-.7L25 13m-2 5 1.25-1.65m.5-.7L26 14" /></>,
  IN: <>{lines(['#f99a47', white, '#258e56'])}<circle cx="15" cy="10" r="2.65" fill="none" stroke="#263f90" strokeWidth=".55" /><path stroke="#263f90" strokeWidth=".37" d="M15 7.35v5.3m-2.65-2.65h5.3m-4.4-1.8 3.5 3.6m0-3.6-3.5 3.6" /></>,
  ID: lines(['#d3283d', white]),
  AU: <>{rect('#19315d')}<svg x="0" y="0" width="15" height="10" viewBox="0 0 30 20">{union}</svg>{star(7.5, 15, 2, white)}{star(23, 15, 1.55, white)}{star(23, 4.5, 1.45, white)}{star(19.7, 8.5, 1.25, white)}{star(26.6, 7.7, 1.25, white)}{star(24.8, 10.9, .8, white)}</>,
  JP: <>{rect(white)}<circle cx="15" cy="10" r="5.2" fill="#c22949" /></>,
  IL: <>{rect(white)}<path fill="#2461b6" d="M0 3h30v2H0zm0 12h30v2H0z" /><path fill="none" stroke="#2461b6" strokeWidth=".65" d="m15 6.45 3.1 5.35h-6.2zm0 7.1-3.1-5.35h6.2z" /></>,
  NL: lines(['#b93144', white, '#285699']), NO: nordic('#c32b43', white, '#214275'), DK: nordic('#c42a46', white),
  BE: lines(['#151a22', '#ffd94a', '#e13b4a'], true), PL: lines([white, '#d73553']), FI: nordic(white, '#21519a'),
  BH: <>{rect('#d52e4a')}<path fill={white} d="M0 0h9l5 2-5 2 5 2-5 2 5 2-5 2 5 2-5 2 5 2-5 2H0z" /></>,
  SK: <>{lines([white, '#2352a3', '#da3850'])}<path fill="#d73545" stroke={white} strokeWidth=".45" d="M5 6h8v5q0 3-4 5-4-2-4-5z" /><path fill="#255cb5" d="M5.7 12q1.4-2 2.1-1 .9-1.8 2.4 0 .9-.8 2.1 1L9 15z" /><path stroke={white} strokeWidth=".75" d="M9 6.8v5m-2-2.4h4M7.7 8h2.6" /></>,
  BG: lines([white, '#27805d', '#d23b4b']),
  TW: <>{rect('#df3747')}<path fill="#223c89" d="M0 0h15v10H0z" /><path fill={white} d="m7.5 1 .6 2 .95-1.45-.1 1.95 1.65-.9-.91 1.6 1.95-.1-1.48.96 1.8.64-1.8.45 1.48 1.05-1.95-.2.91 1.65-1.65-.95.1 1.9-.95-1.38-.6 1.9-.6-1.9-.95 1.38.1-1.9-1.65.95.91-1.65-1.95.2 1.48-1.05-1.8-.45 1.8-.64-1.48-.96 1.95.1-.91-1.6 1.65.9-.1-1.95.95 1.45z" /></>,
  GR: <>{lines(Array.from({ length: 9 }, (_, i) => i % 2 ? white : '#2869b9'))}<path fill="#2869b9" d="M0 0h11v11.1H0z" /><path stroke={white} strokeWidth="2.2" d="M5.5 0v11.1M0 5.55h11" /></>,
  BR: <>{rect('#219456')}<path fill="#ffdd4c" d="m15 2.3 12 7.7-12 7.7L3 10Z" /><circle cx="15" cy="10" r="4.6" fill="#23458d" /><path stroke={white} strokeWidth=".85" fill="none" d="M10.6 9.2q4.5-.6 8.3 2.8" /></>,
  PK: <>{rect('#17694e')}<path fill={white} d="M0 0h7v20H0z" /><circle cx="18" cy="10" r="5" fill={white} /><circle cx="20" cy="8.3" r="4.45" fill="#17694e" />{star(22.8, 7.2, 1.7, white, -16)}</>,
  DZ: <>{lines(['#24865a', white], true)}<path fill="#cf334d" d="M18.8 6.2a5.3 5.3 0 1 0 0 7.6 4.5 4.5 0 1 1 0-7.6" />{star(17.8, 10, 2.65, '#cf334d', 16)}</>,
  TR: <>{rect('#d83347')}<circle cx="12.5" cy="10" r="5.2" fill={white} /><circle cx="14" cy="10" r="4.2" fill="#d83347" />{star(19.3, 10, 2.2, white, -18)}</>,
}

export function Flag({ code, className = '' }: { code: NationCode; className?: string }) {
  return <svg aria-hidden="true" className={`flag ${className}`} viewBox="0 0 30 20">{flags[code]}</svg>
}
