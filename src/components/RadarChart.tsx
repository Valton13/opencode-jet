import { axes } from '../data/aircraft'
import type { Scores } from '../data/aircraft'

export const indexLabel = 'Editorial index derived from public specs'
const axisNames = axes.map((axis) => axis.toUpperCase())
const center = { x: 144, y: 111 }
const edge = 75
const points = axes.map((_, i) => ({ x: Math.sin(i * Math.PI / 3), y: -Math.cos(i * Math.PI / 3) }))
const vertices = (values: readonly number[]) => points.map(({ x, y }, i) => `${center.x + x * edge * values[i] / 10},${center.y + y * edge * values[i] / 10}`).join(' ')

export interface RadarPlot { scores: Scores; color: string; name: string }

export function RadarChart({ plots }: { plots: readonly RadarPlot[] }) {
  return <svg className="score-radar" viewBox="0 0 288 223" role="img" aria-label={`${indexLabel}. ${plots.map(({ name, scores }) => `${name}: ${scores.map((score, i) => `${axes[i]} ${score} out of 10`).join(', ')}`).join('. ')}`}>
    {[2, 4, 6, 8, 10].map((scale) => <polygon key={scale} points={vertices(points.map(() => scale))} fill={scale === 10 ? '#12263a55' : 'none'} stroke="#5685a74a" strokeWidth="1" />)}
    {points.map(({ x, y }, i) => <g key={axes[i]}><path d={`M${center.x},${center.y}l${x * edge},${y * edge}`} stroke="#648aa655"/><text x={center.x + x * (edge + 10)} y={center.y + y * (edge + 14) + 3} textAnchor={x < -.1 ? 'end' : x > .1 ? 'start' : 'middle'}>{axisNames[i]}</text></g>)}
    {plots.map(({ scores, color, name }) => <g className="radar-draw" key={`${name}-${scores.join('-')}`}>
      <polygon points={vertices(scores)} stroke={color} fill={color} fillOpacity=".13" strokeWidth="1.7" strokeLinejoin="round" />
      {points.map(({ x, y }, i) => <circle key={axes[i]} cx={center.x + x * edge * scores[i] / 10} cy={center.y + y * edge * scores[i] / 10} r="2.1" fill={color} />)}
    </g>)}
    <circle cx={center.x} cy={center.y} r="2" fill="#8ca3c7" />
  </svg>
}
