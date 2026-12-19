import React, { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion'
import {
  ArrowUpRight,
  Database,
  Globe,
  Layers,
  LayoutGrid,
  Palette,
  Smartphone,
} from 'lucide-react'
import {
  SERVICES_DATA,
  type ServiceCategory,
  type ServiceItem,
} from '../data/hexratechData'

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  'custom-websites': <Globe className="w-5 h-5" />,
  'saas-platforms': <LayoutGrid className="w-5 h-5" />,
  'mobile-apps': <Smartphone className="w-5 h-5" />,
  'database-systems': <Database className="w-5 h-5" />,
  'ui-ux-design': <Layers className="w-5 h-5" />,
  'figma-design-systems': (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.9">
      <path d="M9 3h3v6H9a3 3 0 0 1 0-6Z" />
      <path d="M12 3h3a3 3 0 0 1 0 6h-3V3Z" />
      <path d="M12 12a3 3 0 1 1 6 0 3 3 0 0 1-6 0Z" />
      <path d="M6 12a3 3 0 0 1 3-3h3v6H9a3 3 0 0 1-3-3Z" />
      <path d="M6 18a3 3 0 0 1 3-3h3v3a3 3 0 0 1-6 0Z" />
    </svg>
  ),
  'brand-graphics': <Palette className="w-5 h-5" />,
}

const FILTER_TABS: { id: ServiceCategory; label: string; count: number }[] = [
  { id: 'all', label: 'ALL DISCIPLINES', count: 7 },
  { id: 'engineering', label: 'ENGINEERING', count: 3 },
  { id: 'infrastructure', label: 'DATA & INFRA', count: 1 },
  { id: 'design', label: 'PRODUCT DESIGN', count: 3 },
]

interface ServiceTiltCardProps {
  service: ServiceItem
  isWide?: boolean
  onSelectService: (serviceTitle: string) => void
  onOpenFigma?: () => void
  onOpenUiUx?: () => void
  onOpenInfra?: () => void
  onOpenBrandGraphics?: () => void
  onOpenSaas?: () => void
}

const ServiceTiltCard: React.FC<ServiceTiltCardProps> = ({
  service,
  isWide = false,
  onSelectService,
  onOpenFigma,
  onOpenUiUx,
  onOpenInfra,
  onOpenBrandGraphics,
  onOpenSaas,
}) => {
  const cardRef = useRef<HTMLDivElement>(null)
  const isFigmaCard = service.id === 'figma-design-systems' && !!onOpenFigma
  const isUiUxCard = service.id === 'ui-ux-design' && !!onOpenUiUx
  const isInfraCard = service.id === 'database-systems' && !!onOpenInfra
  const isBrandCard = service.id === 'brand-graphics' && !!onOpenBrandGraphics
  const isSaasCard = service.id === 'saas-platforms' && !!onOpenSaas

  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const sheenX = useMotionValue(50)
  const sheenY = useMotionValue(50)

  const rotateX = useSpring(rawRotateX, { stiffness: 240, damping: 22 })
  const rotateY = useSpring(rawRotateY, { stiffness: 240, damping: 22 })

  const specularBg = useMotionTemplate`radial-gradient(380px circle at ${sheenX}% ${sheenY}%, rgba(255, 255, 255, 0.72), rgba(56, 152, 236, 0.08) 42%, transparent 72%)`

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) {
      return
    }
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height

    rawRotateY.set((px - 0.5) * 10)
    rawRotateX.set((0.5 - py) * 10)
    sheenX.set(px * 100)
    sheenY.set(py * 100)
  }

  const handleMouseLeave = () => {
    rawRotateX.set(0)
    rawRotateY.set(0)
    sheenX.set(50)
    sheenY.set(50)
  }

  const iconBadgeStyles =
    service.accent === 'lime'
      ? 'bg-[#D4FF33] text-[#0F1115]'
      : service.accent === 'obsidian'
        ? 'bg-[#0F1115] text-white'
        : 'bg-gradient-to-br from-[#0B4F9F] to-[#3898EC] text-white'

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35 }}
      className={isWide ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'}
      style={{ perspective: '1000px' }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={
          isFigmaCard
            ? onOpenFigma
            : isUiUxCard
              ? onOpenUiUx
              : isInfraCard
                ? onOpenInfra
                : isBrandCard
                  ? onOpenBrandGraphics
                  : isSaasCard
                    ? onOpenSaas
                    : undefined
        }
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`group relative h-full rounded-[24px] sm:rounded-[28px] p-5 sm:p-7 glass-light transition-shadow duration-300 hover:shadow-[0_28px_64px_-16px_rgba(11,79,159,0.16),0_8px_24px_-6px_rgba(15,17,21,0.06)] overflow-hidden flex flex-col justify-between ${
          isFigmaCard || isUiUxCard || isInfraCard || isBrandCard || isSaasCard
            ? 'cursor-pointer ring-1 ring-[#0B4F9F]/20'
            : ''
        }`}
      >
        {/* Dynamic specular light sheen tracking cursor */}
        <motion.div
          aria-hidden="true"
          style={{ background: specularBg }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        {/* Crisp top specular border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
        />

        <div className="relative z-10">
          {/* Top row: Icon + Index & Category */}
          <div className="flex items-start justify-between gap-4">
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-105 ${iconBadgeStyles}`}
            >
              {SERVICE_ICONS[service.id]}
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono-label text-[10px] font-semibold px-2.5 py-1 rounded-full bg-[#0F1115]/[0.05] text-[#0F1115]/65">
                {service.categoryLabel}
              </span>
              <span className="font-mono text-[11px] font-semibold text-[#0F1115]/35">
                {service.index}
              </span>
            </div>
          </div>

          {/* Title & Description */}
          <h3 className="mt-6 font-display font-semibold text-[22px] sm:text-[24px] tracking-[-0.025em] text-[#0F1115]">
            {service.title}
          </h3>
          <p className="mt-2.5 text-[14px] sm:text-[14.5px] leading-[1.58] text-[#0F1115]/68">
            {service.description}
          </p>
        </div>

        {/* Deliverables + Action Row */}
        <div className="relative z-10 mt-6 pt-5 border-t border-[#0F1115]/8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {service.deliverables.map((item) => (
              <span
                key={item}
                className="font-mono text-[10.5px] px-2.5 py-1 rounded-full bg-white/80 border border-[#0F1115]/8 text-[#0F1115]/75"
              >
                {item}
              </span>
            ))}
          </div>

          {isFigmaCard ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onOpenFigma?.()
              }}
              aria-label="Open interactive Figma Design System Studio"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0F1115] hover:bg-[#0B4F9F] text-[#D4FF33] hover:text-white font-mono-label text-[10px] font-semibold transition-colors cursor-pointer"
            >
              <span>OPEN FIGMA UI</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          ) : isUiUxCard ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onOpenUiUx?.()
              }}
              aria-label="Open interactive 3D UI/UX Responsive Showcase"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#D4FF33] hover:bg-[#0B4F9F] text-[#0F1115] hover:text-white font-mono-label text-[10px] font-semibold transition-colors cursor-pointer"
            >
              <span>3D UI/UX STAGE</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          ) : isInfraCard ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onOpenInfra?.()
              }}
              aria-label="Open interactive Database and Infrastructure Pipeline"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0F1115] hover:bg-[#0B4F9F] text-[#D4FF33] hover:text-white font-mono-label text-[10px] font-semibold transition-colors cursor-pointer"
            >
              <span>INFRA PIPELINE</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          ) : isBrandCard ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onOpenBrandGraphics?.()
              }}
              aria-label="Open interactive Brand and Graphics Studio"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0F1115] hover:bg-[#0B4F9F] text-[#D4FF33] hover:text-white font-mono-label text-[10px] font-semibold transition-colors cursor-pointer"
            >
              <span>BRAND STUDIO</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          ) : isSaasCard ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onOpenSaas?.()
              }}
              aria-label="Open SaaS booking and escrow platform"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#D4FF33] hover:bg-[#0B4F9F] text-[#0F1115] hover:text-white font-mono-label text-[10px] font-semibold transition-colors cursor-pointer"
            >
              <span>OPEN SAAS PLATFORM</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onSelectService(service.title)}
              aria-label={`Scope a ${service.title} project`}
              className="inline-flex items-center gap-1.5 font-mono-label text-[10px] font-semibold text-[#0F1115] group-hover:text-[#0B4F9F] transition-colors cursor-pointer"
            >
              <span>{service.metric}</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void
  onOpenFigma: () => void
  onOpenUiUx: () => void
  onOpenInfra: () => void
  onOpenBrandGraphics: () => void
  onOpenSaas: () => void
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
  onOpenFigma,
  onOpenUiUx,
  onOpenInfra,
  onOpenBrandGraphics,
  onOpenSaas,
}) => {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all')

  const filteredServices =
    activeFilter === 'all'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((item) => item.category === activeFilter)

  return (
    <section
      id="services"
      className="relative py-16 sm:py-28 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, rgba(255,255,255,.34) 0%, rgba(242,246,251,.24) 45%, rgba(237,244,252,.32) 100%)',
        WebkitBackdropFilter: 'blur(18px) saturate(170%)',
        backdropFilter: 'blur(18px) saturate(170%)',
      }}
    >
      {/* Subtle architectural radial glow behind glass bento */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-[#3898EC]/12 blur-[120px]"
      />

      <div className="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-8">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono-label text-[11px] font-medium text-[#0B4F9F] mb-3 sm:mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0B4F9F]" />
              <span>CORE SERVICES</span>
            </div>
            <h2 className="font-display font-semibold text-[28px] sm:text-[44px] leading-[1.12] sm:leading-[1.1] tracking-[-0.03em] text-[#0F1115]">
              Seven core disciplines under one engineering roof.
            </h2>
            <p className="mt-3 sm:mt-3.5 text-[14.5px] sm:text-[16px] leading-[1.6] text-[#0F1115]/68 max-w-xl">
              From distributed PostgreSQL schemas to multi-brand Figma token
              libraries, every layer is designed and shipped by senior teams.
            </p>
          </div>

          {/* Filterable Glass Pill Tabs */}
          <div
            role="tablist"
            aria-label="Filter core services"
            className="w-full sm:w-auto inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full glass-light self-start lg:self-end"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative px-3 sm:px-3.5 py-2 rounded-full font-mono-label text-[10px] sm:text-[10.5px] font-semibold transition-all cursor-pointer ${isActive
                    ? 'bg-[#0F1115] text-white shadow-sm'
                    : 'text-[#0F1115]/65 hover:text-[#0F1115] hover:bg-white/60'
                    }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`ml-1.5 text-[9.5px] ${isActive ? 'text-[#D4FF33]' : 'text-[#0F1115]/40'
                      }`}
                  >
                    {tab.count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Interactive 3D-Tilt Apple Glass Bento Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => (
              <ServiceTiltCard
                key={service.id}
                service={service}
                isWide={activeFilter === 'all' && idx === 1}
                onSelectService={onSelectService}
                onOpenFigma={onOpenFigma}
                onOpenUiUx={onOpenUiUx}
                onOpenInfra={onOpenInfra}
                onOpenBrandGraphics={onOpenBrandGraphics}
                onOpenSaas={onOpenSaas}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
