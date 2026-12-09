import { useState } from 'react'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectModal } from '../components/ProjectModal'
import { projects } from '../data/portfolioData'
import type { Project, ProjectCategory } from '../types/portfolio'

const filters: Array<'All' | ProjectCategory> = ['All', 'React/TS', 'AI & RAG', 'Mobile', 'WordPress']

export function Projects() {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All')
  const [selected, setSelected] = useState<Project | null>(null)
  const visible = filter === 'All' ? projects : projects.filter((project) => project.category.includes(filter))

  return (
    <section id="projects" className="section-shell">
      <div className="section-heading">
        <div><p className="eyebrow">Selected work</p><h2>Featured projects</h2></div>
        <div className="mt-5 flex flex-wrap gap-2 lg:mt-0">
          {filters.map((item) => (
            <button key={item} type="button" onClick={() => setFilter(item)} className={filter === item ? 'filter-button active' : 'filter-button'}>{item}</button>
          ))}
        </div>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((project) => <ProjectCard key={project.title} project={project} onOpen={setSelected} />)}
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
