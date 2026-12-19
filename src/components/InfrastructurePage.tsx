import React, { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion'
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  Database,
  ShieldCheck,
} from 'lucide-react'
import { HexMark } from './HexMark'
import {
  AwsLogo,
  CloudflareLogo,
  DockerLogo,
  DrizzleLogo,
  NodeJsLogo,
  PostgresLogo,
  PrismaLogo,
  RedisLogo,
  TelemetryLogo,
  TypeOrmLogo,
} from './BrandLogos'
import {
  NodeHardwareDiorama3D,
  type InfraLayerId,
} from './IsometricNode3D'

interface InfrastructurePageProps {
  onBack: () => void
  onBuildStack: () => void
}

type OrmKey = 'Drizzle ORM' | 'Prisma' | 'TypeORM'

const ORM_SNIPPETS: Record<OrmKey, string> = {
  'Drizzle ORM': `await db.select().from(orders).where(eq(orders.tenantId, ctx.orgId));`,
  Prisma: `await prisma.order.findMany({ where: { tenantId: ctx.orgId } });`,
  TypeORM: `await orderRepo.find({ where: { tenantId: ctx.orgId } });`,
}

interface LayerSpec {
  id: InfraLayerId
  index: string
  name: string
  vendor: string
  portTag: string
  linkOut: string
  incomingLink: string
  outgoingLink: string
  handles: string
  description: string
  threshold: number
}

const PIPELINE_LAYERS: LayerSpec[] = [
  {
    id: 'cloudflare',
    index: '01',
    name: 'Edge & Security Layer',
    vendor: 'Cloudflare',
    portTag: 'HTTPS :443',
    linkOut: 'TLS Request Stream →',
    incomingLink: 'Global Client Traffic (TLS 1.3)',
    outgoingLink: 'Authenticated Proxy → Docker (:8080)',
    handles:
      'Anycast DNS routing, WAF filtering, SSL termination, and R2 media delivery.',
    description:
      'HexraTech routes global traffic securely at the edge, blocks malicious requests, serves media from R2 object storage, and lowers latency before requests reach the server.',
    threshold: 0.0,
  },
  {
    id: 'docker',
    index: '02',
    name: 'Containerized Compute',
    vendor: 'Docker',
    portTag: ':3000 → :8080',
    linkOut: 'Container Bus →',
    incomingLink: 'Cloudflare Edge Tunnel (HTTPS :443)',
    outgoingLink: 'Isolated API, Auth & Worker Processes',
    handles:
      'Reproducible container images isolating API servers, auth services, and background workers.',
    description:
      'HexraTech packages APIs, background workers, and services into reproducible containers so applications behave identically across local development, staging, and production.',
    threshold: 0.13,
  },
  {
    id: 'nodejs',
    index: '03',
    name: 'Application & API Runtime',
    vendor: 'Node.js & TypeScript',
    portTag: 'REST / RPC',
    linkOut: 'Validated Payload →',
    incomingLink: 'Container Ingress (:3000)',
    outgoingLink: 'Typed Service Calls → Data Access Layer',
    handles:
      'Strict TypeScript request validation, rate limiting, and business logic execution.',
    description:
      'HexraTech builds clean, strongly typed API services with strict input validation, predictable error boundaries, and modular domain boundaries.',
    threshold: 0.27,
  },
  {
    id: 'orm',
    index: '04',
    name: 'Type-Safe Data Access Layer',
    vendor: 'Drizzle / Prisma / TypeORM',
    portTag: 'TS → SQL',
    linkOut: 'Parameterized SQL →',
    incomingLink: 'Validated Service Payloads',
    outgoingLink: 'Prepared Statements → PostgreSQL (:5432)',
    handles:
      'Compile-time query checking, schema typing, and versioned database migrations.',
    description:
      'HexraTech prevents schema drift and runtime bugs with strict type-safe queries, versioned migrations, and clean data models linking application code directly to the database.',
    threshold: 0.41,
  },
  {
    id: 'redis',
    index: '05',
    name: 'Cache & Background Queues',
    vendor: 'Redis',
    portTag: 'TCP :6379',
    linkOut: 'Cache Write / Async Flush →',
    incomingLink: 'Hot Reads & Background Jobs',
    outgoingLink: 'Batched State Persistence → PostgreSQL',
    handles:
      'In-memory session store, rate limiting, hot-path caching, and email/webhook queues.',
    description:
      'HexraTech offloads heavy tasks like emails, notifications, and webhooks to background queues and caches hot reads in memory so the core app stays fast under load.',
    threshold: 0.55,
  },
  {
    id: 'postgresql',
    index: '06',
    name: 'Primary Relational Database',
    vendor: 'PostgreSQL',
    portTag: 'PG :5432',
    linkOut: 'ACID COMMIT ✓',
    incomingLink: 'Parameterized SQL & Batched Worker Writes',
    outgoingLink: 'WAL Streaming Replication & Snapshots',
    handles:
      'Normalized tables, foreign-key constraints, composite indexes, and transactional integrity.',
    description:
      'HexraTech designs normalized, indexed relational schemas with strict integrity, foreign keys, and automated backups for SaaS platforms, booking systems, and business tools.',
    threshold: 0.69,
  },
  {
    id: 'aws',
    index: '07',
    name: 'Cloud Compute & Backups',
    vendor: 'AWS VPC & S3',
    portTag: 'MULTI-AZ',
    linkOut: 'Encrypted Snapshots →',
    incomingLink: 'PostgreSQL WAL & Media Uploads',
    outgoingLink: 'Cross-Region Disaster Recovery',
    handles:
      'Private VPC networking, encrypted S3 object backups, and automated failover instances.',
    description:
      'HexraTech provisions isolated private cloud networks, encrypted S3 archival snapshots, and multi-zone failover so production workloads stay resilient.',
    threshold: 0.82,
  },
  {
    id: 'telemetry',
    index: '08',
    name: 'CI/CD & Live Observability',
    vendor: 'GitHub & OpenTelemetry',
    portTag: 'CI/CD • OTEL',
    linkOut: 'HEALTHY DEPLOY ✓',
    incomingLink: 'Traces, Metrics & Zero-Downtime Rollouts',
    outgoingLink: 'Real-Time Latency & Alert Telemetry',
    handles:
      'Automated test gates, zero-downtime deployments, and distributed request tracing.',
    description:
      'HexraTech ships automated CI/CD pipelines paired with real-time trace telemetry so every query, API route, and deployment is measurable in production.',
    threshold: 0.92,
  },
]

// Curved S-bend SVG conduit across all 8 alternating nodes (viewBox 0 0 240 1000)
const DESKTOP_CURVED_PATH =
  'M 48 16 L 48 56 C 48 120, 192 120, 192 184 C 192 248, 48 248, 48 312 C 48 376, 192 376, 192 440 C 192 504, 48 504, 48 568 C 48 632, 192 632, 192 696 C 192 760, 48 760, 48 824 C 48 888, 192 888, 192 952 L 192 988'

// Curved circuit-wave SVG conduit along the left edge on mobile (viewBox 0 0 44 1000)
const MOBILE_CURVED_PATH =
  'M 22 10 C 36 55, 8 95, 22 140 C 36 185, 8 225, 22 270 C 36 315, 8 355, 22 400 C 36 445, 8 485, 22 530 C 36 575, 8 615, 22 660 C 36 705, 8 745, 22 790 C 36 835, 8 875, 22 920 C 32 955, 22 975, 22 990'

export const InfrastructurePage: React.FC<InfrastructurePageProps> = ({
  onBack,
  onBuildStack,
}) => {
  const pipelineRef = useRef<HTMLDivElement>(null)
  const desktopPathRef = useRef<SVGPathElement>(null)
  const mobilePathRef = useRef<SVGPathElement>(null)

  const [activeLayerIndex, setActiveLayerIndex] = useState<number>(0)
  const [expandedId, setExpandedId] = useState<InfraLayerId | null>(null)
  const [selectedOrm, setSelectedOrm] = useState<OrmKey>('Drizzle ORM')
  const [scrollPct, setScrollPct] = useState<number>(0)

  const [desktopPacket, setDesktopPacket] = useState({ x: 48, y: 16 })
  const [mobilePacket, setMobilePacket] = useState({ x: 22, y: 10 })

  const { scrollYProgress } = useScroll({
    target: pipelineRef,
    offset: ['start center', 'end center'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
  })

  useEffect(() => {
    const updatePackets = (v: number) => {
      const clamped = Math.max(0, Math.min(1, v))
      setScrollPct(clamped)

      // Determine active node index across all 8 layers
      let nextIdx = 0
      for (let i = PIPELINE_LAYERS.length - 1; i >= 0; i--) {
        if (clamped >= PIPELINE_LAYERS[i].threshold) {
          nextIdx = i
          break
        }
      }
      setActiveLayerIndex(nextIdx)

      // Evaluate exact (x, y) point along the curved SVG paths
      const dPath = desktopPathRef.current
      if (dPath) {
        const len = dPath.getTotalLength()
        const pt = dPath.getPointAtLength(clamped * len)
        setDesktopPacket({ x: pt.x, y: pt.y })
      }
      const mPath = mobilePathRef.current
      if (mPath) {
        const len = mPath.getTotalLength()
        const pt = mPath.getPointAtLength(clamped * len)
        setMobilePacket({ x: pt.x, y: pt.y })
      }
    }

    updatePackets(smoothProgress.get())
    return smoothProgress.on('change', updatePackets)
  }, [smoothProgress])

  const commitLocked = scrollPct >= 0.69

  return (
    <div
      className="min-h-screen relative text-[#0F1115] overflow-x-clip"
      style={{
        background:
          'linear-gradient(180deg, #073873 0%, #0B4F9F 12%, #247CD9 24%, #DCEAF9 44%, #F2F6FB 72%, #FFFFFF 100%)',
      }}
    >
      {/* Subtle Perspective Dot-Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255, 255, 255, 0.4) 1.1px, transparent 1.1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Top Sticky Apple-Glass Bar */}
      <header className="fixed top-3 sm:top-5 inset-x-0 z-50 px-3 sm:px-6 lg:px-10 pointer-events-none">
        <div className="max-w-[1280px] mx-auto">
          <nav
            aria-label="Infrastructure workflow navigation"
            className={`pointer-events-auto flex items-center justify-between gap-2 px-3 sm:px-4 py-2 rounded-full transition-all duration-300 ${
              scrollPct > 0.18 ? 'glass-nav-scrolled' : 'glass-nav'
            }`}
          >
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onBack}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  scrollPct > 0.18
                    ? 'bg-[#0F1115]/6 hover:bg-[#0F1115]/12 text-[#0F1115]'
                    : 'bg-white/15 hover:bg-white/25 text-white'
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">HexraTech</span>
              </button>

              <div className="hidden md:flex items-center gap-2 pl-1">
                <HexMark
                  className="w-5 h-5"
                  variant={scrollPct > 0.18 ? 'dark' : 'light'}
                />
                <span
                  className={`font-display font-semibold text-sm tracking-tight ${
                    scrollPct > 0.18 ? 'text-[#0F1115]' : 'text-white'
                  }`}
                >
                  Database &amp; Infra Pipeline
                </span>
              </div>
            </div>

            {/* Active Layer Indicator Pill */}
            <div className="hidden sm:flex items-center gap-1.5 font-mono text-[10.5px]">
              <span className="w-2 h-2 rounded-full bg-[#D4FF33]" />
              <span
                className={
                  scrollPct > 0.18 ? 'text-[#0F1115]/80' : 'text-white/90'
                }
              >
                {PIPELINE_LAYERS[activeLayerIndex].index} / 08 —{' '}
                {PIPELINE_LAYERS[activeLayerIndex].vendor}
              </span>
            </div>

            <button
              type="button"
              onClick={onBuildStack}
              className="inline-flex items-center gap-1.5 bg-[#D4FF33] hover:bg-[#dcff57] text-[#0F1115] font-mono-label text-[10px] sm:text-[10.5px] font-semibold px-3.5 py-2 rounded-full shadow-[0_6px_20px_-4px_rgba(212,255,51,0.55)] transition-colors cursor-pointer"
            >
              <span>BUILD YOUR STACK</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.3]" />
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Intro */}
      <section className="relative z-10 pt-28 sm:pt-36 pb-10 sm:pb-14 px-4 sm:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-dark text-white/95 font-mono-label text-[10.5px] mb-5"
          >
            <span className="w-2 h-2 rounded-full bg-[#D4FF33] shadow-[0_0_8px_#D4FF33]" />
            <span>8-LAYER PRODUCTION ARCHITECTURE</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-display font-semibold text-white text-[32px] sm:text-[48px] md:text-[56px] leading-[1.06] tracking-[-0.03em]"
          >
            How requests move through a HexraTech backend.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-4 text-white/82 text-[15px] sm:text-[17px] leading-[1.6] max-w-2xl mx-auto"
          >
            Trace a live request along the curved data-transfer pipeline from
            Cloudflare edge security through Docker, Node.js, ORM, Redis,
            PostgreSQL, AWS, and CI/CD telemetry.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-7 inline-flex items-center gap-2 font-mono text-[11px] text-[#D4FF33]"
          >
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            <span>SCROLL TO FOLLOW THE CURVED DATA CONDUIT</span>
          </motion.div>
        </div>
      </section>

      {/* Main 8-Stack Curved-Conduit Pipeline */}
      <section
        ref={pipelineRef}
        aria-label="Database and infrastructure pipeline"
        className="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-8 pb-20 sm:pb-24"
      >
        {/* DESKTOP CURVED S-BEND CONDUIT SPINE (lg+) */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[240px] z-0"
        >
          <svg
            viewBox="0 0 240 1000"
            preserveAspectRatio="none"
            className="w-full h-full overflow-visible"
          >
            {/* Base curved glass conduit */}
            <path
              d={DESKTOP_CURVED_PATH}
              fill="none"
              stroke="rgba(15, 17, 21, 0.14)"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d={DESKTOP_CURVED_PATH}
              fill="none"
              stroke="rgba(255, 255, 255, 0.5)"
              strokeWidth="1.5"
              strokeDasharray="6 8"
            />

            {/* Animated Electric Lime Curved Beam */}
            <motion.path
              ref={desktopPathRef}
              d={DESKTOP_CURVED_PATH}
              fill="none"
              stroke="#D4FF33"
              strokeWidth="4.5"
              strokeLinecap="round"
              style={{
                pathLength: smoothProgress,
                filter: 'drop-shadow(0 0 10px rgba(212,255,51,0.9))',
              }}
            />

            {/* Glowing Packet Dot riding along exact curve */}
            <g transform={`translate(${desktopPacket.x}, ${desktopPacket.y})`}>
              <circle cx="0" cy="0" r="12" fill="rgba(212, 255, 51, 0.32)" />
              <circle
                cx="0"
                cy="0"
                r="6"
                fill="#D4FF33"
                stroke="#0F1115"
                strokeWidth="2"
              />
            </g>
          </svg>
        </div>

        {/* MOBILE LEFT-EDGE CURVED CONDUIT (< lg) */}
        <div
          aria-hidden="true"
          className="lg:hidden pointer-events-none absolute top-0 bottom-0 left-2 sm:left-4 w-[44px] z-0"
        >
          <svg
            viewBox="0 0 44 1000"
            preserveAspectRatio="none"
            className="w-full h-full overflow-visible"
          >
            <path
              d={MOBILE_CURVED_PATH}
              fill="none"
              stroke="rgba(15, 17, 21, 0.16)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <motion.path
              ref={mobilePathRef}
              d={MOBILE_CURVED_PATH}
              fill="none"
              stroke="#D4FF33"
              strokeWidth="3.5"
              strokeLinecap="round"
              style={{
                pathLength: smoothProgress,
                filter: 'drop-shadow(0 0 8px rgba(212,255,51,0.85))',
              }}
            />
            <g transform={`translate(${mobilePacket.x}, ${mobilePacket.y})`}>
              <circle cx="0" cy="0" r="9" fill="rgba(212, 255, 51, 0.32)" />
              <circle
                cx="0"
                cy="0"
                r="4.5"
                fill="#D4FF33"
                stroke="#0F1115"
                strokeWidth="1.8"
              />
            </g>
          </svg>
        </div>

        {/* 8 Clean, Big 3D Container Rows */}
        <div className="relative z-10 space-y-14 sm:space-y-18 lg:space-y-24">
          {PIPELINE_LAYERS.map((layer, idx) => {
            const isActive = activeLayerIndex === idx
            const isExpanded = expandedId === layer.id
            const containerOnLeft = idx % 2 === 0
            const isFirstOnBlue = idx === 0

            return (
              <div
                key={layer.id}
                id={`infra-node-${layer.id}`}
                className="relative pl-10 sm:pl-14 lg:pl-0 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-center"
              >
                {/* BIG, UNCLUTTERED 3D STACK CONTAINER CARD */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45 }}
                  className={`${
                    containerOnLeft
                      ? 'lg:col-span-6 lg:col-start-1 lg:pr-6'
                      : 'lg:col-span-6 lg:col-start-7 lg:pl-6 lg:order-2'
                  }`}
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() =>
                      setExpandedId((prev) =>
                        prev === layer.id ? null : layer.id,
                      )
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setExpandedId((prev) =>
                          prev === layer.id ? null : layer.id,
                        )
                      }
                    }}
                    aria-expanded={isExpanded}
                    className="group relative flex flex-col items-center text-center cursor-pointer select-none"
                  >
                    {/* LARGE FLOATING 3D ISOMETRIC CONTAINER (NO CARD BG) */}
                    <NodeHardwareDiorama3D
                      layerId={layer.id}
                      isActive={isActive}
                      commitLocked={commitLocked}
                      selectedOrm={selectedOrm}
                    />

                    {/* SMALL CLEAN TEXT UNDER CONTAINER */}
                    <div className="mt-2 max-w-sm w-full flex flex-col items-center">
                      <div className="flex items-center justify-center gap-2">
                        <LayerVendorIcon
                          id={layer.id}
                          selectedOrm={selectedOrm}
                        />
                        <span
                          className={`font-display font-semibold text-[16px] sm:text-[18px] tracking-tight ${
                            isFirstOnBlue ? 'text-white' : 'text-[#0F1115]'
                          }`}
                        >
                          {layer.vendor}
                        </span>
                        <span className="font-mono text-[9.5px] font-semibold px-2 py-0.5 rounded-full bg-[#0F1115] text-[#D4FF33]">
                          {layer.portTag}
                        </span>
                      </div>

                      <div className="mt-1 flex items-center justify-center gap-2 font-mono text-[10.5px]">
                        <span
                          className={`font-semibold ${
                            isFirstOnBlue
                              ? isActive
                                ? 'text-[#D4FF33]'
                                : 'text-white/75'
                              : isActive
                                ? 'text-[#0B4F9F]'
                                : 'text-[#0F1115]/60'
                          }`}
                        >
                          {layer.linkOut}
                        </span>
                        <span
                          className={`inline-flex items-center gap-0.5 ${
                            isFirstOnBlue ? 'text-white/60' : 'text-[#0F1115]/45'
                          }`}
                        >
                          <span>• {isExpanded ? 'Hide' : 'Inspect'}</span>
                          <ChevronDown
                            className={`w-3 h-3 transition-transform ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </span>
                      </div>

                      {/* Minimal ORM Selector only on ORM node */}
                      {layer.id === 'orm' && (
                        <div className="mt-3 w-full space-y-2 text-left">
                          <div className="flex flex-wrap justify-center gap-1.5">
                            {(['Drizzle ORM', 'Prisma', 'TypeORM'] as OrmKey[]).map(
                              (orm) => {
                                const sel = selectedOrm === orm
                                return (
                                  <button
                                    key={orm}
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      setSelectedOrm(orm)
                                    }}
                                    className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                                      sel
                                        ? 'bg-[#0F1115] text-[#D4FF33]'
                                        : 'bg-[#0F1115]/8 text-[#0F1115]/75 hover:bg-[#0F1115]/14'
                                    }`}
                                  >
                                    {orm === 'Drizzle ORM' && (
                                      <DrizzleLogo className="w-3.5 h-3.5" />
                                    )}
                                    {orm === 'Prisma' && (
                                      <PrismaLogo className="w-3.5 h-3.5" />
                                    )}
                                    {orm === 'TypeORM' && (
                                      <TypeOrmLogo className="w-3.5 h-3.5" />
                                    )}
                                    <span>{orm}</span>
                                  </button>
                                )
                              },
                            )}
                          </div>
                          <pre className="px-3 py-2 rounded-xl bg-[#0F1115] text-[#A2D2FF] font-mono text-[10px] overflow-x-auto">
                            {ORM_SNIPPETS[selectedOrm]}
                          </pre>
                        </div>
                      )}

                      {/* Clean PostgreSQL ACID COMMIT confirmation pill */}
                      {layer.id === 'postgresql' && (
                        <div
                          className={`mt-2.5 inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono text-[10px] font-bold transition-all duration-300 ${
                            commitLocked
                              ? 'bg-[#0F1115] text-[#D4FF33] shadow-[0_10px_28px_-8px_rgba(212,255,51,0.6)]'
                              : 'bg-[#0F1115]/8 text-[#0F1115]/60'
                          }`}
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>
                            {commitLocked ? 'ACID COMMIT ✓' : 'WAL STANDBY'}
                          </span>
                        </div>
                      )}

                      {/* Optional Expandable Spec Strip on Click */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24 }}
                            className="overflow-hidden w-full text-left"
                          >
                            <div className="mt-3 space-y-2 text-xs">
                              <div className="rounded-xl bg-white/80 backdrop-blur-md p-2.5 text-[#0F1115]/85 shadow-xs">
                                {layer.handles}
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-[10px]">
                                <div className="rounded-lg bg-white/85 p-2 shadow-xs">
                                  <span className="block text-[8.5px] text-[#0F1115]/45">
                                    INBOUND
                                  </span>
                                  <span className="text-[#0B4F9F] font-semibold">
                                    {layer.incomingLink}
                                  </span>
                                </div>
                                <div className="rounded-lg bg-white/85 p-2 shadow-xs">
                                  <span className="block text-[8.5px] text-[#0F1115]/45">
                                    OUTBOUND
                                  </span>
                                  <span className="text-[#0F1115] font-semibold">
                                    {layer.outgoingLink}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>

                {/* CLEAN SIDE EXPLANATION CARD */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.08 }}
                  className={`${
                    containerOnLeft
                      ? 'lg:col-span-6 lg:col-start-7 lg:pl-6'
                      : 'lg:col-span-6 lg:col-start-1 lg:pr-6 lg:order-1'
                  }`}
                >
                  <div
                    className={`rounded-[24px] p-5 sm:p-7 transition-colors ${
                      isFirstOnBlue
                        ? 'glass-dark text-white'
                        : 'glass-light text-[#0F1115]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`inline-flex items-center gap-2 font-mono-label text-[10.5px] font-semibold ${
                          isFirstOnBlue ? 'text-[#D4FF33]' : 'text-[#0B4F9F]'
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D4FF33]" />
                        <span>LAYER {layer.index}</span>
                      </span>
                      {isActive && (
                        <span className="inline-flex items-center gap-1 font-mono text-[9.5px] font-semibold px-2 py-0.5 rounded-full bg-[#D4FF33] text-[#0F1115]">
                          <Check className="w-3 h-3" />
                          ACTIVE
                        </span>
                      )}
                    </div>

                    <h2 className="font-display font-semibold text-[22px] sm:text-[26px] leading-[1.15] tracking-[-0.025em]">
                      {layer.name}
                    </h2>

                    <p
                      className={`mt-3 text-[14px] sm:text-[15px] leading-[1.6] ${
                        isFirstOnBlue ? 'text-white/85' : 'text-[#0F1115]/70'
                      }`}
                    >
                      {layer.description}
                    </p>
                  </div>
                </motion.div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Closing Apple-Glass CTA Card */}
      <section className="relative z-10 px-4 sm:px-8 pb-20 sm:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="max-w-[920px] mx-auto rounded-[28px] sm:rounded-[34px] p-7 sm:p-12 glass-light text-center relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[380px] h-[220px] rounded-full bg-[#3898EC]/18 blur-[80px]"
          />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 font-mono-label text-[10.5px] font-semibold text-[#0B4F9F] mb-4">
              <Database className="w-3.5 h-3.5" />
              <span>ARCHITECTURE &amp; DATABASE ENGINEERING</span>
            </div>

            <h2 className="font-display font-semibold text-[28px] sm:text-[40px] leading-[1.12] tracking-[-0.03em] text-[#0F1115] max-w-2xl mx-auto">
              Ready to architect a resilient backend and database pipeline?
            </h2>

            <p className="mt-3.5 text-[14.5px] sm:text-[16px] leading-[1.6] text-[#0F1115]/68 max-w-xl mx-auto">
              From schema design and query optimization to containerized
              deployment across Cloudflare, Docker, Redis, PostgreSQL, and AWS.
            </p>

            <div className="mt-8 flex justify-center">
              <motion.button
                type="button"
                onClick={onBuildStack}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#D4FF33] hover:bg-[#dcff57] text-[#0F1115] font-mono-label text-[11px] sm:text-[11.5px] font-semibold shadow-[0_12px_28px_-6px_rgba(212,255,51,0.65)] transition-colors cursor-pointer"
              >
                <span>BUILD YOUR STACK</span>
                <span className="w-8 h-8 rounded-full bg-[#0F1115] text-white flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                </span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  )
}

const LayerVendorIcon: React.FC<{ id: InfraLayerId; selectedOrm: OrmKey }> = ({
  id,
  selectedOrm,
}) => {
  if (id === 'cloudflare') return <CloudflareLogo className="w-7 h-7" />
  if (id === 'docker') return <DockerLogo className="w-7 h-7" />
  if (id === 'nodejs') return <NodeJsLogo className="w-7 h-7" />
  if (id === 'orm') {
    if (selectedOrm === 'Prisma') return <PrismaLogo className="w-6 h-6" />
    if (selectedOrm === 'TypeORM') return <TypeOrmLogo className="w-6 h-6" />
    return <DrizzleLogo className="w-6 h-6" />
  }
  if (id === 'redis') return <RedisLogo className="w-7 h-7" />
  if (id === 'postgresql') return <PostgresLogo className="w-7 h-7" />
  if (id === 'aws') return <AwsLogo className="w-7 h-7" />
  return <TelemetryLogo className="w-7 h-7" />
}
