const links = [
  { href: '#offres', label: 'Offres' },
  { href: '#ia', label: 'IA' },
  { href: '#parcours', label: 'Parcours' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  return (
    <header>
      <div className="w">
        <b>Julian Sabourdy</b>
        <nav>
          {links.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <a className="btn" href="#contact" style={{ padding: '9px 18px', fontSize: 15 }}>Me contacter</a>
      </div>
    </header>
  )
}
