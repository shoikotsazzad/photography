import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const navLinks = [
    { label: 'HOME', path: '/' },
    { label: 'ABOUT ME', path: '/about' },
    { label: 'CONTACT ME', path: '/contact' },
  ]

  return (
    <nav
      className="w-full relative m-nav"
      style={{ backgroundColor: '#F5F0E8', padding: '18px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
    >
      {/* Logo */}
      <Link
        to="/"
        style={{ fontFamily: '"Dancing Script", cursive', color: '#8B7A30', fontSize: '1.6rem', fontWeight: 600, lineHeight: 1, textDecoration: 'none' }}
      >
        Tanvir Rahman photography
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center" style={{ gap: '6px' }}>
        {navLinks.map((link, i) => (
          <span key={link.path} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Link
              to={link.path}
              style={{
                fontFamily: 'Lato, sans-serif',
                fontSize: '11px',
                letterSpacing: '0.12em',
                fontWeight: 400,
                color: '#2B2118',
                textDecoration: 'none',
              }}
            >
              {link.label}
            </Link>
            {i < navLinks.length - 1 && (
              <span style={{ color: '#8B7A30', fontSize: '11px' }}>/</span>
            )}
            {i === navLinks.length - 1 && (
              <span
                style={{
                  display: 'block',
                  width: '50px',
                  height: '3px',
                  borderBottom: '2px solid #8B7A30',
                  transform: 'rotate(-4deg) translateY(-6px)',
                  marginLeft: '4px',
                }}
              />
            )}
          </span>
        ))}
      </div>

      {/* Mobile hamburger */}
      <button
        className="md:hidden flex flex-col"
        style={{ gap: '5px', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span style={{ display: 'block', width: '24px', height: '2px', backgroundColor: '#2B2118' }}></span>
        <span style={{ display: 'block', width: '24px', height: '2px', backgroundColor: '#2B2118' }}></span>
        <span style={{ display: 'block', width: '24px', height: '2px', backgroundColor: '#2B2118' }}></span>
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="absolute top-full left-0 right-0 md:hidden flex flex-col items-center"
          style={{ backgroundColor: '#F5F0E8', borderBottom: '1px solid #D4C5A9', padding: '24px 0', gap: '20px', zIndex: 50 }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              style={{ fontFamily: 'Lato, sans-serif', fontSize: '11px', letterSpacing: '0.12em', color: '#2B2118', textDecoration: 'none' }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
