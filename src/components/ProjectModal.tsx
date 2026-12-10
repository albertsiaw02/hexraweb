import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Sparkles, X } from 'lucide-react'
import { SERVICES_DATA } from '../data/hexratechData'
import { HexMark } from './HexMark'

interface ProjectModalProps {
  open: boolean
  initialService?: string
  onClose: () => void
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  open,
  initialService,
  onClose,
}) => {
  const [customScope, setCustomScope] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [brief, setBrief] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const selectedScope = customScope ?? initialService ?? 'SaaS Platforms'

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSubmitted(false)
        setCustomScope(null)
        onClose()
      }
    }
    if (open) {
      window.addEventListener('keydown', onKeyDown)
    }
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleResetAndClose = () => {
    setSubmitted(false)
    setCustomScope(null)
    setName('')
    setEmail('')
    setBrief('')
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleResetAndClose}
            className="absolute inset-0 bg-[#0F1115]/55 backdrop-blur-md"
          />

          {/* Glass Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="relative w-full max-w-[540px] max-h-[90svh] overflow-y-auto rounded-[24px] sm:rounded-[28px] p-5 sm:p-8 bg-white/92 backdrop-blur-2xl border border-white/80 shadow-[0_32px_80px_-16px_rgba(11,79,159,0.45)] text-[#0F1115]"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <HexMark className="w-6 h-6" variant="dark" />
                <span className="font-mono-label text-[10.5px] font-semibold text-[#0B4F9F]">
                  PROJECT SCOPING
                </span>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full bg-[#0F1115]/6 hover:bg-[#0F1115]/12 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="w-12 h-12 rounded-2xl bg-[#D4FF33] text-[#0F1115] flex items-center justify-center mx-auto mb-4 shadow-md">
                  <Check className="w-6 h-6 stroke-[2.5]" />
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display font-semibold text-2xl tracking-tight"
                >
                  Discovery brief received.
                </h3>
                <p className="mt-2.5 text-[14.5px] text-[#0F1115]/68 max-w-sm mx-auto leading-relaxed">
                  Thanks{name ? `, ${name}` : ''}. A principal engineer from
                  HexraTech will reply to{' '}
                  <span className="font-semibold text-[#0F1115]">
                    {email || 'your inbox'}
                  </span>{' '}
                  within 1 business day with architecture call slots.
                </p>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="mt-6 px-6 py-2.5 rounded-full bg-[#0F1115] text-white font-mono-label text-[11px] font-semibold cursor-pointer"
                >
                  BACK TO HEXRATECH
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3
                    id="project-modal-title"
                    className="font-display font-semibold text-[24px] sm:text-[26px] tracking-[-0.03em]"
                  >
                    Start a project with HexraTech
                  </h3>
                  <p className="mt-1 text-[13.5px] text-[#0F1115]/65">
                    Select your primary discipline and share a brief technical
                    overview.
                  </p>
                </div>

                {/* Scope selector pills */}
                <div>
                  <label className="block font-mono-label text-[10px] text-[#0F1115]/55 mb-2">
                    PRIMARY DISCIPLINE
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {SERVICES_DATA.map((svc) => {
                      const active = selectedScope === svc.title
                      return (
                        <button
                          key={svc.id}
                          type="button"
                          onClick={() => setCustomScope(svc.title)}
                          className={`px-3 py-1.5 rounded-full text-[11.5px] font-medium transition-all cursor-pointer ${
                            active
                              ? 'bg-[#0F1115] text-[#D4FF33] shadow-xs'
                              : 'bg-[#0F1115]/5 text-[#0F1115]/75 hover:bg-[#0F1115]/10'
                          }`}
                        >
                          {svc.title}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono-label text-[10px] text-[#0F1115]/55 mb-1.5"
                    >
                      YOUR NAME
                    </label>
                    <input
                      id="contact-name"
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0F1115]/12 focus:border-[#0B4F9F] focus:outline-none text-[13.5px]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono-label text-[10px] text-[#0F1115]/55 mb-1.5"
                    >
                      WORK EMAIL
                    </label>
                    <input
                      id="contact-email"
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0F1115]/12 focus:border-[#0B4F9F] focus:outline-none text-[13.5px]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-brief"
                    className="block font-mono-label text-[10px] text-[#0F1115]/55 mb-1.5"
                  >
                    SYSTEM BRIEF &amp; TIMELINE
                  </label>
                  <textarea
                    id="contact-brief"
                    required
                    rows={3}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="E.g. Multi-tenant SaaS dashboard with PostgreSQL schema refactor and Figma design system..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0F1115]/12 focus:border-[#0B4F9F] focus:outline-none text-[13.5px] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#D4FF33] hover:bg-[#dcff57] text-[#0F1115] font-mono-label text-[11.5px] font-semibold shadow-[0_10px_28px_-6px_rgba(212,255,51,0.7)] transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>REQUEST DISCOVERY CALL</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
