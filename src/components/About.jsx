export default function About() {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Code block */}
          <div className="reveal order-2 lg:order-1">
            <div className="rounded-xl overflow-hidden"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
              {/* Window chrome */}
              <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: '1px solid var(--border)' }}>
                <div className="w-3 h-3 rounded-full" style={{ background: '#ef4444', opacity: 0.8 }}/>
                <div className="w-3 h-3 rounded-full" style={{ background: '#f5c542', opacity: 0.8 }}/>
                <div className="w-3 h-3 rounded-full" style={{ background: '#22c55e', opacity: 0.8 }}/>
                <span className="ml-3 font-mono text-xs" style={{ color: 'var(--muted)' }}>sarthak.py</span>
              </div>
              <pre className="p-6 font-mono text-sm overflow-x-auto leading-7"
                style={{ color: 'var(--ivory)' }}>
                <code>
                  <span style={{ color: '#a855f7' }}>class</span>
                  <span style={{ color: '#f5c542' }}> Sarthak</span>
                  <span style={{ color: 'var(--ivory)' }}>:</span>{'\n'}
                  {'  '}<span style={{ color: 'var(--muted)' }}>"""AI Backend Dev. Ships things."""</span>{'\n\n'}
                  {'  '}<span style={{ color: '#a855f7' }}>def</span>
                  <span style={{ color: '#f5c542' }}> __init__</span>
                  <span style={{ color: 'var(--ivory)' }}>(self):</span>{'\n'}
                  {'    '}{'self.'}<span style={{ color: '#22c55e' }}>status</span>
                  <span style={{ color: 'var(--ivory)' }}> = </span>
                  <span style={{ color: '#ec4899' }}>"probably debugging at 2am"</span>{'\n'}
                  {'    '}{'self.'}<span style={{ color: '#22c55e' }}>vibe</span>
                  <span style={{ color: 'var(--ivory)' }}> = </span>
                  <span style={{ color: '#ec4899' }}>"ships first, sleeps later"</span>{'\n'}
                  {'    '}{'self.'}<span style={{ color: '#22c55e' }}>focus</span>
                  <span style={{ color: 'var(--ivory)' }}> = </span>
                  <span style={{ color: '#ec4899' }}>"AI-native products"</span>{'\n'}
                  {'    '}{'self.'}<span style={{ color: '#22c55e' }}>coffee</span>
                  <span style={{ color: 'var(--ivory)' }}> = </span>
                  <span style={{ color: '#a855f7' }}>float</span>
                  <span style={{ color: 'var(--ivory)' }}>('inf')</span>{'\n\n'}
                  {'  '}<span style={{ color: '#a855f7' }}>def</span>
                  <span style={{ color: '#f5c542' }}> get_stack</span>
                  <span style={{ color: 'var(--ivory)' }}>(self):</span>{'\n'}
                  {'    '}<span style={{ color: '#a855f7' }}>return</span>
                  <span style={{ color: 'var(--ivory)' }}> {'{'}</span>{'\n'}
                  {'      '}<span style={{ color: '#ec4899' }}>"ai"</span>
                  <span style={{ color: 'var(--ivory)' }}>: [</span>
                  <span style={{ color: '#ec4899' }}>"Groq"</span>
                  <span style={{ color: 'var(--ivory)' }}>, </span>
                  <span style={{ color: '#ec4899' }}>"Gemini"</span>
                  <span style={{ color: 'var(--ivory)' }}>],</span>{'\n'}
                  {'      '}<span style={{ color: '#ec4899' }}>"api"</span>
                  <span style={{ color: 'var(--ivory)' }}>: </span>
                  <span style={{ color: '#ec4899' }}>"FastAPI"</span>
                  <span style={{ color: 'var(--ivory)' }}>,</span>{'\n'}
                  {'      '}<span style={{ color: '#ec4899' }}>"db"</span>
                  <span style={{ color: 'var(--ivory)' }}>: </span>
                  <span style={{ color: '#ec4899' }}>"PostgreSQL"</span>
                  <span style={{ color: 'var(--ivory)' }}>,</span>{'\n'}
                  {'    '}<span style={{ color: 'var(--ivory)' }}>{'}'}</span>{'\n'}
                </code>
              </pre>
            </div>
          </div>

          {/* Text */}
          <div className="reveal order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="font-mono text-sm" style={{ color: '#f5c542' }}>01.</span>
              <span className="font-syne text-sm uppercase tracking-widest" style={{ color: 'var(--muted)' }}>About</span>
            </div>
            <h2 className="font-syne font-bold text-4xl md:text-5xl mb-6 leading-tight" style={{ color: 'var(--ivory)' }}>
              I build the <span className="shimmer-gold">AI layer</span> that makes products feel like magic
            </h2>
            <div className="space-y-4 leading-relaxed" style={{ color: 'var(--ivory-dim)' }}>
              <p>
                Python backend developer with a sharp focus on AI-powered systems. I don't just wire up APIs —
                I architect intelligent pipelines that reason, scrape, analyze, and generate.
              </p>
              <p>
                Built and shipped 3 full-stack AI platforms end-to-end: a career platform with a 6-step LLM pipeline,
                a project planner powered by <span className="shimmer-gold">Groq LLaMA 3.3 70B</span>, and an
                AI code roaster with meme generation. All live, all real.
              </p>
              <p>
                Currently leveling up on Docker & containerized deployments.
                Looking to join a fast-moving AI/backend team where the problems are hard and the shipping is fast.
              </p>
            </div>
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-10 pt-8" style={{ borderTop: '1px solid var(--border)' }}>
              {[
                { n: '3', l: 'Live AI Products' },
                { n: '6+', l: 'APIs Integrated' },
                { n: '2am', l: 'Usual Commit Time' },
              ].map(({ n, l }) => (
                <div key={l}>
                  <div className="font-syne font-bold text-2xl shimmer-gold">{n}</div>
                  <div className="font-mono text-xs mt-1 leading-tight" style={{ color: 'var(--muted)' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
