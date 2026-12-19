import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { HexMark } from './HexMark'

export type GlassNavTarget =
  | 'home'
  | 'services'
  | 'uiux'
  | 'brand'
  | 'infra'
  | 'saas'

interface GlassNavProps {
  onNavigate: (target: GlassNavTarget) => void
  onStartProject: () => void
  startLabel?: string
  tone?: 'adaptive' | 'light' | 'studio'
  position?: 'fixed' | 'sticky'
  centerContent?: ReactNode
  actionContent?: ReactNode
}

const NAV_LINKS: { label: string; target: GlassNavTarget }[] = [
  { label: 'HOME', target: 'home' },
  { label: 'SERVICES', target: 'services' },
  { label: 'UI/UX', target: 'uiux' },
  { label: 'BRAND & GRAPHICS', target: 'brand' },
  { label: 'INFRASTRUCTURE', target: 'infra' },
  { label: 'SAAS', target: 'saas' },
]

export function GlassNav({
  onNavigate,
  onStartProject,
  startLabel = 'START A BUILD',
  tone = 'adaptive',
  position = 'fixed',
  centerContent,
  actionContent,
}: GlassNavProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    if (tone !== 'adaptive') return

    const handleScroll = () => setScrolled(window.scrollY > 420)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [tone])

  const darkText = tone === 'light' || (tone === 'adaptive' && scrolled)
  const surfaceClass =
    tone === 'studio'
      ? 'glass-card-ui-dark'
      : darkText
        ? 'glass-nav-scrolled'
        : 'glass-nav'
  const textClass = tone === 'studio' ? 'text-white' : darkText ? 'text-[#0F1115]' : 'text-white'
  const menuClass =
    tone === 'studio'
      ? 'glass-card-ui-dark text-white'
      : 'glass-nav-scrolled text-[#0F1115]'

  const navigate = (target: GlassNavTarget) => {
    setMobileOpen(false)
    onNavigate(target)
  }

  return (
    <header
      className={`${
        position === 'sticky'
          ? 'sticky top-0'
          : 'fixed top-3 sm:top-4 md:top-6'
      } inset-x-0 z-50 px-3 sm:px-6 lg:px-10 pointer-events-none`}
    >
      <div className="max-w-[1280px] mx-auto">
        <motion.nav
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          aria-label="Primary navigation"
          className={`pointer-events-auto w-full min-h-[52px] flex items-center justify-between gap-2 px-3 sm:px-4 py-2 rounded-full transition-all duration-300 ${surfaceClass}`}
        >
          <button
            type="button"
            onClick={() => navigate('home')}
            aria-label="HexraTech home"
            className={`flex items-center gap-2 pl-1 pr-2 py-1 rounded-full font-display font-bold text-[15px] sm:text-[17px] tracking-[-0.04em] shrink-0 ${textClass}`}
          >
            <motion.span
              className="flex"
              whileHover={{ rotate: 30 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18 }}
            >
              <HexMark
                className="w-6 h-6 sm:w-7 sm:h-7"
                variant={tone === 'studio' || !darkText ? 'light' : 'dark'}
              />
            </motion.span>
            <span>HexraTech</span>
          </button>

          {centerContent ? (
            <div className="flex min-w-0 flex-1 items-center justify-center">
              {centerContent}
            </div>
          ) : (
            <ul className="hidden xl:flex items-center gap-0.5">
              {NAV_LINKS.map((link) => (
                <li key={link.target}>
                  <button
                    type="button"
                    onClick={() => navigate(link.target)}
                    className={`font-mono-label text-[9px] 2xl:text-[10px] font-medium px-2.5 py-2 rounded-full transition-all duration-200 whitespace-nowrap ${
                      darkText
                        ? 'text-[#0F1115]/75 hover:text-[#0F1115] hover:bg-[#0F1115]/5'
                        : 'text-white/85 hover:text-white hover:bg-white/12'
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="flex items-center gap-2 shrink-0">
            {actionContent}
            <motion.button
              type="button"
              onClick={onStartProject}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#D4FF33] hover:bg-[#dcff57] text-[#0F1115] font-mono-label text-[9px] sm:text-[10px] font-semibold px-3 sm:px-4 py-2.5 rounded-full shadow-[0_6px_20px_-4px_rgba(212,255,51,0.55)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{startLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.4]" />
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`inline-flex items-center justify-center w-9 h-9 rounded-full transition-colors cursor-pointer ${
                centerContent
                  ? ` ${textClass} bg-white/10 hover:bg-white/20`
                  : `xl:hidden ${darkText ? 'text-[#0F1115] bg-[#0F1115]/5 hover:bg-[#0F1115]/10' : 'text-white bg-white/15 hover:bg-white/25'}`
              }`}
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </motion.nav>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 8, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className={`pointer-events-auto max-w-[1280px] mx-auto rounded-3xl p-3 sm:p-4 shadow-2xl ${menuClass}`}
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.target}
                  type="button"
                  onClick={() => navigate(link.target)}
                  className={`text-left font-mono-label text-[10px] sm:text-xs font-semibold px-3 py-3 rounded-xl transition-colors ${
                    tone === 'studio'
                      ? 'text-white/85 hover:text-white hover:bg-white/10'
                      : 'text-[#0F1115]/80 hover:text-[#0F1115] hover:bg-[#0F1115]/5'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onStartProject()
              }}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 bg-[#D4FF33] text-[#0F1115] font-mono-label text-xs font-semibold px-4 py-3.5 rounded-full cursor-pointer"
            >
              {startLabel}
              <ArrowUpRight className="w-4 h-4 stroke-[2.4]" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
