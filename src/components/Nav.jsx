import { useState, useEffect } from 'react'

const links = ['About','Skills','Projects','Contact']

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const go = id => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass-nav py-3' : 'py-5'}`}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="font-syne font-bold text-lg tracking-tight">
          <span style={{ color: 'var(--gold)' }}>S</span>
          <span style={{ color: 'var(--ivory)' }}>arthak</span>
          <span className="animate-blink" style={{ color: 'var(--gold)' }}>_</span>
        </div>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <button key={l} onClick={() => go(l)}
              className="font-mono text-sm relative group transition-colors duration-300"
              style={{ color: 'var(--muted)' }}
              onMouseEnter={e => e.target.style.color='var(--gold)'}
              onMouseLeave={e => e.target.style.color='var(--muted)'}>
              {l}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px group-hover:w-full transition-all duration-300"
                style={{ background: 'var(--gold)' }} />
            </button>
          ))}
          <a href="https://github.com/Sarthakk404" target="_blank" rel="noreferrer"
            className="font-mono text-xs px-4 py-2 rounded transition-all duration-300"
            style={{ border: '1px solid var(--gold-dim)', color: 'var(--gold)' }}
            onMouseEnter={e => { e.currentTarget.style.background='var(--gold)'; e.currentTarget.style.color='var(--bg)' }}
            onMouseLeave={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='var(--gold)' }}>
            GitHub →
          </a>
        </div>

        {/* Hamburger */}
        <button className="md:hidden flex flex-col gap-1.5 p-2" onClick={() => setOpen(!open)}>
          {[0,1,2].map(i => (
            <span key={i} className="w-5 h-0.5 transition-all duration-300 block"
              style={{
                background: 'var(--gold)',
                transform: open && i===0 ? 'rotate(45deg) translate(3px,3px)' : open && i===2 ? 'rotate(-45deg) translate(3px,-3px)' : '',
                opacity: open && i===1 ? 0 : 1,
              }} />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${open ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="glass-nav px-6 py-4 flex flex-col gap-3">
          {links.map(l => (
            <button key={l} onClick={() => go(l)}
              className="font-mono text-sm text-left transition-colors"
              style={{ color: 'var(--muted)' }}>
              {l}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
