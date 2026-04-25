import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { HelmetProvider, Helmet } from 'react-helmet-async'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import ProjectPage from './components/ProjectPage'
import Contact from './components/Contact'
import Footer from './components/Footer'

const projects = [
  { id: 'primoflux', name: 'PrimoFlux', tag: 'AI Career Platform', color: '#f5c542', live: 'https://primo-flux-ai-powered-career-accele.vercel.app', description: 'AI-powered career acceleration platform built with FastAPI, Groq LLaMA 3.3, and Gemini API.' },
  { id: 'devcraft', name: 'DevCraft', tag: 'AI Project Planner', color: '#a855f7', live: 'https://dev-craft-ai-powered-project-idea-g.vercel.app', description: 'AI-powered project idea generator and development planner.' },
  { id: 'codestrial', name: 'CodesTrial', tag: 'AI Code Roaster', color: '#ec4899', live: 'https://codes-trial.vercel.app', description: 'AI-powered code roasting tool that critiques your code.' },
]

export default function App() {
  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    document.querySelectorAll('.reveal').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <HelmetProvider>
      <BrowserRouter>
        <div className="page-bg grain min-h-screen relative">
          <Nav />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Contact />
          </main>
          <Footer />
          <Routes>
            {projects.map(p => (
              <Route key={p.id} path={`/${p.id}`} element={<ProjectPage project={p} />} />
            ))}
            <Route path="/" element={null} />
          </Routes>
        </div>
      </BrowserRouter>
    </HelmetProvider>
  )
}
