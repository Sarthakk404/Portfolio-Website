import { useState, useEffect } from 'react'

const projects = [
  {
    id: 1,
    name: 'PrimoFlux',
    tag: 'AI Career Platform',
    tech: ['FastAPI', 'Groq LLaMA 3.3', 'Gemini API'],
    color: '#f5c542',
    github: 'https://github.com/Sarthakk404/PrimoFlux-AI-Powered-Career-Acceleration-Platform',
    live: 'https://primo-flux-ai-powered-career-accele.vercel.app',
    num: '01',
  },
  {
    id: 2,
    name: 'DevCraft',
    tag: 'AI Project Planner',
    tech: ['FastAPI', 'Groq LLaMA 3.3', 'React'],
    color: '#a855f7',
    github: 'https://github.com/Sarthakk404/DevCraft-AI-Powered-Project-Idea-Generator-Development-Planner',
    live: 'https://dev-craft-ai-powered-project-idea-g.vercel.app',
    num: '02',
  },
  {
    id: 3,
    name: 'CodesTrial',
    tag: 'AI Code Roaster',
    tech: ['FastAPI', 'Groq LLaMA 3.3', 'React'],
    color: '#ec4899',
    github: 'https://github.com/Sarthakk404/CodesTrial-AI-Powered-Code-Roasting',
    live: 'https://codes-trial.vercel.app',
    num: '03',
  },
]

async function fetchOGImage(url) {
  try {
    const res = await fetch(`https://api.microlink.io?url=${encodeURIComponent(url)}&palette=true`)
    const data = await res.json()
    if (data.status === 'success') {
      return {
        image: data.data.image?.url || null,
        title: data.data.title || '',
        description: data.data.description || '',
        domain: data.data.domain?.registeredDomain || '',
      }
    }
  } catch {}
  return { image: null, title: '', description: '', domain: '' }
}

function ProjectCard({ project }) {
  const [meta, setMeta] = useState({ image: null, title: '', description: '', domain: '' })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchOGImage(project.live).then(m => {
      setMeta(m)
      setLoading(false)
    })
  }, [project.live])

  return (
    <a href={project.live} target="_blank" rel="noreferrer"
      className="group relative block rounded-2xl overflow-hidden aspect-[4/3] hover-lift"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
      }}>
      {loading ? (
        <div className="absolute inset-0 flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${project.color}20, var(--surface))` }}>
        <span className="font-mono text-sm animate-pulse" style={{ color: project.color }}>Loading...</span>
      </div>
      ) : meta.image ? (
        <img src={meta.image} alt={project.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"/>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${project.color}15, var(--surface))` }}>
          <span className="font-syne text-3xl font-bold" style={{ color: project.color }}>{project.name}</span>
        </div>
      )}
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>
      
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
        <div className="font-mono text-xs mb-1" style={{ color: project.color }}>{project.num}</div>
        <h3 className="font-syne font-bold text-lg mb-1" style={{ color: 'var(--ivory)' }}>{project.name}</h3>
        <p className="text-xs mb-2" style={{ color: 'var(--ivory-dim)' }}>{project.tag}</p>
        <div className="flex flex-wrap gap-1">
          {project.tech.map(t => (
            <span key={t} className="font-mono text-xs px-2 py-0.5 rounded"
              style={{ background: `${project.color}20`, color: project.color }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </a>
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
