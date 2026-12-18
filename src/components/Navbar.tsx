import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { HexMark } from './HexMark'

interface NavbarProps {
  onStartProject: () => void
  onOpenUiUx?: () => void
  onOpenInfra?: () => void
  onOpenBrandGraphics?: () => void
}

const NAV_LINKS: {
  label: string
  href: string
  page?: 'uiux' | 'infra' | 'brand'
}[] = [
  { label: 'HOME', href: '#home' },
  { label: 'SERVICES', href: '#services' },
  { label: 'UI/UX', href: '#uiux', page: 'uiux' },
  { label: 'INFRA', href: '#infra', page: 'infra' },
  { label: 'WORK', href: '#work' },
  { label: 'BRAND', href: '#brand', page: 'brand' },
]

export const Navbar: React.FC<NavbarProps> = ({
  onStartProject,
  onOpenUiUx,
  onOpenInfra,
  onOpenBrandGraphics,
}) => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 420)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handlePageNav = (
    e: React.MouseEvent,
    page?: 'uiux' | 'infra' | 'brand',
  ) => {
    if (!page) return
    e.preventDefault()
    if (page === 'uiux') onOpenUiUx?.()
    if (page === 'infra') onOpenInfra?.()
    if (page === 'brand') onOpenBrandGraphics?.()
  }

  return (
    <header className="fixed top-3 sm:top-4 md:top-6 inset-x-0 z-50 px-3 sm:px-6 lg:px-10 pointer-events-none">
      <div className="max-w-[1280px] mx-auto flex justify-center">
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          aria-label="Primary navigation"
          className={`pointer-events-auto w-full flex items-center justify-between px-3 sm:px-4 py-2 rounded-full transition-all duration-300 ${
            scrolled ? 'glass-nav-scrolled' : 'glass-nav'
          }`}
        >
          {/* Left: HexraTech Geometric Mark + Wordmark */}
          <a
            href="#home"
            className="flex items-center gap-2.5 pl-1 pr-3 py-1 rounded-full group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF33]"
          >
            <motion.div
              whileHover={{ rotate: 30 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18 }}
            >
              <HexMark
                className="w-7 h-7"
                variant={scrolled ? 'dark' : 'light'}
              />
            </motion.div>
            <span
              className={`font-display font-bold text-[17px] tracking-[-0.03em] transition-colors ${
                scrolled ? 'text-[#0F1115]' : 'text-white'
              }`}
            >
              HexraTech
            </span>
          </a>

          {/* Center: Uppercase Navigation Links */}
          <ul className="hidden md:flex items-center gap-0.5 lg:gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={(e) => handlePageNav(e, link.page)}
                  className={`font-mono-label text-[11px] font-medium px-3 lg:px-3.5 py-2 rounded-full transition-all duration-200 whitespace-nowrap ${
                    scrolled
                      ? 'text-[#0F1115]/75 hover:text-[#0F1115] hover:bg-[#0F1115]/5'
                      : 'text-white/85 hover:text-white hover:bg-white/12'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right: Electric Lime CTA + Mobile Trigger */}
          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              onClick={onStartProject}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#D4FF33] hover:bg-[#dcff57] text-[#0F1115] font-mono-label text-[11px] font-semibold px-4 py-2.5 rounded-full shadow-[0_6px_20px_-4px_rgba(212,255,51,0.55)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>START A PROJECT</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.4]" />
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className={`md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full transition-colors cursor-pointer ${
                scrolled
                  ? 'text-[#0F1115] bg-[#0F1115]/5 hover:bg-[#0F1115]/10'
                  : 'text-white bg-white/15 hover:bg-white/25'
              }`}
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </motion.nav>
      </div>

      {/* Mobile Dropdown Pill */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 8, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto md:hidden max-w-[1280px] mx-auto rounded-3xl p-4 glass-nav-scrolled shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    setMobileOpen(false)
                    handlePageNav(e, link.page)
                  }}
                  className="font-mono-label text-xs font-semibold text-[#0F1115]/85 hover:text-[#0F1115] hover:bg-[#0F1115]/5 px-4 py-3 rounded-2xl transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onStartProject()
                }}
                className="mt-2 w-full inline-flex items-center justify-center gap-2 bg-[#D4FF33] text-[#0F1115] font-mono-label text-xs font-semibold px-4 py-3.5 rounded-full cursor-pointer"
              >
                <span>START A PROJECT</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.4]" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
