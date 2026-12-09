import { Award, GraduationCap } from 'lucide-react'

export function EducationAwards() {
  return (
    <section className="section-shell">
      <div className="section-heading"><div><p className="eyebrow">Credentials</p><h2>Education & awards</h2></div></div>
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <article className="card">
          <GraduationCap className="text-cyan-400" size={24} />
          <h3 className="mt-4 text-lg font-semibold">Java Full Stack Course with AI</h3>
          <p className="mt-2 text-sm text-cyan-400">SevenMentor, Pune · Apr 2026 – Present</p>
          <p className="mt-3 text-sm leading-6 text-muted">Java, Spring Boot, Microservices, Hibernate, React, and AI Integration.</p>
          <div className="my-5 h-px bg-[var(--border)]" />
          <h3 className="text-lg font-semibold">B.Tech – Electrical Engineering</h3>
          <p className="mt-2 text-sm text-cyan-400">Sharad Institute of Technology · 2018 – 2022 · CGPA 8.69</p>
        </article>
        <article className="card">
          <Award className="text-indigo-400" size={24} />
          <div className="mt-5 space-y-5">
            <div>
              <span className="badge">May 2024</span>
              <h3 className="mt-3 text-lg font-semibold">Incredible Employee of the Month</h3>
              <p className="mt-2 text-sm leading-6 text-muted">Recognized for exceptional project management and exceeding client expectations.</p>
            </div>
            <div className="h-px bg-[var(--border)]" />
            <div>
              <span className="badge">Jul–Nov 2025</span>
              <h3 className="mt-3 text-lg font-semibold">Team Award – League of Superhero</h3>
              <p className="mt-2 text-sm leading-6 text-muted">Awarded for frontend delivery aligned with client requirements and a standout solution.</p>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
