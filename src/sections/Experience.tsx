import { BriefcaseBusiness, CheckCircle2 } from 'lucide-react'

const highlights = [
  'Maintained scalable React applications serving 10,000+ active users.',
  'Built a reusable component library that reduced build effort by 20%.',
  'Improved frontend performance by 30–35% across production experiences.',
  'Delivered pixel-accurate layouts across mobile, tablet, desktop, and major browsers.',
  'Adopted AI-assisted workflows with Cursor, Claude, Copilot, and Figma MCP.',
  'Wrote Jest tests and contributed to Node.js / Express.js full-stack features.',
]

export function Experience() {
  return (
    <section id="experience" className="section-shell">
      <div className="section-heading"><div><p className="eyebrow">Career</p><h2>Work experience</h2></div></div>
      <article className="card mt-8 border-l-2 border-l-indigo-500">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex gap-4">
            <div className="company-icon"><BriefcaseBusiness size={20} /></div>
            <div>
              <h3 className="text-xl font-semibold">Software Developer – I (Frontend)</h3>
              <p className="mt-1 text-cyan-400">Reveation Labs</p>
            </div>
          </div>
          <span className="badge self-start">May 2023 – Present</span>
        </div>
        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          {highlights.map((item) => (
            <div key={item} className="flex gap-3 text-sm leading-6 text-muted">
              <CheckCircle2 className="mt-1 shrink-0 text-indigo-400" size={16} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </article>
    </section>
  )
}
