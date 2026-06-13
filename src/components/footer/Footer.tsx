import AutorqLogo from '@/components/brand/AutorqLogo'

export default function Footer() {
  const cols = [
    { title: 'Collection', links: ['Wall Art', 'Key Stands', 'Pen Stands', 'Clocks', 'Cycle Stands', 'Helmet Stands'] },
    { title: 'Custom', links: ['How It Works', 'Materials', 'Sizes', 'Personal Text', 'FAQ'] },
    { title: 'Company', links: ['About', 'Contact', 'Instagram', 'Press', 'Affiliates'] },
  ]

  return (
    <footer
      className="bg-bg-dark px-8 lg:px-12 py-16"
      style={{ borderTop: '1px solid var(--line-soft)' }}
    >
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          <div>
            <div style={{ marginBottom: '16px' }}>
              <AutorqLogo />
            </div>
            <p style={{ fontSize: '15px', color: 'rgba(var(--muted-rgb),0.72)', lineHeight: 1.6, maxWidth: '270px' }}>
              Precision laser-cut metal products for walls, desks, doors, bikes, helmets, and custom ideas.
            </p>
          </div>

          {cols.map(col => (
            <div key={col.title}>
              <div style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(var(--accent-rgb),0.76)', marginBottom: '16px' }}>
                {col.title}
              </div>
              <ul className="space-y-3">
                {col.links.map(link => (
                  <li key={link}>
                    <a
                      href="#"
                      className="transition-colors duration-300 hover:text-accent"
                      style={{ fontSize: '15px', color: 'rgba(var(--muted-rgb),0.72)', letterSpacing: 0 }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="flex flex-col lg:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: '1px solid var(--line-soft)' }}
        >
          <p style={{ fontSize: '13px', color: 'rgba(var(--muted-rgb),0.66)', letterSpacing: 0 }}>
            (c) 2026 AUTORQ. Custom precision metalworks for everyday spaces.
          </p>
          <div className="flex items-center gap-6">
            {['Instagram', 'Pinterest', 'TikTok'].map(social => (
              <a
                key={social}
                href="#"
                className="transition-colors duration-300 hover:text-accent"
                style={{ fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(var(--muted-rgb),0.66)' }}
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
