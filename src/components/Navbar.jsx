import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Navbar.css'

const links = [
  { label: 'Home', href: '#hero' },
  { label: 'Menu', href: '#menu' },
  { label: 'Reservations', href: '#reservations' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#hero')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href) => {
    setActive(href)
    setOpen(false)
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }, 150)
  }

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <div className="nav-container">
        {/* Logo */}
        <button className="nav-logo" onClick={() => handleNav('#hero')}>
          <span className="logo-script">Jadoo</span>
          <span className="logo-tagline">Cafe</span>
        </button>

        {/* Desktop links */}
        <ul className="nav-links">
          {links.map(l => (
            <li key={l.href}>
              <button
                className={`nav-link ${active === l.href ? 'active' : ''}`}
                onClick={() => handleNav(l.href)}
              >
                {l.label}
                <span className="nav-underline" />
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button className="nav-cta btn btn-primary" onClick={() => handleNav('#reservations')}>
          Book a Table
        </button>

        {/* Hamburger */}
        <button className={`hamburger ${open ? 'open' : ''}`} onClick={() => setOpen(!open)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            {links.map(l => (
              <button key={l.href} className="mobile-link" onClick={() => handleNav(l.href)}>
                {l.label}
              </button>
            ))}
            <button className="btn btn-primary mobile-cta" onClick={() => handleNav('#reservations')}>
              Book a Table
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
