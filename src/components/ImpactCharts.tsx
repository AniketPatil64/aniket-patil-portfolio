import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { BarChart3, Gauge } from 'lucide-react'

const performanceData = [
  { metric: 'Page load', before: 100, after: 65, gain: '35% faster' },
  { metric: 'Lighthouse', before: 62, after: 90, gain: '+28 points' },
  { metric: 'Build effort', before: 100, after: 80, gain: '20% saved' },
]

export function ImpactCharts() {
  return (
    <div className="grid gap-4 xl:grid-cols-[1.35fr_.65fr]">
      <article className="card min-h-80">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="eyebrow">Performance</p>
            <h3 className="mt-1 text-lg font-semibold">Measured optimization impact</h3>
          </div>
          <Gauge className="text-cyan-400" size={22} />
        </div>
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={performanceData} margin={{ top: 12, right: 8, left: -20, bottom: 0 }} barGap={5}>
              <CartesianGrid stroke="var(--border)" strokeDasharray="4 4" />
              <XAxis dataKey="metric" tick={{ fill: 'var(--muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fill: 'var(--muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
              <Bar dataKey="before" name="Before" fill="#94a3b8" radius={[5, 5, 0, 0]} />
              <Bar dataKey="after" name="After" fill="#22d3ee" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </article>
      <article className="card flex flex-col justify-between">
        <div className="flex items-start justify-between">
          <div><p className="eyebrow">Optimization stack</p><h3 className="mt-1 text-lg font-semibold">Core techniques</h3></div>
          <BarChart3 className="text-indigo-400" size={22} />
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3">
          {['Lazy loading', 'Code splitting', 'Memoization', 'Tree shaking'].map((item, index) => (
            <div key={item} className="metric-cell">
              <span className="text-lg font-bold text-cyan-400">{index === 0 ? '35%' : `${28 - index * 4}%`}</span>
              <span className="mt-1 text-xs text-muted">{item}</span>
            </div>
          ))}
        </div>
      </article>
    </div>
  )
}
