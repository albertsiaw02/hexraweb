import React, { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Database,
  GitBranch,
  Layers,
  Lock,
  Smartphone,
  TrendingUp,
} from 'lucide-react'

interface ShowcaseCard {
  id: string
  theme: 'light' | 'dark' | 'blue'
  render: (actions?: {
    onOpenFigma?: () => void
    onOpenInfra?: () => void
  }) => React.ReactNode
}

const SHOWCASE_CARDS: ShowcaseCard[] = [
  {
    id: 'saas-analytics',
    theme: 'light',
    render: () => (
      <div className="flex flex-col justify-between h-full p-4 text-[#0F1115]">
        <div className="flex items-center justify-between">
          <span className="font-mono-label text-[9px] text-[#0F1115]/55">
            SAAS TELEMETRY
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold bg-[#D4FF33] text-[#0F1115] px-2 py-0.5 rounded-full">
            <TrendingUp className="w-2.5 h-2.5" /> +28.4%
          </span>
        </div>
        <div className="my-2">
          <div className="text-[11px] text-[#0F1115]/60 font-medium">
            Net Monthly Revenue
          </div>
          <div className="font-display text-2xl font-bold tracking-tight">
            $142,890
          </div>
        </div>
        {/* Crisp SVG area chart */}
        <div className="relative h-20 w-full rounded-xl bg-[#0B4F9F]/[0.05] border border-[#0B4F9F]/10 overflow-hidden p-2">
          <svg
            viewBox="0 0 180 56"
            className="w-full h-full overflow-visible"
            fill="none"
          >
            <defs>
              <linearGradient id="saasGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3898EC" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#3898EC" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 44 C25 40, 38 26, 62 29 C84 32, 98 14, 122 18 C144 22, 160 8, 180 5 L180 56 L0 56 Z"
              fill="url(#saasGrad)"
            />
            <path
              d="M0 44 C25 40, 38 26, 62 29 C84 32, 98 14, 122 18 C144 22, 160 8, 180 5"
              stroke="#0B4F9F"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="180" cy="5" r="3.5" fill="#D4FF33" stroke="#0F1115" strokeWidth="1.5" />
          </svg>
        </div>
        <div className="flex items-center justify-between pt-2 text-[10px] text-[#0F1115]/65 font-medium">
          <span>Active Tenants: 1,420</span>
          <span className="font-mono text-[#0B4F9F]">LIVE</span>
        </div>
      </div>
    ),
  },
  {
    id: 'mobile-app',
    theme: 'light',
    render: () => (
      <div className="flex flex-col justify-between h-full p-4 text-[#0F1115]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded-md bg-[#0F1115] text-white flex items-center justify-center">
              <Smartphone className="w-3 h-3" />
            </div>
            <span className="font-mono-label text-[9px] text-[#0F1115]/60">
              iOS • ANDROID
            </span>
          </div>
          <span className="text-[10px] font-mono font-semibold text-[#0B4F9F]">
            120Hz
          </span>
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-[#0B4F9F] to-[#3898EC] p-3 text-white shadow-inner">
          <div className="flex items-center justify-between text-[9px] font-mono opacity-80">
            <span>WALLET SYNC</span>
            <span>FACE ID</span>
          </div>
          <div className="font-display text-lg font-bold mt-1">$28,450.00</div>
          <div className="mt-2 flex items-center gap-1.5">
            <span className="h-1.5 flex-1 rounded-full bg-white/30 overflow-hidden">
              <span className="block h-full w-3/4 bg-[#D4FF33] rounded-full" />
            </span>
            <span className="text-[9px] font-mono">75%</span>
          </div>
        </div>

        <div className="space-y-1.5">
          {[
            { name: 'Treasury Transfer', val: '+$4,900', tag: 'Settled' },
            { name: 'AWS Compute Node', val: '-$320', tag: 'Auto' },
          ].map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-white/80 border border-[#0F1115]/5 text-[10px]"
            >
              <div>
                <div className="font-semibold text-[#0F1115]">{row.name}</div>
                <div className="text-[9px] text-[#0F1115]/50">{row.tag}</div>
              </div>
              <span className="font-mono font-semibold">{row.val}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'db-topology',
    theme: 'light',
    render: (actions) => (
      <div className="flex flex-col justify-between h-full p-4 text-[#0F1115]">
        <div className="flex items-center justify-between">
          <span className="font-mono-label text-[9px] text-[#0F1115]/55">
            SCHEMA TOPOLOGY
          </span>
          <span className="inline-flex items-center gap-1 text-[9px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            3 NODES
          </span>
        </div>

        {/* Mini ERD visual */}
        <div className="relative my-1 rounded-xl bg-[#0F1115]/[0.03] border border-[#0F1115]/8 p-2.5 space-y-2">
          <div className="flex items-center justify-between bg-white rounded-lg px-2.5 py-1.5 border border-[#0F1115]/8 shadow-xs">
            <div className="flex items-center gap-1.5">
              <Database className="w-3 h-3 text-[#0B4F9F]" />
              <span className="font-mono text-[10px] font-semibold">
                pg_tenants
              </span>
            </div>
            <span className="font-mono text-[9px] text-[#0F1115]/50">PK uuid</span>
          </div>

          <div className="flex justify-center">
            <div className="w-px h-2.5 bg-[#3898EC]" />
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <div className="bg-white rounded-lg px-2 py-1.5 border border-[#0F1115]/8">
              <div className="font-mono text-[9px] font-semibold text-[#0F1115]">
                ledgers
              </div>
              <div className="font-mono text-[8px] text-[#0B4F9F]">FK tenant_id</div>
            </div>
            <div className="bg-white rounded-lg px-2 py-1.5 border border-[#0F1115]/8">
              <div className="font-mono text-[9px] font-semibold text-[#0F1115]">
                audit_log
              </div>
              <div className="font-mono text-[8px] text-[#0B4F9F]">BRIN idx</div>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            actions?.onOpenInfra?.()
          }}
          className="w-full flex items-center justify-between px-3 py-1.5 rounded-full bg-[#0F1115] hover:bg-[#0B4F9F] text-white text-[10px] font-semibold transition-colors cursor-pointer"
        >
          <span>Infra Pipeline</span>
          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-[#D4FF33] text-[#0F1115] text-[9px] font-mono">
            8.2ms <ArrowUpRight className="w-2.5 h-2.5" />
          </span>
        </button>
      </div>
    ),
  },
  {
    id: 'velocity-dark',
    theme: 'dark',
    render: () => (
      <div className="flex flex-col justify-between h-full p-4 text-white">
        <div className="flex items-center justify-between">
          <span className="font-mono-label text-[9px] text-white/55">
            SYSTEM RELIABILITY
          </span>
          <span className="w-2 h-2 rounded-full bg-[#D4FF33] shadow-[0_0_10px_#D4FF33]" />
        </div>

        <div className="space-y-2 my-auto">
          <div className="font-display text-[22px] leading-[1.15] font-semibold tracking-tight">
            99.98% Uptime
            <span className="block text-[#D4FF33] mt-0.5">
              50+ Systems Shipped
            </span>
          </div>
          <p className="text-[11px] leading-snug text-white/65">
            Automated CI/CD pipelines, multi-region failover, and zero-downtime schema rollouts.
          </p>
        </div>

        <div className="flex items-center justify-between pt-2.5 border-t border-white/15">
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-white/80">
            <GitBranch className="w-3 h-3 text-[#D4FF33]" />
            <span>main • deployed</span>
          </div>
          <CheckCircle2 className="w-3.5 h-3.5 text-[#D4FF33]" />
        </div>
      </div>
    ),
  },
  {
    id: 'figma-tokens',
    theme: 'light',
    render: (actions) => (
      <div className="flex flex-col justify-between h-full p-4 text-[#0F1115]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#0B4F9F]" />
            <span className="font-mono-label text-[9px] text-[#0F1115]/60">
              FIGMA TOKENS
            </span>
          </div>
          <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-[#0F1115]/6 font-semibold">
            v4.2
          </span>
        </div>

        <div className="space-y-2 my-1">
          <div className="flex items-center gap-1.5">
            <span className="w-7 h-7 rounded-lg bg-[#0B4F9F] shadow-xs border border-black/10" />
            <span className="w-7 h-7 rounded-lg bg-[#3898EC] shadow-xs border border-black/10" />
            <span className="w-7 h-7 rounded-lg bg-[#D4FF33] shadow-xs border border-black/10" />
            <span className="w-7 h-7 rounded-lg bg-[#0F1115] shadow-xs border border-black/10" />
          </div>
          <div className="rounded-xl bg-[#0F1115]/[0.04] p-2 font-mono text-[9px] space-y-1 text-[#0F1115]/80">
            <div className="flex justify-between">
              <span>surface.glass</span>
              <span className="text-[#0B4F9F]">blur(20px)</span>
            </div>
            <div className="flex justify-between">
              <span>radius.pill</span>
              <span className="text-[#0B4F9F]">9999px</span>
            </div>
            <div className="flex justify-between">
              <span>space.unit</span>
              <span className="text-[#0B4F9F]">4px / 8px</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            actions?.onOpenFigma?.()
          }}
          className="w-full flex items-center justify-between px-3 py-1.5 rounded-full bg-[#0F1115] hover:bg-[#0B4F9F] text-white text-[10px] font-semibold transition-colors cursor-pointer"
        >
          <span>Open Figma UI</span>
          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-[#D4FF33] text-[#0F1115] text-[9px] font-mono">
            LIVE <ArrowUpRight className="w-2.5 h-2.5" />
          </span>
        </button>
      </div>
    ),
  },
  {
    id: 'edge-telemetry',
    theme: 'blue',
    render: () => (
      <div className="flex flex-col justify-between h-full p-4 text-white">
        <div className="flex items-center justify-between">
          <span className="font-mono-label text-[9px] text-white/75">
            EDGE LATENCY
          </span>
          <Activity className="w-3.5 h-3.5 text-[#D4FF33]" />
        </div>

        <div>
          <div className="font-display text-3xl font-bold tracking-tight">
            10<span className="text-lg font-medium text-[#D4FF33]">ms</span>
          </div>
          <div className="text-[11px] text-white/80 mt-0.5">
            Global API &amp; query response
          </div>
        </div>

        {/* Mini telemetry bars */}
        <div className="flex items-end gap-1.5 h-14 pt-2">
          {[42, 65, 50, 82, 58, 90, 74, 96, 68].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-md transition-all"
              style={{
                height: `${h}%`,
                background: i === 7 ? '#D4FF33' : 'rgba(255,255,255,0.34)',
              }}
            />
          ))}
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-white/75">
          <span>DOCKER • AWS</span>
          <span>520K REQ/DAY</span>
        </div>
      </div>
    ),
  },
  {
    id: 'rbac-billing',
    theme: 'light',
    render: () => (
      <div className="flex flex-col justify-between h-full p-4 text-[#0F1115]">
        <div className="flex items-center justify-between">
          <span className="font-mono-label text-[9px] text-[#0F1115]/55">
            ACCESS &amp; BILLING
          </span>
          <Lock className="w-3.5 h-3.5 text-[#0B4F9F]" />
        </div>

        <div className="my-1">
          <div className="font-display text-xl font-bold tracking-tight">
            RBAC Matrix
          </div>
          <p className="text-[10px] text-[#0F1115]/60">
            SSO, SAML &amp; metered billing
          </p>
        </div>

        <div className="space-y-1.5">
          {[
            { role: 'Org Owner', perm: 'Full Write', active: true },
            { role: 'Staff Eng', perm: 'Deploy + DB', active: true },
            { role: 'Auditor', perm: 'Read-Only', active: false },
          ].map((item) => (
            <div
              key={item.role}
              className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-[#0F1115]/[0.04] text-[10px]"
            >
              <span className="font-semibold">{item.role}</span>
              <span
                className={`font-mono text-[9px] px-1.5 py-0.5 rounded ${
                  item.active
                    ? 'bg-[#0B4F9F]/12 text-[#0B4F9F] font-semibold'
                    : 'bg-[#0F1115]/8 text-[#0F1115]/60'
                }`}
              >
                {item.perm}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-[#0F1115]/55">
          <span>STRIPE WEBHOOKS</span>
          <span className="text-emerald-600 font-semibold">200 OK</span>
        </div>
      </div>
    ),
  },
]

interface HeroCarousel3DProps {
  onOpenFigma?: () => void
  onOpenInfra?: () => void
}

export const HeroCarousel3D: React.FC<HeroCarousel3DProps> = ({
  onOpenFigma,
  onOpenInfra,
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [rotationOffset, setRotationOffset] = useState(0)
  const [activeIndex, setActiveIndex] = useState(3) // Center on dark/featured card initially
  const [isDragging, setIsDragging] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const dragStartX = useRef(0)
  const dragStartOffset = useRef(0)
  const velocityRef = useRef(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  // Subtle scroll-linked rotation tilt using Framer Motion useScroll + useTransform
  const scrollTilt = useSpring(useTransform(scrollYProgress, [0, 1], [-0.18, 0.22]), {
    stiffness: 120,
    damping: 22,
  })
  const [scrollDelta, setScrollDelta] = useState(0)

  useEffect(() => {
    return scrollTilt.on('change', (v) => setScrollDelta(v))
  }, [scrollTilt])

  // Gentle auto-rotation on desktop when idle
  useEffect(() => {
    let frameId: number
    let lastTime = performance.now()

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      if (!isDragging && !isHovered) {
        setRotationOffset((prev) => prev + dt * 0.14)
      }
      frameId = requestAnimationFrame(tick)
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [isDragging, isHovered])

  // Pointer drag handlers for desktop 3D arc
  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true)
    dragStartX.current = e.clientX
    dragStartOffset.current = rotationOffset
    velocityRef.current = 0
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return
    const dx = e.clientX - dragStartX.current
    const delta = -dx / 240
    velocityRef.current = delta
    setRotationOffset(dragStartOffset.current + delta)
  }

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging) return
    setIsDragging(false)
    try {
      ;(e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId)
    } catch {
      // ignore if already released
    }
  }

  // Mobile swipe handlers
  const mobileSwipeStart = useRef(0)
  const handleTouchStart = (e: React.TouchEvent) => {
    mobileSwipeStart.current = e.touches[0].clientX
  }
  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = e.changedTouches[0].clientX - mobileSwipeStart.current
    if (diff < -35) {
      setActiveIndex((prev) => (prev + 1) % SHOWCASE_CARDS.length)
    } else if (diff > 35) {
      setActiveIndex((prev) => (prev - 1 + SHOWCASE_CARDS.length) % SHOWCASE_CARDS.length)
    }
  }

  const total = SHOWCASE_CARDS.length
  const combinedOffset = rotationOffset + scrollDelta

  return (
    <div ref={containerRef} className="w-full relative select-none">
      {/* Desktop / Tablet: 3D Cylindrical Perspective Arc */}
      <div
        className={`hidden md:flex items-center justify-center relative h-[320px] lg:h-[340px] w-full overflow-visible ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{ perspective: '1350px' }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {SHOWCASE_CARDS.map((card, i) => {
            // Wrap index seamlessly around [-total/2, total/2]
            const rawDiff = (i - combinedOffset) % total
            const wrapped =
              rawDiff > total / 2
                ? rawDiff - total
                : rawDiff < -total / 2
                  ? rawDiff + total
                  : rawDiff
            const signed =
              wrapped < -total / 2 ? wrapped + total : wrapped

            // Cylindrical arc geometry matching the reference's sweeping 7-card ribbon
            const angleStep = 17 // degrees per card slot
            const angleDeg = signed * angleStep
            const angleRad = (angleDeg * Math.PI) / 180
            const radius = 560

            // Concave bowl / cylindrical curve facing the viewer
            const x = Math.sin(angleRad) * radius * 1.18
            const z = (1 - Math.cos(angleRad)) * 185 - Math.abs(signed) * 18
            const y = Math.abs(signed) * -4 // subtle upward wing lift like reference
            const rotateY = -angleDeg * 1.12
            const scale = Math.max(0.76, 1 - Math.abs(signed) * 0.055)
            const opacity = Math.max(0, 1 - Math.max(0, Math.abs(signed) - 2.6) * 0.65)
            const zIndex = Math.round(50 - Math.abs(signed) * 10)

            const surfaceClass =
              card.theme === 'dark'
                ? 'glass-card-ui-dark'
                : card.theme === 'blue'
                  ? 'bg-gradient-to-br from-[#1d73d2]/90 to-[#3898EC]/85 backdrop-blur-xl border border-white/45 shadow-[0_25px_50px_-12px_rgba(6,33,82,0.35),inset_0_1px_0_rgba(255,255,255,0.5)]'
                  : 'glass-card-ui'

            return (
              <div
                key={card.id}
                onClick={() => {
                  if (Math.abs(velocityRef.current) < 0.02) {
                    if (card.id === 'figma-tokens' && onOpenFigma) {
                      onOpenFigma()
                    } else if (card.id === 'db-topology' && onOpenInfra) {
                      onOpenInfra()
                    } else {
                      setRotationOffset(i)
                    }
                  }
                }}
                style={{
                  transform: `translate3d(${x}px, ${y}px, ${z}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                  transformStyle: 'preserve-3d',
                  transition: isDragging
                    ? 'none'
                    : 'opacity 0.25s ease',
                }}
                className={`absolute w-[212px] lg:w-[228px] h-[252px] lg:h-[268px] rounded-[24px] overflow-hidden ${surfaceClass} ${
                  card.id === 'figma-tokens' || card.id === 'db-topology'
                    ? 'cursor-pointer hover:ring-2 hover:ring-[#D4FF33]'
                    : 'hover:ring-2 hover:ring-white/60'
                }`}
              >
                {/* Specular top highlight rim */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent" />
                {card.render({ onOpenFigma, onOpenInfra })}
              </div>
            )
          })}
        </div>
      </div>

      {/* Mobile: Touch-Swipeable 3D Coverflow */}
      <div
        className="md:hidden relative h-[270px] w-full flex items-center justify-center overflow-hidden"
        style={{ perspective: '1000px' }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {SHOWCASE_CARDS.map((card, i) => {
          let offset = i - activeIndex
          if (offset > total / 2) offset -= total
          if (offset < -total / 2) offset += total

          const abs = Math.abs(offset)
          const isVisible = abs <= 2

          const surfaceClass =
            card.theme === 'dark'
              ? 'glass-card-ui-dark'
              : card.theme === 'blue'
                ? 'bg-gradient-to-br from-[#1d73d2]/90 to-[#3898EC]/85 backdrop-blur-xl border border-white/45 shadow-2xl'
                : 'glass-card-ui'

          return (
            <motion.div
              key={card.id}
              onClick={() => {
                if (i === activeIndex && card.id === 'figma-tokens' && onOpenFigma) {
                  onOpenFigma()
                } else if (i === activeIndex && card.id === 'db-topology' && onOpenInfra) {
                  onOpenInfra()
                } else {
                  setActiveIndex(i)
                }
              }}
              animate={{
                x: offset * 124,
                scale: offset === 0 ? 1 : abs === 1 ? 0.84 : 0.7,
                rotateY: offset * -22,
                zIndex: 30 - abs * 10,
                opacity: isVisible ? (offset === 0 ? 1 : 0.7) : 0,
              }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              className={`absolute w-[202px] sm:w-[220px] h-[246px] rounded-[24px] overflow-hidden cursor-pointer ${surfaceClass}`}
            >
              {card.render({ onOpenFigma, onOpenInfra })}
            </motion.div>
          )
        })}

        {/* Mobile quick navigation buttons */}
        <button
          type="button"
          aria-label="Previous card"
          onClick={() => setActiveIndex((prev) => (prev - 1 + total) % total)}
          className="absolute left-2 z-40 w-8 h-8 rounded-full glass-dark text-white flex items-center justify-center cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          aria-label="Next card"
          onClick={() => setActiveIndex((prev) => (prev + 1) % total)}
          className="absolute right-2 z-40 w-8 h-8 rounded-full glass-dark text-white flex items-center justify-center cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Mobile pagination dots */}
      <div className="flex md:hidden items-center justify-center gap-1.5 mt-2">
        {SHOWCASE_CARDS.map((card, i) => (
          <button
            key={card.id}
            type="button"
            aria-label={`View showcase card ${i + 1}`}
            onClick={() => setActiveIndex(i)}
            className={`h-1.5 rounded-full transition-all cursor-pointer ${
              i === activeIndex ? 'w-5 bg-[#D4FF33]' : 'w-1.5 bg-white/40'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
