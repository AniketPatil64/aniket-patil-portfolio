export type ProjectCategory = 'React/TS' | 'AI & RAG' | 'Mobile' | 'WordPress'

export interface Project {
  title: string
  category: ProjectCategory[]
  description: string
  impact: string
  stack: string[]
  featured?: boolean
  architecture?: boolean
}

export interface SkillGroup {
  title: string
  skills: string[]
}
