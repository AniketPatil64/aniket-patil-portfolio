import { ArrowRight, Database, MessageSquareText, Network, Store, X } from 'lucide-react'
import type { Project } from '../types/portfolio'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null
  const stages = [
    { label: 'User query', icon: MessageSquareText },
    { label: 'Vector retrieval', icon: Database },
    { label: 'Structured prompt', icon: Network },
    { label: 'LLM API', icon: ArrowRight },
    { label: 'React storefront', icon: Store },
  ]
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-black/70 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={`${project.title} architecture`}>
      <div className="glass max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div><p className="eyebrow">Architecture & impact</p><h2 className="mt-2 text-2xl font-semibold">{project.title}</h2></div>
          <button type="button" onClick={onClose} className="icon-button" aria-label="Close modal"><X size={18} /></button>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-5">
          {stages.map((stage, index) => (
            <div key={stage.label} className="flow-stage">
              <stage.icon size={20} />
              <span>{stage.label}</span>
              {index < stages.length - 1 && <ArrowRight className="flow-arrow" size={16} />}
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="metric-row"><span className="text-3xl font-bold text-cyan-400">35%</span><p>Reduced page-load time through lazy loading, code splitting, and Axios-optimized API calls.</p></div>
          <div className="metric-row"><span className="text-3xl font-bold text-indigo-400">RAG</span><p>Retrieval grounds generated responses in relevant product data with prompt constraints.</p></div>
        </div>
      </div>
    </div>
  )
}
