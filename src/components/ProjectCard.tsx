import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../types/portfolio'

interface ProjectCardProps {
  project: Project
  onOpen: (project: Project) => void
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <article className="card project-card group">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {project.category.map((category) => <span key={category} className="badge">{category}</span>)}
        </div>
        {project.featured && <span className="featured-dot" aria-label="Featured project" />}
      </div>
      <h3 className="mt-5 text-xl font-semibold">{project.title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted">{project.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((item) => <span key={item} className="tech-tag">{item}</span>)}
      </div>
      <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-5">
        <span className="text-sm font-semibold text-cyan-400">{project.impact}</span>
        {project.architecture ? (
          <button type="button" onClick={() => onOpen(project)} className="text-button">Architecture & impact <ArrowUpRight size={16} /></button>
        ) : (
          <span className="text-button opacity-50">Case study <ArrowUpRight size={16} /></span>
        )}
      </div>
    </article>
  )
}
