import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { HexMark } from './HexMark'

interface FooterProps {
  onStartProject: () => void
}

export const Footer: React.FC<FooterProps> = ({ onStartProject }) => {
  return (
    <footer className="bg-transparent px-2 sm:px-3 md:px-4 pb-3 md:pb-4">
      <div
        className="relative overflow-hidden rounded-[24px] sm:rounded-[34px] border border-white/30 text-white pt-12 sm:pt-20 pb-8 sm:pb-10 px-5 sm:px-10 md:px-14 backdrop-blur-[22px]"
        style={{
          background:
            'linear-gradient(155deg, rgba(15,17,21,.88) 0%, rgba(13,35,66,.82) 52%, rgba(11,79,159,.78) 100%)',
          WebkitBackdropFilter: 'blur(22px) saturate(180%)',
          backdropFilter: 'blur(22px) saturate(180%)',
        }}
      >
        {/* Subtle volumetric cobalt glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#3898EC]/28 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 w-[320px] h-[320px] rounded-full bg-[#D4FF33]/12 blur-[110px]"
        />

        <div className="relative z-10 max-w-[1140px] mx-auto">
          {/* Top CTA Banner */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-14 border-b border-white/12">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 font-mono-label text-[10.5px] text-[#D4FF33] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4FF33]" />
                <span>READY WHEN YOU ARE</span>
              </span>
              <h2 className="font-display font-semibold text-[30px] sm:text-[42px] leading-[1.1] tracking-[-0.03em]">
                Ready to architect your next software system?
              </h2>
              <p className="mt-3 text-[14.5px] sm:text-[15.5px] text-white/70 leading-[1.6]">
                Book a 30-minute technical discovery session with our principal
                engineers and product designers.
              </p>
            </div>

            <motion.button
              type="button"
              onClick={onStartProject}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group self-start lg:self-auto inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#D4FF33] hover:bg-[#dcff57] text-[#0F1115] font-mono-label text-[11.5px] font-semibold shadow-[0_12px_32px_-8px_rgba(212,255,51,0.5)] transition-colors cursor-pointer"
            >
              <span>START A PROJECT</span>
              <span className="w-8 h-8 rounded-full bg-[#0F1115] text-white flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
              </span>
            </motion.button>
          </div>

          {/* Footer Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-12 text-sm">
            <div>
              <a href="#home" className="inline-flex items-center gap-2.5">
                <HexMark className="w-7 h-7" variant="light" />
                <span className="font-display font-bold text-[18px] tracking-[-0.03em]">
                  HexraTech
                </span>
              </a>
              <p className="mt-3 text-[13px] leading-[1.6] text-white/60 max-w-[240px]">
                Full-stack software engineering and product design studio
                building durable web, mobile, database, and Figma systems.
              </p>
            </div>

            <div>
              <div className="font-mono-label text-[10px] text-white/45 mb-3.5">
                NAVIGATION
              </div>
              <ul className="space-y-2 text-[13.5px] text-white/75">
                <li>
                  <a href="#home" className="hover:text-[#D4FF33] transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#D4FF33] transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#work" className="hover:text-[#D4FF33] transition-colors">
                    Selected Work
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#D4FF33] transition-colors">
                    Capabilities
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-mono-label text-[10px] text-white/45 mb-3.5">
                DISCIPLINES
              </div>
              <ul className="space-y-2 text-[13.5px] text-white/75">
                <li>Custom Websites &amp; SaaS</li>
                <li>iOS &amp; Android Mobile Apps</li>
                <li>PostgreSQL &amp; Data Systems</li>
                <li>UI/UX &amp; Figma Design Systems</li>
              </ul>
            </div>

            <div>
              <div className="font-mono-label text-[10px] text-white/45 mb-3.5">
                DIRECT CONTACT
              </div>
              <ul className="space-y-2 text-[13.5px] text-white/75">
                <li>
                  <a
                    href="mailto:hello@hexratech.com"
                    className="hover:text-[#D4FF33] transition-colors"
                  >
                    hello@hexratech.com
                  </a>
                </li>
                <li className="text-white/55">San Francisco • London • Remote</li>
                <li className="pt-1">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] px-3 py-1 rounded-full bg-white/8 border border-white/12 text-white/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4FF33]" />
                    Q1/Q2 Availability Open
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-white/45">
            <span>© {new Date().getFullYear()} HexraTech Studio. All rights reserved.</span>
            <span className="font-mono text-[11px]">
              BUILT WITH PRECISION SYSTEMS
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
