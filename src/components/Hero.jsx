import { useEffect, useRef, useState } from 'react'

const roles = [
  'AI Backend Developer',
  'Groq LLaMA 3.3 Engineer',
  'Gemini API Builder',
  'FastAPI Architect',
  'Ships AI Products',
]

/* ─── Avatar Image - Replace URL with your Luffy/Nagi image ─── */
const AVATAR_URL = "/luffy-gear-5.mp4"

function AnimeAvatar() {
  return (
    <div className="relative w-full h-full overflow-hidden rounded-full">
      <video 
        src={AVATAR_URL}
        autoPlay
        loop
        muted
        playsInline
        className="w-[100%] h-[100%] object-cover absolute"
        style={{ 
          objectPosition: '55% 45%',
          clipPath: 'circle(50% at 50% 50%)',
        }}
      />
      <div className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(245,197,66,0.2) 0%, rgba(168,85,247,0.15) 50%, rgba(236,72,153,0.1) 100%)',
          boxShadow: 'inset 0 0 60px rgba(0,0,0,0.4), inset 0 -20px 40px rgba(245,197,66,0.1)',
        }}
      />
      <div className="absolute top-0 left-1/4 w-1/2 h-1/3 rounded-full pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, rgba(255,255,255,0.15), transparent)',
          filter: 'blur(8px)',
        }}
      />
    </div>
  )
}

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)
  const wrapRef = useRef(null)

  useEffect(() => {
    const target = roles[roleIdx]
    let t
    if (typing) {
      if (displayed.length < target.length) {
        t = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 58)
      } else {
        t = setTimeout(() => setTyping(false), 1900)
      }
    } else {
      if (displayed.length > 0) {
        t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 26)
      } else {
        setRoleIdx(i => (i + 1) % roles.length)
        setTyping(true)
      }
    }
    return () => clearTimeout(t)
  }, [displayed, typing, roleIdx])

  useEffect(() => {
    const onScroll = () => {
      if (!wrapRef.current) return
      const s = window.scrollY
      const scale = 1 + s * 0.00022
      const opacity = Math.max(0, 1 - s * 0.0017)
      wrapRef.current.style.transform = `scale(${Math.min(scale, 1.18)})`
      wrapRef.current.style.opacity = opacity
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Subtle dot grid */}
      <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.04 }}>
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#f5c542"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)"/>
        </svg>
      </div>

      {/* Ambient glows */}
      <div className="absolute top-1/4 left-1/8 w-72 h-72 rounded-full blur-3xl animate-pulse-gold pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(245,197,66,0.12), transparent)' }}/>
      <div className="absolute bottom-1/4 right-1/8 w-80 h-80 rounded-full blur-3xl animate-pulse-emerald pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.1), transparent)', animationDelay: '2s' }}/>

      {/* ZOOM WRAPPER */}
      <div ref={wrapRef} className="hero-zoom-wrap relative z-10 w-full max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* LEFT: Text */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-8 text-xs font-mono"
              style={{
                background: 'rgba(245,197,66,0.08)',
                border: '1px solid rgba(245,197,66,0.2)',
                color: 'var(--ivory-dim)',
                animation: 'slide-up 0.6s ease both',
              }}>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'linear-gradient(90deg, #f5c542, #a855f7)' }}/>
              Available · Let's build something
            </div>

            <h1 className="font-syne font-bold mb-4"
              style={{ animation: 'slide-up 0.65s 0.08s ease both' }}>
              <span className="block text-5xl md:text-[4.5rem] leading-none tracking-tight" style={{ color: 'var(--ivory)' }}>
                Sarthak
              </span>
              <span className="block text-5xl md:text-[4.5rem] leading-none tracking-tight shimmer-gold">
                Saluja
              </span>
            </h1>

            <div className="flex items-center gap-2 mb-6 h-8"
              style={{ animation: 'slide-up 0.65s 0.16s ease both' }}>
              <span className="font-mono text-sm" style={{ color: '#b8962e' }}>$&nbsp;</span>
              <span className="font-mono text-base md:text-lg" style={{ color: '#f5c542' }}>{displayed}</span>
              <span className="font-mono text-lg animate-blink" style={{ color: '#f5c542' }}>|</span>
            </div>

            <p className="text-lg leading-relaxed mb-10 max-w-md"
              style={{ color: 'var(--ivory-dim)', animation: 'slide-up 0.65s 0.24s ease both' }}>
              Building AI backends that actually ship — FastAPI, Groq LLaMA 3.3 & Gemini API.
              3 live products. The code is never done, only deployed.
            </p>

            <div className="flex flex-wrap gap-3" style={{ animation: 'slide-up 0.65s 0.32s ease both' }}>
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="group px-6 py-3 font-syne font-semibold text-sm rounded-lg transition-all duration-300"
                style={{ background: 'linear-gradient(90deg, #f5c542, #a855f7)', color: '#09090b' }}
                onMouseEnter={e => e.currentTarget.style.opacity='0.9'}
                onMouseLeave={e => e.currentTarget.style.opacity='1'}>
                View Projects →
              </button>
              <a href="https://www.linkedin.com/in/sarthak-saluja-47924a275/" target="_blank" rel="noreferrer"
                className="px-6 py-3 font-syne font-semibold text-sm rounded-lg transition-all duration-300"
                style={{ border: '1px solid var(--border2)', color: 'var(--ivory-dim)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor='#f5c542'; e.currentTarget.style.color='#f5c542' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border2)'; e.currentTarget.style.color='var(--ivory-dim)' }}>
                LinkedIn
              </a>
              <a href="https://github.com/Sarthakk404" target="_blank" rel="noreferrer"
                className="px-6 py-3 font-syne font-semibold text-sm rounded-lg transition-all duration-300"
                style={{ border: '1px solid var(--border2)', color: 'var(--ivory-dim)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor='#a855f7'; e.currentTarget.style.color='#a855f7' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border2)'; e.currentTarget.style.color='var(--ivory-dim)' }}>
                GitHub
              </a>
            </div>
          </div>

          {/* RIGHT: Avatar */}
          <div className="flex items-center justify-center" style={{ animation: 'fade-in 0.9s 0.3s ease both' }}>
            <div className="relative w-64 h-64 md:w-[300px] md:h-[300px] animate-float">
              <div className="absolute inset-0 animate-spin-slow">
                <svg viewBox="0 0 300 300" fill="none" className="w-full h-full">
                  <circle cx="150" cy="150" r="146"
                    stroke="url(#ring-gradient)" strokeWidth="1.5"
                    strokeDasharray="8 12" opacity="0.5"/>
                  <defs>
                    <linearGradient id="ring-gradient" x1="0" y1="0" x2="300" y2="300">
                      <stop offset="0%" stopColor="#ffffff"/>
                      <stop offset="50%" stopColor="#ffffff"/>
                      <stop offset="100%" stopColor="#ffffff"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div className="absolute inset-8 animate-spin-rev">
                <svg viewBox="0 0 220 220" fill="none" className="w-full h-full">
                  <circle cx="110" cy="110" r="106"
                    stroke="#ffffff" strokeWidth="0.5"
                    strokeDasharray="4 8" opacity="0.3"/>
                </svg>
              </div>
              <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: '10s' }}>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 w-3 h-3 rounded-full"
                  style={{ background: '#f5c542', boxShadow: '0 0 15px #f5c542' }}/>
              </div>
              <div className="absolute inset-0 animate-spin-rev" style={{ animationDuration: '7s' }}>
                <div className="absolute bottom-0 right-1/4 w-2 h-2 rounded-full"
                  style={{ background: '#a855f7', boxShadow: '0 0 12px #a855f7' }}/>
              </div>
              <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: '12s' }}>
                <div className="absolute top-1/4 right-0 w-2.5 h-2.5 rounded-full"
                  style={{ background: '#ec4899', boxShadow: '0 0 12px #ec4899' }}/>
              </div>
              <div className="absolute inset-10 rounded-full animate-pulse-gold pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.2), transparent 70%)' }}/>
              <div className="absolute inset-8 rounded-full overflow-hidden"
                style={{
                  background: '#0d0d10',
                  border: '2px solid #ffffff',
                  boxShadow: '0 0 40px rgba(255,255,255,0.3), 0 0 80px rgba(255,255,255,0.15), inset 0 0 30px rgba(255,255,255,0.1)',
                }}>
                <AnimeAvatar />
              </div>
              {[
                { label: 'FastAPI', angle: 30, color: '#f5c542' },
                { label: 'Groq', angle: 158, color: '#a855f7' },
                { label: 'Gemini', angle: 262, color: '#ec4899' },
              ].map(({ label, angle, color }) => {
                const r = angle * Math.PI / 180
                const x = 50 + Math.cos(r) * 47
                const y = 50 + Math.sin(r) * 47
                return (
                  <div key={label}
                    className="absolute font-mono text-xs px-2 py-1 rounded pointer-events-none"
                    style={{
                      left: `${x}%`, top: `${y}%`,
                      transform: 'translate(-50%,-50%)',
                      color,
                      background: `${color}15`,
                      border: `1px solid ${color}40`,
                      fontSize: '0.65rem',
                      fontWeight: 600,
                    }}>
                    {label}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 font-mono text-xs pointer-events-none"
        style={{ color: 'var(--muted)', animation: 'fade-in 1s 1.2s ease both' }}>
        <span>scroll</span>
        <div className="w-px h-10 animate-pulse" style={{ background: 'linear-gradient(to bottom, var(--muted), transparent)' }}/>
      </div>
    </section>
  )
}