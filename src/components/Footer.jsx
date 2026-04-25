export default function Footer() {
  return (
    <footer className="py-7 px-6" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="font-syne font-bold text-sm">
          <span style={{ color: 'var(--gold)' }}>S</span>
          <span style={{ color: 'var(--ivory-dim)' }}>arthak</span>
          <span className="animate-blink" style={{ color: 'var(--gold)' }}>_</span>
        </div>
        <div className="font-mono text-xs" style={{ color: 'var(--muted)' }}>
          Built with React + Tailwind · Shipped, not perfected
        </div>
        <div className="font-mono text-xs" style={{ color: 'var(--muted)' }}>© 2025</div>
      </div>
    </footer>
  )
}
