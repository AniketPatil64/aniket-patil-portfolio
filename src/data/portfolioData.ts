import type { Project, SkillGroup } from '../types/portfolio'

export const skillGroups: SkillGroup[] = [
  { title: 'Frontend', skills: ['React.js', 'Next.js', 'React Native', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'AngularJS'] },
  { title: 'State Management', skills: ['Redux', 'Context API', 'Zustand'] },
  { title: 'AI & LLMs', skills: ['RAG', 'AI Prompting', 'LLM API Integration', 'Cursor AI', 'Claude AI', 'GitHub Copilot', 'Figma MCP'] },
  { title: 'Backend', skills: ['Node.js', 'Express.js', 'REST APIs', 'Java', 'Spring Boot', 'Hibernate'] },
  { title: 'Performance', skills: ['Lazy Loading', 'Code Splitting', 'Memoization', 'Tree Shaking', 'Lighthouse', 'Caching'] },
  { title: 'Testing & Tools', skills: ['Jest', 'Unit Testing', 'Git', 'GitHub', 'ESLint', 'Postman', 'Grafana', 'Figma'] },
]

export const projects: Project[] = [
  {
    title: 'E-Commerce Marketplace Platform',
    category: ['React/TS', 'AI & RAG'],
    description: 'A modular, responsive marketplace storefront with dynamic filtering, cart flows, live inventory, reusable components, and an AI-assisted product discovery experience.',
    impact: '35% faster page load',
    stack: ['React.js', 'TypeScript', 'LLM', 'Prompt Engineering', 'RAG', 'Redux', 'Axios'],
    featured: true,
    architecture: true,
  },
  {
    title: 'Crowdsourced Mobile App',
    category: ['Mobile'],
    description: 'A real-time React Native app with dynamic feeds, geolocation, push notifications, role-based filtering, and fluid state transitions.',
    impact: '30% faster data loading',
    stack: ['React Native', 'Context API', 'Zustand', 'Axios'],
  },
  {
    title: 'MDS E-Commerce Website',
    category: ['WordPress'],
    description: 'A catalog-heavy TVH storefront supporting 6M+ products, HubSpot chat, custom PHP, scheduling, email flows, and aggressive performance optimization.',
    impact: 'Improved Lighthouse scores',
    stack: ['WordPress', 'Elementor', 'PHP', 'WP Rocket', 'HubSpot'],
  },
]
