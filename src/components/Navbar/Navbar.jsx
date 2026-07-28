import { useState } from 'react'
import { navLinks } from '../../data/portfolioData'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import './Navbar.css'

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const activeId = useScrollSpy(navLinks.map((link) => link.id))

  const handleNavigate = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <button
        className="navbar__mobile-toggle"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className={`navbar__burger ${open ? 'navbar__burger--open' : ''}`} />
      </button>

      <nav className={`navbar ${open ? 'navbar--open' : ''}`} aria-label="Primary">
        <div className="navbar__brand mono">~/portfolio</div>

        <ul className="navbar__links">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                className={`navbar__link mono ${activeId === link.id ? 'navbar__link--active' : ''}`}
                onClick={() => handleNavigate(link.id)}
              >
                <span className="navbar__dot" aria-hidden="true" />
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <button className="navbar__theme mono" onClick={onToggleTheme}>
          {theme === 'dark' ? '☀ light mode' : '● dark mode'}
        </button>
      </nav>
    </>
  )
}
