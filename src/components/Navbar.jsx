import { useState, useEffect } from 'react'
import { links } from '../data'

const navLinks = ['Skills', 'Experience', 'Projects', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-bg/90 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
    }`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">

        <span className="font-display text-base sm:text-lg font-extrabold tracking-tight">
          NV<span className="text-accent">.</span>
        </span>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <li key={link}>
              <a href={`#${link.toLowerCase()}`}
                className="text-muted text-xs font-semibold tracking-widest uppercase hover:text-accent transition-colors duration-200">
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop resume btn */}
        <a href="/Resume_Nagraj_Vade.pdf" download="Resume_Nagraj_Vade.pdf"
          className="hidden md:inline-flex items-center gap-2 bg-accent text-bg text-xs font-bold tracking-wide uppercase px-4 py-2 rounded-lg hover:opacity-85 transition-opacity">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
          </svg>
          Resume
        </a>

        {/* Mobile: resume icon + hamburger */}
        <div className="flex md:hidden items-center gap-3">
          <a href="/Resume_Nagraj_Vade.pdf" download="Resume_Nagraj_Vade.pdf"
            className="flex items-center gap-1.5 bg-accent text-bg text-[11px] font-bold uppercase px-3 py-1.5 rounded-lg">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
            </svg>
            CV
          </a>
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu"
            className="text-muted hover:text-white transition-colors p-1">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="md:hidden bg-bg-2/95 backdrop-blur-md border-b border-white/5 px-4 py-6 flex flex-col gap-5">
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-white text-base font-semibold tracking-widest uppercase hover:text-accent transition-colors">
              {link}
            </a>
          ))}
          <div className="pt-2 border-t border-white/10 flex flex-col gap-3">
            <a href={links.portfolio} target="_blank" rel="noopener noreferrer"
              className="text-muted text-sm hover:text-accent transition-colors">Portfolio ↗</a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer"
              className="text-muted text-sm hover:text-accent transition-colors">LinkedIn ↗</a>
            <a href={links.github} target="_blank" rel="noopener noreferrer"
              className="text-muted text-sm hover:text-accent transition-colors">GitHub ↗</a>
          </div>
        </div>
      )}
    </nav>
  )
}
