import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Resources', href: '#resources' },
  { label: 'Community', href: '#testimonials' },
  { label: 'Subscribe', href: '#subscribe' },
]

export default function Navbar() {
  const { isDark, toggle } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href) => {
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass py-3 shadow-2xl' : 'py-5'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => scrollTo('#home')} className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg group-hover:shadow-green-500/40 transition-shadow">
              <span className="text-white font-bold text-sm" style={{ fontFamily: 'Syne, sans-serif' }}>S</span>
            </div>
            <span className="text-lg font-bold gradient-text" style={{ fontFamily: 'Syne, sans-serif' }}>
              StudyHive
            </span>
          </button>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <li key={link.label}>
                <button
                  onClick={() => scrollTo(link.href)}
                  className="px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 hover:bg-green-500/10 hover:text-green-400"
                  style={{ color: 'var(--color-muted)' }}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggle}
              className="w-9 h-9 flex items-center justify-center rounded-lg transition-all hover:bg-green-500/10 hover:text-green-400"
              style={{ color: 'var(--color-muted)' }}
              aria-label="Toggle theme"
            >
              {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>

            <button
              onClick={() => window.open(import.meta.env.VITE_WHATSAPP_LINK || '#', '_blank')}
              className="hidden md:block px-4 py-2 rounded-xl text-sm font-semibold bg-green-500 text-white hover:bg-green-400 transition-all shadow-lg hover:shadow-green-500/30 hover:-translate-y-0.5 active:translate-y-0"
            >
              Join Now
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(p => !p)}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg hover:bg-green-500/10 transition-colors"
              style={{ color: 'var(--color-muted)' }}
            >
              {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[70px] left-4 right-4 z-40 glass rounded-2xl p-4 shadow-2xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map(link => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all hover:bg-green-500/10 hover:text-green-400"
                    style={{ color: 'var(--color-muted)' }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li className="pt-2 border-t" style={{ borderColor: 'var(--color-border)' }}>
                <button
                  onClick={() => window.open(import.meta.env.VITE_WHATSAPP_LINK || '#', '_blank')}
                  className="w-full py-3 rounded-xl text-sm font-semibold bg-green-500 text-white hover:bg-green-400 transition-all"
                >
                  Join WhatsApp Group
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
