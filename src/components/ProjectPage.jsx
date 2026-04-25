import { Helmet } from 'react-helmet-async'

export default function ProjectPage({ project }) {
  return (
    <>
      <Helmet>
        <title>{project.name} — {project.tag}</title>
        <meta property="og:title" content={`${project.name} — ${project.tag}`} />
        <meta property="og:description" content={project.description} />
        <meta property="og:image" content={`/og-${project.id}.png`} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://sarthaksaluja.com/${project.id}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${project.name} — ${project.tag}`} />
        <meta name="twitter:description" content={project.description} />
        <meta name="twitter:image" content={`/og-${project.id}.png`} />
      </Helmet>
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg)', paddingTop: '80px' }}>
        <div className="text-center">
          <h1 className="font-syne font-bold text-5xl mb-4" style={{ color: project.color }}>{project.name}</h1>
          <p className="font-mono text-lg mb-8" style={{ color: 'var(--muted)' }}>{project.tag}</p>
          <div className="flex gap-4 justify-center">
            <a href={project.live} target="_blank" rel="noreferrer"
              className="px-6 py-3 rounded-lg font-syne font-semibold"
              style={{ background: project.color, color: '#000' }}>
              View Live
            </a>
            <a href="/" className="px-6 py-3 rounded-lg font-syne font-semibold" style={{ border: '1px solid var(--border)', color: 'var(--ivory)' }}>
              Back to Home
            </a>
          </div>
        </div>
      </div>
    </>
  )
}