import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { CASE_STUDIES } from '../data/hexratechData'

interface WorkSectionProps {
  onStartProject: (context?: string) => void
}

export const WorkSection: React.FC<WorkSectionProps> = ({ onStartProject }) => {
  return (
    <section id="work" className="bg-white/30 backdrop-blur-xl py-16 sm:py-28">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-14">
          <div>
            <div className="inline-flex items-center gap-2 font-mono-label text-[11px] font-medium text-[#0F1115]/65 mb-3 sm:mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0F1115]" />
              <span>SELECTED WORK</span>
            </div>
            <h2 className="font-display font-semibold text-[28px] sm:text-[42px] leading-[1.12] sm:leading-[1.1] tracking-[-0.03em] text-[#0F1115]">
              Systems shipped to production.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onStartProject('Architecture Review')}
            className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-2.5 rounded-full border border-[#0F1115]/12 hover:border-[#0F1115]/30 bg-[#F8FAFC] font-mono-label text-[11px] font-semibold text-[#0F1115] transition-colors cursor-pointer"
          >
            <span>REQUEST TECHNICAL CASE DECK</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {CASE_STUDIES.map((study, idx) => {
            const isDark = study.surface === 'obsidian'
            const isSapphire = study.surface === 'sapphire'

            const surfaceClass = isDark
              ? 'bg-[#0F1115] text-white border border-white/12 shadow-[0_24px_54px_-16px_rgba(15,17,21,0.35)]'
              : isSapphire
                ? 'text-white border border-white/30 shadow-[0_24px_54px_-16px_rgba(11,79,159,0.38)]'
                : 'glass-light text-[#0F1115]'

            return (
              <motion.article
                key={study.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                style={
                  isSapphire
                    ? {
                        background:
                          'linear-gradient(155deg, #0B4F9F 0%, #247CD9 55%, #3898EC 100%)',
                      }
                    : undefined
                }
                className={`rounded-[28px] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${surfaceClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono-label text-[10px] font-semibold ${
                        isDark || isSapphire
                          ? 'text-white/70'
                          : 'text-[#0B4F9F]'
                      }`}
                    >
                      {study.sector}
                    </span>
                    <span
                      className={`font-mono text-[11px] font-medium ${
                        isDark || isSapphire
                          ? 'text-[#D4FF33]'
                          : 'text-[#0F1115]/55'
                      }`}
                    >
                      {study.client}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display font-semibold text-[21px] sm:text-[23px] leading-[1.22] tracking-[-0.025em]">
                    {study.title}
                  </h3>

                  <p
                    className={`mt-3 text-[14px] leading-[1.58] ${
                      isDark || isSapphire
                        ? 'text-white/75'
                        : 'text-[#0F1115]/68'
                    }`}
                  >
                    {study.summary}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-current/12">
                  {/* Outcome metrics */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {study.metrics.map((m) => (
                      <div
                        key={m.label}
                        className={`rounded-2xl p-3 ${
                          isDark
                            ? 'bg-white/[0.06] border border-white/10'
                            : isSapphire
                              ? 'bg-white/15 border border-white/25 backdrop-blur-md'
                              : 'bg-[#0F1115]/[0.04] border border-[#0F1115]/6'
                        }`}
                      >
                        <div
                          className={`font-display font-bold text-[22px] leading-none ${
                            isDark || isSapphire
                              ? 'text-[#D4FF33]'
                              : 'text-[#0F1115]'
                          }`}
                        >
                          {m.value}
                        </div>
                        <div
                          className={`mt-1 text-[11px] ${
                            isDark || isSapphire
                              ? 'text-white/70'
                              : 'text-[#0F1115]/60'
                          }`}
                        >
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {study.stack.map((tech) => (
                      <span
                        key={tech}
                        className={`font-mono text-[10px] px-2.5 py-1 rounded-full ${
                          isDark || isSapphire
                            ? 'bg-white/12 text-white/85'
                            : 'bg-white/85 border border-[#0F1115]/8 text-[#0F1115]/75'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
