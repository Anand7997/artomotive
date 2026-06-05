export default function Footer() {
  const cols = [
    { title: 'Collection', links: ['Porsche', 'Ferrari', 'Lamborghini', 'McLaren', 'BMW', 'All Cars'] },
    { title: 'Custom', links: ['How It Works', 'Materials', 'Sizing Guide', 'Shipping', 'FAQ'] },
    { title: 'Company', links: ['About', 'Contact', 'Instagram', 'Press', 'Affiliates'] },
  ]

  return (
    <footer className="bg-bg-dark px-8 lg:px-12 py-16"
      style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          <div>
            <div style={{ fontSize: '11px', letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.2)', marginBottom: '16px' }}>
              Artomotive
            </div>
            <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.18)', lineHeight: 1.7, maxWidth: '160px' }}>
              Precision laser-cut metal art for automotive enthusiasts.
            </p>
          </div>
          {cols.map(col => (
            <div key={col.title}>
              <div style={{ fontSize: '8px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.2)', marginBottom: '16px' }}>
                {col.title}
              </div>
              <ul className="space-y-3">
                {col.links.map(link => (
                  <li key={link}>
                    <a href="#" className="transition-colors duration-300 hover:text-accent"
                      style={{ fontSize: '11px', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.04em' }}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.15)', letterSpacing: '0.04em' }}>
            © 2026 Artomotive. Precision metal art for automotive enthusiasts.
          </p>
          <div className="flex items-center gap-6">
            {['Instagram', 'Pinterest', 'TikTok'].map(s => (
              <a key={s} href="#" className="transition-colors duration-300 hover:text-accent"
                style={{ fontSize: '9px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.15)' }}>
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
