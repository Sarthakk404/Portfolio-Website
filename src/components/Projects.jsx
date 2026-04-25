import { Link } from 'react-router-dom'

const projects = [
  {
    id: 'devcraft',
    name: 'DevCraft',
    tag: 'AI Project Planner',
    tech: ['FastAPI', 'Groq LLaMA 3.3', 'React'],
    color: '#a855f7',
    github: 'https://github.com/Sarthakk404/DevCraft-AI-Powered-Project-Idea-Generator-Development-Planner',
    live: 'https://dev-craft-ai-powered-project-idea-g.vercel.app',
    num: '01',
    description: 'Tell DevCraft your interests and it generates project ideas with full roadmaps, tech stacks, and step-by-step implementation guides.',
    features: ['AI Idea Generation', 'Roadmap Creation', 'Tech Stack Recommendations'],
  },
  {
    id: 'primoflux',
    name: 'PrimoFlux',
    tag: 'AI Career Platform',
    tech: ['FastAPI', 'Groq LLaMA 3.3', 'Gemini API', 'PostgreSQL'],
    color: '#f5c542',
    github: 'https://github.com/Sarthakk404/PrimoFlux-AI-Powered-Career-Acceleration-Platform',
    live: 'https://primo-flux-ai-powered-career-accele.vercel.app',
    num: '02',
    description: 'Upload your resume, get AI analysis, discover live jobs, analyze skills gaps, and generate personalized cover letters — all in one platform.',
    features: ['Resume Analysis', 'Live Job Discovery', 'Skills Gap Detection', 'Cover Letters'],
  },
  {
    id: 'codestrial',
    name: 'CodesTrial',
    tag: 'AI Code Roaster',
    tech: ['FastAPI', 'Groq LLaMA 3.3', 'React'],
    color: '#ec4899',
    github: 'https://github.com/Sarthakk404/CodesTrial-AI-Powered-Code-Roasting',
    live: 'https://codes-trial.vercel.app',
    num: '03',
    description: 'Paste your code and get brutally honest AI feedback on readability, performance, security, and best practices. Level up your code.',
    features: ['Code Analysis', 'Performance Tips', 'Security Suggestions', 'Best Practices'],
  },
]

function ProjectCard({ project }) {
  return (
    <Link to={`/${project.id}`} target="_blank" rel="noreferrer"
      className="block rounded-2xl overflow-hidden project-card"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
      }}>
      <div className="aspect-[4/3] relative overflow-hidden">
        <img src={`/og-${project.id}.png`} alt={project.name}
          className="w-full h-full object-cover transition-transform duration-300"
          loading="lazy"/>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"/>
      </div>
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono text-xs" style={{ color: project.color }}>{project.num}</span>
          <span className="text-xs" style={{ color: 'var(--muted)' }}>AI-Powered</span>
        </div>
        <h3 className="font-syne font-bold text-xl mb-1" style={{ color: 'var(--ivory)' }}>{project.name}</h3>
        <p className="text-sm mb-3" style={{ color: 'var(--ivory-dim)' }}>{project.tag}</p>
        
        <div className="flex flex-wrap gap-1 mb-3">
          {project.tech.map(t => (
            <span key={t} className="font-mono text-xs px-2 py-0.5 rounded"
              style={{ background: `${project.color}20`, color: project.color }}>
              {t}
            </span>
          ))}
        </div>
        
        <p className="text-xs mb-3 line-clamp-2" style={{ color: 'var(--ivory-dim)' }}>{project.description}</p>
        
        <div className="flex flex-wrap gap-1 mb-3">
          {project.features.map(f => (
            <span key={f} className="font-mono text-xs px-2 py-0.5 rounded"
              style={{ background: 'var(--border)', color: 'var(--ivory-dim)' }}>
              {f}
            </span>
          ))}
        </div>
        
        <div className="flex gap-2">
          <a href={project.live} target="_blank" rel="noreferrer"
            onClick={e => e.stopPropagation()}
            className="font-mono text-xs px-3 py-1.5 rounded transition-colors"
            style={{ background: project.color, color: '#000' }}>
            Live Demo
          </a>
          <a href={project.github} target="_blank" rel="noreferrer"
            onClick={e => e.stopPropagation()}
            className="font-mono text-xs px-3 py-1.5 rounded transition-colors"
            style={{ border: '1px solid var(--border)', color: 'var(--ivory)' }}>
            GitHub
          </a>
        </div>
      </div>
    </Link>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="reveal text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="font-mono text-sm" style={{ color: 'var(--gold)' }}>03.</span>
            <span className="font-syne text-sm uppercase tracking-widest" style={{ color: 'var(--muted)' }}>Projects</span>
          </div>
          <h2 className="font-syne font-bold text-4xl md:text-5xl" style={{ color: 'var(--ivory)' }}>
            Things I've <span className="shimmer-gold">shipped</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 stagger">
          {projects.map(p => (
            <div key={p.id} className="reveal">
              <ProjectCard project={p}/>
            </div>
          ))}
        </div>

        <div className="reveal text-center mt-10">
          <a href="https://github.com/Sarthakk404" target="_blank" rel="noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-sm transition-colors duration-300"
            style={{ color: 'var(--muted)' }}
            onMouseEnter={e => e.currentTarget.style.color='var(--gold)'}
            onMouseLeave={e => e.currentTarget.style.color='var(--muted)'}>
            More on GitHub
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
