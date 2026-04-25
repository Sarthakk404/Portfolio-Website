import { useState } from 'react'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const email = 'sarthak.index@gmail.com'

  const copy = () => {
    navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <section id="contact" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-48 pointer-events-none blur-3xl"
        style={{ background: 'radial-gradient(ellipse, rgba(212,175,55,0.06), transparent)' }}/>

      <div className="max-w-3xl mx-auto text-center">
        <div className="reveal">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="font-mono text-sm" style={{ color: 'var(--gold)' }}>04.</span>
            <span className="font-syne text-sm uppercase tracking-widest" style={{ color: 'var(--muted)' }}>Contact</span>
          </div>

          <h2 className="font-syne font-bold leading-tight mb-5" style={{ color: 'var(--ivory)' }}>
            <span className="text-5xl md:text-7xl block">Let's build</span>
            <span className="text-4xl md:text-5xl block" style={{ color: 'var(--gold)' }}>something that ships.</span>
          </h2>

          <p className="text-lg leading-relaxed max-w-lg mx-auto mb-12" style={{ color: 'var(--ivory-dim)' }}>
            Open to startup roles, freelance AI projects, and hard backend problems.
            If you're building something ambitious — I'm in.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <button onClick={copy}
              className="flex items-center gap-3 px-7 py-3.5 rounded-xl font-mono text-sm transition-all duration-300"
              style={{
                background: 'var(--surface)',
                border: `1px solid ${copied ? 'rgba(46,204,113,0.4)' : 'var(--border2)'}`,
                color: copied ? '#2ecc71' : 'var(--ivory)',
              }}>
              <span style={{ color: copied ? '#2ecc71' : 'var(--gold)' }}>✉</span>
              {copied ? '✓ Copied!' : email}
            </button>

            <a href="https://www.linkedin.com/in/sarthak-saluja-47924a275/" target="_blank" rel="noreferrer"
              className="flex items-center gap-3 px-7 py-3.5 rounded-xl font-syne font-semibold text-sm transition-all duration-300"
              style={{ background: 'var(--gold)', color: 'var(--bg)' }}
              onMouseEnter={e => e.currentTarget.style.background='var(--gold-bright)'}
              onMouseLeave={e => e.currentTarget.style.background='var(--gold)'}>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              LinkedIn
            </a>
          </div>

          <div className="flex items-center justify-center gap-6">
            <a href="https://github.com/Sarthakk404" target="_blank" rel="noreferrer"
              className="flex items-center gap-2 font-mono text-sm transition-colors duration-300"
              style={{ color: 'var(--muted)' }}
              onMouseEnter={e => e.currentTarget.style.color='var(--gold)'}
              onMouseLeave={e => e.currentTarget.style.color='var(--muted)'}>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
