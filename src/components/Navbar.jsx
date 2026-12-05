
import { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const links = [
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Tools', '#tools'],
  ['Notes', '#thoughts'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <header className="site-header">
      <nav className="nav-shell">
        <a className="brand" href="#home" aria-label="Abul Hasan home">
          <span className="brand-mark">AH</span>
          <span>ABUL HASAN<span className="brand-dot">.</span></span>
        </a>

        <div className="desktop-nav">
          {links.map(([label, href]) => (
            <a key={label} href={href}>{label}</a>
          ))}
        </div>

        <a className="nav-cta" href="#contact">
          LET'S TALK <ArrowUpRight size={14} />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="mobile-nav" id="mobile-navigation">
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}>
            Contact
          </a>
        </div>
      )}
    </header>
  )
}
