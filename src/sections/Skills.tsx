import { Radar, RadarChart, PolarAngleAxis, PolarGrid, ResponsiveContainer, Tooltip } from 'recharts'
import { skillGroups } from '../data/portfolioData'

const skillDistribution = [
  { skill: 'Frontend', value: 95 },
  { skill: 'State', value: 88 },
  { skill: 'AI / RAG', value: 78 },
  { skill: 'Performance', value: 92 },
  { skill: 'Testing', value: 82 },
  { skill: 'Backend', value: 72 },
]

export function Skills() {
  return (
    <section id="skills" className="section-shell">
      <div className="section-heading"><div><p className="eyebrow">Capabilities</p><h2>Technical skills matrix</h2></div></div>
      <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_380px]">
        <div className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <article key={group.title} className="card">
              <h3 className="text-sm font-semibold text-cyan-400">{group.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => <span key={skill} className="tech-tag">{skill}</span>)}
              </div>
            </article>
          ))}
        </div>
        <article className="card min-h-[380px]">
          <p className="eyebrow">Distribution</p>
          <h3 className="mt-1 text-lg font-semibold">Engineering strengths</h3>
          <div className="mt-4 h-[310px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={skillDistribution}>
                <PolarGrid stroke="var(--border)" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: 'var(--muted)', fontSize: 11 }} />
                <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12 }} />
                <Radar dataKey="value" stroke="#22d3ee" fill="#6366f1" fillOpacity={0.35} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </article>
      </div>
    </section>
  )
}
