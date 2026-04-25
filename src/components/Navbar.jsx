import { useState, useEffect } from 'react'

const links = ['About', 'Skills', 'Projects', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const secs = links.map(l => document.getElementById(l.toLowerCase()))
      for (let i = secs.length - 1; i >= 0; i--) {
        if (secs[i] && window.scrollY >= secs[i].offsetTop - 120) {
          setActive(links[i].toLowerCase())
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass-nav py-3' : 'py-6'}`}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="group flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--accent)] to-[var(--accent2)] flex items-center justify-center text-black font-bold text-sm font-mono group-hover:scale-110 transition-transform duration-300">
            SS
          </div>
          <span className="font-display font-700 text-sm tracking-widest text-[var(--muted)] group-hover:text-[var(--text)] transition-colors duration-300 hidden sm:block" style={{fontFamily: 'Syne, sans-serif', fontWeight: 700}}>
            SARTHAK
          </span>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <button
              key={l}
              onClick={() => scrollTo(l.toLowerCase())}
              className={`nav-link text-sm font-medium transition-colors duration-300 ${active === l.toLowerCase() ? 'text-[var(--accent)] active' : 'text-[var(--muted)] hover:text-[var(--text)]'}`}
              style={{fontFamily: 'JetBrains Mono, monospace', fontSize: '0.8rem'}}
            >
              {l}
            </button>
          ))}
          <a
            href="https://github.com/Sarthakk404"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-lg border border-[var(--border)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-300 text-xs font-mono"
          >
            GitHub ↗
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden w-8 h-8 flex flex-col justify-center gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`block h-0.5 bg-[var(--text)] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block h-0.5 bg-[var(--text)] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 bg-[var(--text)] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-500 overflow-hidden ${menuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="glass-nav px-6 py-4 flex flex-col gap-4 border-t border-[var(--border)]">
          {links.map(l => (
            <button key={l} onClick={() => scrollTo(l.toLowerCase())} className="text-left text-[var(--muted)] hover:text-[var(--accent)] transition-colors font-mono text-sm">
              {l}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
