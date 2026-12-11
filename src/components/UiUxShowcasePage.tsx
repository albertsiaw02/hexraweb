import React, { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Sparkles } from 'lucide-react'

const FigmaMark: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9">
    <path d="M9 3h3v6H9a3 3 0 0 1 0-6Z" />
    <path d="M12 3h3a3 3 0 0 1 0 6h-3V3Z" />
    <path d="M12 12a3 3 0 1 1 6 0 3 3 0 0 1-6 0Z" />
    <path d="M6 12a3 3 0 0 1 3-3h3v6H9a3 3 0 0 1-3-3Z" />
    <path d="M6 18a3 3 0 0 1 3-3h3v3a3 3 0 0 1-6 0Z" />
  </svg>
)
import { HexMark } from './HexMark'
import { MorphingHardwareFrame, StaticDeviceFrame } from './DeviceHardwareFrame'
import { type DeviceMode } from './SharedLiveApp'

interface UiUxShowcasePageProps {
  onBack: () => void
  onOpenFigma: () => void
  onStartDesignProject: () => void
}

interface ChapterSpec {
  id: string
  tag: string
  breakpoint: string
  mode: DeviceMode
  headline: string
  description: string
  pills: string[]
  align: 'left' | 'right'
}

const CHAPTERS: ChapterSpec[] = [
  {
    id: 'chapter-mobile',
    tag: '01 / MOBILE EXPERIENCE',
    breakpoint: '390px',
    mode: 'mobile',
    headline: 'Designed for the thumb, built for speed.',
    description:
      'We craft native iOS and Android interfaces with fluid gesture physics, clear visual hierarchy, and instant feedback—so complex workflows feel effortless on a 6-inch screen.',
    pills: [
      'Touch-First Ergonomics',
      '60fps Micro-Interactions',
      'iOS & Android',
    ],
    align: 'left',
  },
  {
    id: 'chapter-desktop',
    tag: '02 / WEB & SAAS PLATFORMS',
    breakpoint: '1440px',
    mode: 'desktop',
    headline: 'Full-screen clarity without visual clutter.',
    description:
      'The same core product scales up into a keyboard-driven desktop workspace. Multi-column data views, modular panels, and structured Figma tokens keep power users productive.',
    pills: [
      'Adaptive Grid Systems',
      'Keyboard Shortcuts',
      'Figma Token Sync',
    ],
    align: 'right',
  },
  {
    id: 'chapter-tablet',
    tag: '03 / TABLET & ADAPTIVE BREAKPOINTS',
    breakpoint: '1194px',
    mode: 'tablet',
    headline: 'One design system across every screen size.',
    description:
      'No broken layouts or compromises between devices. Every component, spacing token, and interaction adapts cleanly from pocket screens to studio displays.',
    pills: [
      'Split-View Layouts',
      'Unified Component Kit',
      'Pixel-Accurate Handoff',
    ],
    align: 'left',
  },
]

export const UiUxShowcasePage: React.FC<UiUxShowcasePageProps> = ({
  onBack,
  onOpenFigma,
  onStartDesignProject,
}) => {
  const stageRef = useRef<HTMLDivElement>(null)
  const [stageWidth, setStageWidth] = useState<number>(1280)
  const [activeMode, setActiveMode] = useState<DeviceMode>('mobile')
  const [innerScrollY, setInnerScrollY] = useState<number>(0)

  // Measure viewport width so 3D hardware glides proportionally on any desktop width
  useEffect(() => {
    const updateWidth = () => setStageWidth(window.innerWidth)
    updateWidth()
    window.addEventListener('resize', updateWidth)
    return () => window.removeEventListener('resize', updateWidth)
  }, [])

  // Cursor tilt motion values
  const cursorNormX = useMotionValue(0)
  const cursorNormY = useMotionValue(0)
  const tiltX = useSpring(useTransform(cursorNormY, [-0.5, 0.5], [3.5, -3.5]), {
    stiffness: 120,
    damping: 24,
  })
  const tiltY = useSpring(useTransform(cursorNormX, [-0.5, 0.5], [-4.5, 4.5]), {
    stiffness: 120,
    damping: 24,
  })

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const nx = e.clientX / window.innerWidth - 0.5
    const ny = e.clientY / window.innerHeight - 0.5
    cursorNormX.set(nx)
    cursorNormY.set(ny)
  }

  // Continuous scroll choreography across the 3 chapters
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
  })

  // Update active UI layout mode & inner mobile scroll smoothly
  useEffect(() => {
    return smoothProgress.on('change', (v) => {
      if (v < 0.34) {
        setActiveMode('mobile')
        setInnerScrollY(Math.min(54, Math.max(0, (v / 0.24) * 54)))
      } else if (v < 0.72) {
        setActiveMode('desktop')
        setInnerScrollY(0)
      } else {
        setActiveMode('tablet')
        setInnerScrollY(0)
      }
    })
  }, [smoothProgress])

  // Responsive horizontal & hardware dimensions
  const xSpan = Math.min(280, Math.max(165, stageWidth * 0.21))
  const pcWidth = Math.min(548, Math.max(410, stageWidth * 0.42))
  const pcHeight = Math.round(pcWidth * 0.64)
  const tabletWidth = Math.min(476, Math.max(380, stageWidth * 0.37))
  const tabletHeight = Math.round(tabletWidth * 0.71)

  // Keyframes: [Ch1 Start, Ch1 Hold, Ch2 Hold Start, Ch2 Hold End, Ch3 Hold Start, Ch3 End]
  const keyTimes = [0, 0.2, 0.44, 0.62, 0.82, 1]

  const deviceX = useTransform(smoothProgress, keyTimes, [
    xSpan,
    xSpan,
    -xSpan * 0.92,
    -xSpan * 0.92,
    xSpan * 0.94,
    xSpan * 0.94,
  ])
  const deviceY = useTransform(smoothProgress, keyTimes, [8, 8, 12, 12, 10, 10])
  const deviceWidth = useTransform(smoothProgress, keyTimes, [
    264,
    264,
    pcWidth,
    pcWidth,
    tabletWidth,
    tabletWidth,
  ])
  const deviceHeight = useTransform(smoothProgress, keyTimes, [
    536,
    536,
    pcHeight,
    pcHeight,
    tabletHeight,
    tabletHeight,
  ])
  const deviceRadius = useTransform(smoothProgress, keyTimes, [
    46,
    46,
    18,
    18,
    26,
    26,
  ])

  const baseRotateY = useTransform(smoothProgress, keyTimes, [
    -18,
    -18,
    14,
    14,
    -12,
    -12,
  ])
  const baseRotateX = useTransform(smoothProgress, keyTimes, [
    6,
    6,
    4,
    4,
    4,
    4,
  ])

  // Combine scroll-driven rotation with live cursor tilt
  const combinedRotateY = useTransform(
    [baseRotateY, tiltY],
    ([b, t]: number[]) => b + t,
  )
  const combinedRotateX = useTransform(
    [baseRotateX, tiltX],
    ([b, t]: number[]) => b + t,
  )

  // Hardware feature opacities
  const islandOpacity = useTransform(smoothProgress, [0, 0.24, 0.36], [1, 1, 0])
  const macLipOpacity = useTransform(
    smoothProgress,
    [0.3, 0.44, 0.64, 0.76],
    [0, 1, 1, 0],
  )
  const pencilOpacity = useTransform(smoothProgress, [0.72, 0.84, 1], [0, 1, 1])

  // Atmospheric gradient transition: Deep Sapphire -> Airy Silver & Ice-Blue Studio
  const sapphireOverlayOpacity = useTransform(
    smoothProgress,
    [0, 0.24, 0.46],
    [1, 0.92, 0],
  )
  const navbarDarkText = activeMode !== 'mobile'

  const scrollToChapter = (chapterIndex: number) => {
    const el = document.getElementById(CHAPTERS[chapterIndex].id)
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      className="min-h-screen relative bg-gradient-to-b from-[#E9F2FC] via-[#F4F7FB] to-white text-[#0F1115] overflow-x-clip"
    >
      {/* Fixed Sapphire Atmospheric Backdrop that fades smoothly into studio silver-white */}
      <motion.div
        style={{ opacity: sapphireOverlayOpacity }}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      >
        <div
          className="w-full h-full"
          style={{
            background:
              'linear-gradient(168deg, #073873 0%, #0B4F9F 34%, #247CD9 72%, #A2D2FF 100%)',
          }}
        />
      </motion.div>

      {/* Subtle 3D Perspective Dot-Grid Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-35"
        style={{
          backgroundImage: navbarDarkText
            ? 'radial-gradient(rgba(11, 79, 159, 0.22) 1.15px, transparent 1.15px)'
            : 'radial-gradient(rgba(255, 255, 255, 0.45) 1.15px, transparent 1.15px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Sticky Apple-Glass Top Navigation Bar */}
      <header className="fixed top-3 sm:top-5 inset-x-0 z-50 px-3 sm:px-6 lg:px-10 pointer-events-none">
        <div className="max-w-[1280px] mx-auto">
          <nav
            aria-label="UI/UX showcase navigation"
            className={`pointer-events-auto flex items-center justify-between gap-2 px-3 sm:px-4 py-2 rounded-full transition-all duration-300 ${
              navbarDarkText ? 'glass-nav-scrolled' : 'glass-nav'
            }`}
          >
            {/* Back + HexraTech Mark */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onBack}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  navbarDarkText
                    ? 'bg-[#0F1115]/6 hover:bg-[#0F1115]/12 text-[#0F1115]'
                    : 'bg-white/15 hover:bg-white/25 text-white'
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">HexraTech</span>
              </button>

              <div className="hidden lg:flex items-center gap-2 pl-1">
                <HexMark
                  className="w-5 h-5"
                  variant={navbarDarkText ? 'dark' : 'light'}
                />
                <span
                  className={`font-display font-semibold text-sm tracking-tight ${
                    navbarDarkText ? 'text-[#0F1115]' : 'text-white'
                  }`}
                >
                  UI/UX Showcase
                </span>
              </div>
            </div>

            {/* Center: Breakpoint Chapter Switcher */}
            <div className="flex items-center gap-1">
              {CHAPTERS.map((ch, idx) => {
                const isActive = activeMode === ch.mode
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => scrollToChapter(idx)}
                    className={`px-2.5 sm:px-3.5 py-1.5 rounded-full font-mono text-[10px] sm:text-[11px] font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#D4FF33] text-[#0F1115] shadow-xs'
                        : navbarDarkText
                          ? 'text-[#0F1115]/65 hover:text-[#0F1115] hover:bg-[#0F1115]/5'
                          : 'text-white/75 hover:text-white hover:bg-white/12'
                    }`}
                  >
                    <span className="hidden sm:inline">0{idx + 1} • </span>
                    <span>{ch.breakpoint}</span>
                  </button>
                )
              })}
            </div>

            {/* Right: Figma & Start Project */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenFigma}
                className={`hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono-label text-[10px] font-semibold transition-colors cursor-pointer ${
                  navbarDarkText
                    ? 'text-[#0F1115]/80 hover:bg-[#0F1115]/6'
                    : 'text-white/90 hover:bg-white/12'
                }`}
              >
                <FigmaMark className="w-3.5 h-3.5" />
                <span>FIGMA KIT</span>
              </button>

              <button
                type="button"
                onClick={onStartDesignProject}
                className="inline-flex items-center gap-1.5 bg-[#D4FF33] hover:bg-[#dcff57] text-[#0F1115] font-mono-label text-[10px] sm:text-[10.5px] font-semibold px-3.5 py-2 rounded-full shadow-[0_6px_20px_-4px_rgba(212,255,51,0.55)] transition-colors cursor-pointer"
              >
                <span className="hidden sm:inline">START DESIGN PROJECT</span>
                <span className="sm:hidden">START</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.3]" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* DESKTOP / TABLET (>= md): Continuous Sticky 3D Scroll Stage */}
      <div
        ref={stageRef}
        className="hidden md:block relative z-10"
      >
        {/* Sticky 3D Viewport Layer */}
        <div
          className="sticky top-0 h-screen w-full flex items-center justify-center pointer-events-none overflow-hidden"
          style={{ perspective: '1400px' }}
        >
          <MorphingHardwareFrame
            mode={activeMode}
            x={deviceX}
            y={deviceY}
            width={deviceWidth}
            height={deviceHeight}
            borderRadius={deviceRadius}
            rotateY={combinedRotateY}
            rotateX={combinedRotateX}
            islandOpacity={islandOpacity}
            macLipOpacity={macLipOpacity}
            pencilOpacity={pencilOpacity}
            innerScrollY={innerScrollY}
          />
        </div>

        {/* Three Full-Height Scroll Chapters Overlapping Sticky Viewport Cleanly */}
        <div className="-mt-[100vh] relative z-20 pointer-events-none">
          {CHAPTERS.map((chapter, idx) => {
            const isLightText = idx === 0
            const isRightAlign = chapter.align === 'right'
            return (
              <section
                key={chapter.id}
                id={chapter.id}
                className="min-h-[108vh] flex items-center max-w-[1220px] mx-auto px-8 lg:px-12"
              >
                <div className="w-full grid grid-cols-12 items-center">
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.55 }}
                    className={`pointer-events-auto col-span-5 ${
                      isRightAlign ? 'col-start-8' : 'col-start-1'
                    }`}
                  >
                    {/* Micro-tag */}
                    <div
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono-label text-[10.5px] font-semibold mb-5 ${
                        isLightText
                          ? 'glass-dark text-white/95'
                          : 'glass-light text-[#0B4F9F]'
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4FF33]" />
                      <span>{chapter.tag}</span>
                      <span
                        className={`ml-1 font-mono text-[10px] ${
                          isLightText ? 'text-[#D4FF33]' : 'text-[#0F1115]/50'
                        }`}
                      >
                        {chapter.breakpoint}
                      </span>
                    </div>

                    {/* Headline */}
                    <h1
                      className={`font-display font-semibold text-[38px] lg:text-[48px] leading-[1.08] tracking-[-0.03em] ${
                        isLightText ? 'text-white' : 'text-[#0F1115]'
                      }`}
                    >
                      {chapter.headline}
                    </h1>

                    {/* Description */}
                    <p
                      className={`mt-4 text-[15.5px] lg:text-[16.5px] leading-[1.62] ${
                        isLightText ? 'text-white/82' : 'text-[#0F1115]/68'
                      }`}
                    >
                      {chapter.description}
                    </p>

                    {/* Spec Pills */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {chapter.pills.map((pill) => (
                        <span
                          key={pill}
                          className={`font-mono text-[11px] font-medium px-3 py-1.5 rounded-full ${
                            isLightText
                              ? 'glass-dark text-white/90'
                              : 'glass-light text-[#0F1115]/80'
                          }`}
                        >
                          {pill}
                        </span>
                      ))}
                    </div>

                    {/* Subtle Interactive Hint on Chapter 1 */}
                    {idx === 0 && (
                      <div className="mt-8 flex items-center gap-2 text-xs text-white/70 font-mono">
                        <span className="w-2 h-2 rounded-full bg-[#D4FF33] animate-pulse" />
                        <span>
                          Scroll to morph hardware • Click inside screen to test live UI
                        </span>
                      </div>
                    )}
                  </motion.div>
                </div>
              </section>
            )
          })}
        </div>
      </div>

      {/* MOBILE FALLBACK (< md): Hardware Stacked Above Each Chapter */}
      <div className="md:hidden relative z-10 pt-22 pb-8 space-y-16 px-4">
        {CHAPTERS.map((chapter, idx) => {
          const isLightText = idx === 0
          return (
            <section
              key={chapter.id}
              id={`${chapter.id}-mobile`}
              className="space-y-6"
            >
              {/* Stacked Device Frame */}
              <StaticDeviceFrame mode={chapter.mode} />

              {/* Chapter Copy Card */}
              <div
                className={`rounded-[24px] p-5 ${
                  isLightText ? 'glass-dark text-white' : 'glass-light text-[#0F1115]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono-label text-[10px] font-semibold ${
                      isLightText ? 'text-[#D4FF33]' : 'text-[#0B4F9F]'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4FF33]" />
                    <span>{chapter.tag}</span>
                  </span>
                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded-full ${
                      isLightText
                        ? 'bg-white/15 text-white'
                        : 'bg-[#0F1115]/6 text-[#0F1115]/70'
                    }`}
                  >
                    {chapter.breakpoint}
                  </span>
                </div>

                <h2 className="font-display font-semibold text-[26px] leading-[1.12] tracking-[-0.03em]">
                  {chapter.headline}
                </h2>
                <p
                  className={`mt-2.5 text-[14px] leading-[1.6] ${
                    isLightText ? 'text-white/82' : 'text-[#0F1115]/70'
                  }`}
                >
                  {chapter.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {chapter.pills.map((pill) => (
                    <span
                      key={pill}
                      className={`font-mono text-[10px] px-2.5 py-1 rounded-full ${
                        isLightText
                          ? 'bg-white/15 border border-white/25 text-white'
                          : 'bg-white/85 border border-[#0F1115]/10 text-[#0F1115]/80'
                      }`}
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            </section>
          )
        })}
      </div>

      {/* Section 4: Minimal Apple-Glass Closing CTA */}
      <section className="relative z-20 px-4 sm:px-8 pt-10 pb-20 sm:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55 }}
          className="max-w-[920px] mx-auto rounded-[28px] sm:rounded-[34px] p-7 sm:p-12 glass-light text-center relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[380px] h-[220px] rounded-full bg-[#3898EC]/18 blur-[80px]"
          />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 font-mono-label text-[10.5px] font-semibold text-[#0B4F9F] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>PRODUCT DESIGN &amp; RESPONSIVE SYSTEMS</span>
            </div>

            <h2 className="font-display font-semibold text-[28px] sm:text-[40px] leading-[1.12] tracking-[-0.03em] text-[#0F1115] max-w-2xl mx-auto">
              Ready to ship one cohesive product across mobile, web, and tablet?
            </h2>

            <p className="mt-3.5 text-[14.5px] sm:text-[16px] leading-[1.6] text-[#0F1115]/68 max-w-xl mx-auto">
              Partner with HexraTech for token-driven Figma systems, interactive
              prototypes, and production React &amp; native implementations.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
              <motion.button
                type="button"
                onClick={onStartDesignProject}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center justify-between sm:justify-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#D4FF33] hover:bg-[#dcff57] text-[#0F1115] font-mono-label text-[11px] sm:text-[11.5px] font-semibold shadow-[0_12px_28px_-6px_rgba(212,255,51,0.65)] transition-colors cursor-pointer"
              >
                <span>START A DESIGN PROJECT</span>
                <span className="w-8 h-8 rounded-full bg-[#0F1115] text-white flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                </span>
              </motion.button>

              <button
                type="button"
                onClick={onOpenFigma}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/85 hover:bg-white border border-[#0F1115]/12 text-[#0F1115] font-mono-label text-[11px] font-semibold shadow-xs transition-colors cursor-pointer"
              >
                <FigmaMark className="w-3.5 h-3.5 text-[#0B4F9F]" />
                <span>VIEW FIGMA DELIVERABLES</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
