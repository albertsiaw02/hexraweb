import React from 'react'
import { motion } from 'framer-motion'
import { BarChart3, Cpu, Zap } from 'lucide-react'

const CLIENT_AVATARS = [
  { initials: 'ML', bg: '#0B4F9F', fg: '#FFFFFF' },
  { initials: 'DK', bg: '#0F1115', fg: '#D4FF33' },
  { initials: 'SR', bg: '#3898EC', fg: '#FFFFFF' },
  { initials: 'AT', bg: '#E2E8F0', fg: '#0F1115' },
]

export const CapabilitiesBento: React.FC = () => {
  return (
    <section id="about" className="bg-white/30 backdrop-blur-xl py-16 sm:py-28">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-8">
        {/* Centered Micro-Tag */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45 }}
          className="flex justify-center mb-5 sm:mb-6"
        >
          <span className="inline-flex items-center gap-2 font-mono-label text-[11px] font-medium text-[#0F1115]/70">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0F1115]" />
            <span>CAPABILITIES &amp; IMPACT</span>
          </span>
        </motion.div>

        {/* Editorial Statement with Embedded Inline Pill Badges */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
          className="font-display text-center font-medium text-[26px] sm:text-[40px] md:text-[50px] leading-[1.18] sm:leading-[1.15] tracking-[-0.03em] text-[#0F1115] max-w-[820px] mx-auto"
        >
          A dedicated engineering partner focused on building{' '}
          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center align-middle w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-[#3898EC] text-white shadow-[0_8px_20px_-4px_rgba(56,152,236,0.55)] mx-0.5 -translate-y-0.5"
          >
            <Zap className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
          </span>{' '}
          faster{' '}
          <span className="text-[#0F1115]/45">
            and{' '}
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center align-middle w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-[#D4FF33] text-[#0F1115] shadow-[0_8px_20px_-4px_rgba(212,255,51,0.7)] mx-0.5 -translate-y-0.5"
            >
              <Cpu className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
            </span>{' '}
            more resilient software.
          </span>
        </motion.h2>

        {/* 3-Column Asymmetric Bento Grid */}
        <div className="mt-10 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          {/* Left Card (Blue Glass Gradient) — 60+ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 relative rounded-[24px] sm:rounded-[28px] overflow-hidden p-5 sm:p-6 min-h-[300px] sm:min-h-[370px] flex flex-col justify-between shadow-[0_24px_50px_-16px_rgba(11,79,159,0.35)]"
            style={{
              background:
                'linear-gradient(155deg, #0B4F9F 0%, #247CD9 52%, #6BB8FA 100%)',
            }}
          >
            {/* Subtle architectural wireframe background inside blue card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#A2D2FF]/50 blur-3xl"
            />

            {/* Top bar */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono-label text-[11px] font-semibold text-white/90 tracking-[0.14em]">
                HEXRATECH
              </span>
              <div className="w-9 h-9 rounded-xl bg-white/95 text-[#0F1115] flex items-center justify-center shadow-md">
                <BarChart3 className="w-4 h-4 stroke-[2.2]" />
              </div>
            </div>

            {/* Bottom frosted white metric card inset */}
            <div className="relative z-10 mt-16 rounded-[22px] p-5 sm:p-6 bg-white/92 backdrop-blur-xl border border-white/80 shadow-[0_16px_32px_-8px_rgba(6,33,82,0.25)]">
              <div className="font-display font-bold text-[44px] sm:text-[50px] leading-none tracking-[-0.04em] text-[#0F1115]">
                60+
              </div>
              <p className="mt-3 text-[13px] sm:text-[14px] leading-[1.5] text-[#0F1115]/70 font-medium">
                Production web, SaaS, and mobile platforms shipped across global markets.
              </p>
            </div>
          </motion.div>

          {/* Middle Card (Clean Frosted White) — 100% + Quote */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-4 rounded-[24px] sm:rounded-[28px] p-5 sm:p-7 min-h-[310px] sm:min-h-[370px] flex flex-col justify-between bg-[#F4F6F9]/85 backdrop-blur-xl border border-[#0F1115]/8 shadow-[0_20px_48px_-16px_rgba(15,17,21,0.08),inset_0_1px_0_rgba(255,255,255,0.9)]"
          >
            <div>
              <div className="text-[13px] font-medium text-[#0F1115]/60">
                Type-safe architecture &amp; design-to-code fidelity
              </div>
              <div className="mt-2 font-display font-bold text-[44px] sm:text-[50px] leading-none tracking-[-0.04em] text-[#0F1115]">
                100%
              </div>
            </div>

            <div className="mt-10 pt-6">
              {/* Avatar stack */}
              <div className="flex items-center -space-x-2.5 mb-4">
                {CLIENT_AVATARS.map((av) => (
                  <div
                    key={av.initials}
                    className="w-9 h-9 rounded-full flex items-center justify-center font-mono text-[11px] font-semibold ring-2 ring-white shadow-sm"
                    style={{ backgroundColor: av.bg, color: av.fg }}
                  >
                    {av.initials}
                  </div>
                ))}
              </div>

              <blockquote className="text-[13.5px] leading-[1.55] text-[#0F1115]/80 font-medium">
                &ldquo;HexraTech rebuilt our multi-tenant billing platform and Figma token library in eight weeks. Every database migration landed cleanly.&rdquo;
              </blockquote>
              <div className="mt-2.5 font-mono-label text-[10px] text-[#0F1115]/50">
                MAYA LIN — VP ENGINEERING, KESTREL
              </div>
            </div>
          </motion.div>

          {/* Right Stacked Cards — Electric Lime (10ms) + Obsidian Black (7 Core) */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            {/* Top Right: Electric Lime */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="flex-1 rounded-[28px] p-6 sm:p-7 bg-[#D4FF33] text-[#0F1115] flex flex-col justify-between min-h-[224px] shadow-[0_20px_44px_-16px_rgba(212,255,51,0.55),inset_0_1px_0_rgba(255,255,255,0.6)]"
            >
              <div>
                <div className="font-mono-label text-[10px] font-semibold text-[#0F1115]/65">
                  QUERY PERFORMANCE
                </div>
                <div className="mt-2 font-display font-bold text-[44px] sm:text-[50px] leading-none tracking-[-0.04em]">
                  10ms
                </div>
              </div>
              <p className="mt-6 text-[13.5px] leading-[1.48] text-[#0F1115]/80 font-medium">
                Average API &amp; database query latency optimization across production workloads.
              </p>
            </motion.div>

            {/* Bottom Right: Obsidian Black */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="rounded-[24px] sm:rounded-[28px] p-5 sm:p-7 bg-[#0F1115] text-white flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 min-h-[116px] sm:min-h-[126px] shadow-[0_20px_44px_-14px_rgba(15,17,21,0.35),inset_0_1px_0_rgba(255,255,255,0.14)]"
            >
              <p className="text-[13px] leading-[1.45] text-white/70 max-w-[190px]">
                End-to-end engineering &amp; design disciplines
              </p>
              <div className="font-display font-bold text-[32px] sm:text-[40px] leading-none tracking-[-0.03em] text-white shrink-0">
                7 Core
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
