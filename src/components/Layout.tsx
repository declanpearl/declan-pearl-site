import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { profile } from '../data/profile'

export const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/academics', label: 'Academics' },
  { to: '/technology', label: 'Technology & Cyber' },
  { to: '/creative', label: 'Creative Media' },
  { to: '/projects', label: 'Projects' },
  { to: '/research', label: 'Research' },
  { to: '/leadership', label: 'Leadership' },
  { to: '/awards', label: 'Awards' },
  { to: '/experience', label: 'Experience' },
  { to: '/contact', label: 'Contact' },
]

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <header className="nav">
        <div className="nav-inner">
          <Link to="/" className="brand" aria-label="Declan Pearl — home">
            <span className="brand-mark">DP</span>
            <span className="brand-name">{profile.name}</span>
          </Link>
          <nav className="nav-links" aria-label="Primary">
            {navItems.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <button className="nav-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>
      {open && (
        <nav className="mobile-menu" aria-label="Mobile">
          {navItems.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>
              {n.label}
            </NavLink>
          ))}
        </nav>
      )}
      <main id="main" key={pathname} className="page-enter">
        <Outlet />
      </main>
      <footer className="footer">
        <div className="wrap footer-inner">
          <div>
            <strong>{profile.name}</strong>
            <p className="muted">{profile.school} · Class of {profile.gradYear}</p>
            <p className="muted small">{profile.location}</p>
          </div>
          <div className="footer-links">
            {navItems.slice(1).map((n) => (
              <Link key={n.to} to={n.to}>{n.label}</Link>
            ))}
          </div>
        </div>
        <div className="wrap footer-bottom muted small">© {new Date().getFullYear()} Declan Pearl. Student portfolio.</div>
      </footer>
    </>
  )
}
