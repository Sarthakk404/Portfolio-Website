import { useEffect, useRef } from 'react'

const bars = [
  { name: 'Python', level: 90, color: '#d4af37' },
  { name: 'FastAPI', level: 88, color: '#e8c547' },
  { name: 'Groq LLaMA 3.3', level: 84, color: '#d4af37' },
  { name: 'Gemini API', level: 80, color: '#4a7fa8' },
  { name: 'PostgreSQL', level: 78, color: '#c5bda6' },
  { name: 'SQLAlchemy', level: 76, color: '#d4af37' },
  { name: 'React', level: 70, color: '#e8c547' },
  { name: 'JWT Auth', level: 80, color: '#4a7fa8' },
  { name: 'Pydantic', level: 82, color: '#d4af37' },
]

const cats = [
  {
    icon: '⚡', title: 'AI / LLM', color: '#d4af37',
    items: ['Groq LLaMA 3.3 70B', 'Gemini API', 'Prompt Engineering', 'LLM Integration', 'RAG', 'LangChain', 'LlamaIndex'],
  },
  {
    icon: '🔩', title: 'Backend', color: '#e8c547',
    items: ['FastAPI', 'SQLAlchemy', 'Pydantic', 'REST APIs', 'JWT Auth', 'PostgreSQL', 'SQLite'],
  },
  {
    icon: '🎨', title: 'Frontend & Tools', color: '#4a7fa8',
    items: ['React', 'TailwindCSS', 'Vite', 'Git', 'Python', 'Java'],
  },
]

function Bar({ name, level, color, index }) {
  const fillRef = useRef(null)
  const done = useRef(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !done.current) {
        done.current = true
        if (fillRef.current) fillRef.current.style.width = level + '%'
      }
    }, { threshold: 0.5 })
    if (fillRef.current) io.observe(fillRef.current.parentElement)
    return () => io.disconnect()
  }, [level])

  return (
    <div>
      <div className="flex justify-between items-center mb-1.5">
        <span className="font-mono text-sm" style={{ color: 'var(--ivory)' }}>{name}</span>
        <span className="font-mono text-xs" style={{ color }}>{level}%</span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.04)' }}>
        <div ref={fillRef} className="h-full rounded-full transition-all duration-1200 ease-out"
          style={{
            width: '0%',
            background: `linear-gradient(90deg, ${color}80, ${color})`,
            boxShadow: `0 0 6px ${color}50`,
            transitionDelay: `${index * 60}ms`,
          }}/>
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-32 px-6"
      style={{ background: 'linear-gradient(to bottom, transparent, rgba(20,20,20,0.4), transparent)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="reveal text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="font-mono text-sm" style={{ color: 'var(--gold)' }}>02.</span>
            <span className="font-syne text-sm uppercase tracking-widest" style={{ color: 'var(--muted)' }}>Tech Stack</span>
          </div>
          <h2 className="font-syne font-bold text-4xl md:text-5xl" style={{ color: 'var(--ivory)' }}>
            Tools I <span style={{ color: 'var(--gold)' }}>actually use</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <div className="reveal space-y-5 stagger">
            {bars.map((b, i) => <Bar key={b.name} {...b} index={i}/>)}
          </div>
          <div className="reveal space-y-4 stagger">
            {cats.map(({ icon, title, color, items }) => (
              <div key={title} className="card-base p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg"
                    style={{ background: `${color}10`, border: `1px solid ${color}25` }}>
                    {icon}
                  </div>
                  <h3 className="font-syne font-semibold" style={{ color: 'var(--ivory)' }}>{title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map(it => (
                    <span key={it} className="font-mono text-xs px-2.5 py-1 rounded-md transition-all duration-250 hover:scale-105"
                      style={{ background: `${color}0d`, border: `1px solid ${color}22`, color: `${color}dd` }}>
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            ))}
            <div className="p-5 rounded-xl"
              style={{ border: '1px dashed rgba(212,175,55,0.25)', background: 'rgba(212,175,55,0.03)' }}>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--gold)' }}/>
                <span className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--gold)' }}>Level Up Queue</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {['RAG', 'LangChain', 'LlamaIndex', 'Vector DBs', 'Embedding Models'].map(it => (
                  <span key={it} className="font-mono text-xs px-2.5 py-1 rounded-md"
                    style={{ background: 'rgba(212,175,55,0.06)', border: '1px solid rgba(212,175,55,0.18)', color: 'var(--gold-dim)' }}>
                    {it}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
