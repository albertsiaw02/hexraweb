import React from 'react'
import { motion } from 'framer-motion'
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

export type InfraLayerId =
  | 'cloudflare'
  | 'docker'
  | 'nodejs'
  | 'orm'
  | 'redis'
  | 'postgresql'
  | 'aws'
  | 'telemetry'

interface OverviewProps {
  activeLayerIndex: number
  onSelectLayer: (id: InfraLayerId) => void
}

/**
 * Clean isometric 3D hub-and-spoke overview diagram with real brand emblems.
 */
export const IsometricArchitectureOverview: React.FC<OverviewProps> = ({
  activeLayerIndex,
  onSelectLayer,
}) => {
  return (
    <div className="max-w-[1060px] mx-auto px-4 sm:px-8 mb-14 sm:mb-20">
      <div className="relative rounded-[28px] sm:rounded-[34px] p-4 sm:p-7 bg-white/82 backdrop-blur-2xl border border-white/80 shadow-[0_28px_70px_-18px_rgba(7,35,82,0.28),inset_0_1px_0_rgba(255,255,255,0.95)] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4 px-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#D4FF33] ring-2 ring-[#0F1115]/15" />
            <span className="font-mono-label text-[10px] sm:text-[10.5px] font-semibold text-[#0B4F9F]">
              3D ISOMETRIC ARCHITECTURE OVERVIEW
            </span>
          </div>
          <span className="font-mono text-[10px] text-[#0F1115]/50">
            CLICK A 3D STACK TO JUMP
          </span>
        </div>

        <div className="relative w-full rounded-[22px] bg-gradient-to-br from-[#F4F8FD] via-[#EEF4FC] to-[#E6EFFA] border border-[#0B4F9F]/10 overflow-hidden">
          <svg
            viewBox="0 0 820 400"
            className="w-full h-auto block select-none"
            fill="none"
          >
            <defs>
              <pattern
                id="isoGridPattern"
                width="48"
                height="28"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M24 0L48 14L24 28L0 14Z"
                  stroke="#0B4F9F"
                  strokeOpacity="0.09"
                  strokeWidth="0.9"
                />
              </pattern>
              <filter id="softIsoShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="-8" dy="14" stdDeviation="8" floodColor="#0B4F9F" floodOpacity="0.16" />
              </filter>
            </defs>

            <rect width="820" height="400" fill="url(#isoGridPattern)" />

            {/* Curved / Non-straight Isometric Conduit Paths */}
            <path
              d="M175 276 Q 275 280, 355 215"
              stroke={activeLayerIndex === 0 ? '#D4FF33' : '#1D63ED'}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M352 184 Q 290 165, 240 120"
              stroke={activeLayerIndex === 2 || activeLayerIndex === 3 ? '#D4FF33' : '#1D63ED'}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M468 184 Q 535 162, 595 125"
              stroke={activeLayerIndex === 5 ? '#D4FF33' : '#1D63ED'}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M468 220 Q 535 235, 585 275"
              stroke={activeLayerIndex === 4 ? '#D4FF33' : '#1D63ED'}
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* CENTRAL 3D NODE: Docker Container Hub */}
            <g
              onClick={() => onSelectLayer('docker')}
              className="cursor-pointer"
              filter="url(#softIsoShadow)"
            >
              <ellipse cx="410" cy="226" rx="76" ry="38" fill="#0B4F9F" />
              <ellipse cx="410" cy="218" rx="76" ry="38" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.5" />
              {[0, 1, 2, 3].map((tier) => (
                <g key={tier} transform={`translate(0, ${-tier * 20})`}>
                  <path d="M410 146L458 168 410 190 362 168Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="0.9" />
                  <path d="M362 168v15l48 22v-15l-48-22Z" fill="#1E293B" />
                  <path d="M458 168v15l-48 22v-15l48-22Z" fill="#3B82F6" />
                  <circle cx="375" cy="180" r="1.8" fill="#D4FF33" />
                </g>
              ))}
              <path d="M410 86L458 108 410 130 362 108Z" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="1.2" />
            </g>

            {/* Bottom-Left: Cloudflare Edge Glass Dome */}
            <g
              onClick={() => onSelectLayer('cloudflare')}
              className="cursor-pointer"
              filter="url(#softIsoShadow)"
            >
              <ellipse cx="168" cy="284" rx="58" ry="29" fill="#0B4F9F" />
              <ellipse cx="168" cy="276" rx="58" ry="29" fill="#F8FAFC" stroke="#93C5FD" strokeWidth="1.4" />
              <path
                d="M136 270v-54a32 14 0 0 1 64 0v54a32 14 0 0 1-64 0Z"
                fill="rgba(56, 152, 236, 0.25)"
                stroke="#FFFFFF"
                strokeWidth="1.3"
              />
              <ellipse cx="168" cy="216" rx="32" ry="14" fill="rgba(255,255,255,0.4)" stroke="#BAE6FD" />
            </g>

            {/* Top-Left: Node.js & ORM Pedestal */}
            <g
              onClick={() => onSelectLayer('orm')}
              className="cursor-pointer"
              filter="url(#softIsoShadow)"
            >
              <ellipse cx="222" cy="122" rx="44" ry="22" fill="#1D63ED" />
              <ellipse cx="222" cy="115" rx="44" ry="22" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.2" />
            </g>

            {/* Bottom-Right: Redis Container Crate */}
            <g
              onClick={() => onSelectLayer('redis')}
              className="cursor-pointer"
              filter="url(#softIsoShadow)"
            >
              <path d="M615 236L668 261 615 286 562 261Z" fill="#60A5FA" stroke="#1D63ED" strokeWidth="1.2" />
              <path d="M562 261v36l53 25v-36l-53-25Z" fill="#2563EB" />
              <path d="M668 261v36l-53 25v-36l53-25Z" fill="#1D4ED8" />
            </g>

            {/* Top-Right: PostgreSQL 3D Vault Rack */}
            <g
              onClick={() => onSelectLayer('postgresql')}
              className="cursor-pointer"
              filter="url(#softIsoShadow)"
            >
              <path d="M618 42L664 64 618 86 572 64Z" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="1.2" />
              <path d="M572 64v68l46 22V86l-46-22Z" fill="#3B82F6" />
              <path d="M664 64v68l-46 22V86l46-22Z" fill="#1D4ED8" />
              {[82, 100, 118].map((yPos) => (
                <circle key={yPos} cx="578" cy={yPos} r="2" fill="#D4FF33" />
              ))}
            </g>
          </svg>

          {/* Clean Real Logo Callout Badges */}
          <button
            type="button"
            onClick={() => onSelectLayer('cloudflare')}
            className="hidden sm:flex items-center gap-2 absolute left-[6%] bottom-[24%] px-3 py-2 rounded-2xl bg-white/95 border border-white shadow-lg hover:scale-105 transition-transform cursor-pointer"
          >
            <CloudflareLogo className="w-6 h-6" />
            <span className="font-display font-bold text-xs text-[#0F1115]">Cloudflare</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectLayer('docker')}
            className="hidden sm:flex items-center gap-2 absolute left-[43%] top-[7%] px-3 py-2 rounded-2xl bg-white/95 border border-white shadow-lg hover:scale-105 transition-transform cursor-pointer"
          >
            <DockerLogo className="w-6 h-6" />
            <span className="font-display font-bold text-xs text-[#0F1115]">Docker</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectLayer('orm')}
            className="hidden sm:flex items-center gap-2 absolute left-[15%] top-[10%] px-3 py-2 rounded-2xl bg-white/95 border border-white shadow-lg hover:scale-105 transition-transform cursor-pointer"
          >
            <DrizzleLogo className="w-5 h-5" />
            <span className="font-display font-bold text-xs text-[#0F1115]">ORM Layer</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectLayer('redis')}
            className="hidden sm:flex items-center gap-2 absolute right-[6%] bottom-[16%] px-3 py-2 rounded-2xl bg-white/95 border border-white shadow-lg hover:scale-105 transition-transform cursor-pointer"
          >
            <RedisLogo className="w-6 h-6" />
            <span className="font-display font-bold text-xs text-[#0F1115]">Redis</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectLayer('postgresql')}
            className="hidden sm:flex items-center gap-2 absolute right-[7%] top-[9%] px-3 py-2 rounded-2xl bg-white/95 border border-white shadow-lg hover:scale-105 transition-transform cursor-pointer"
          >
            <PostgresLogo className="w-6 h-6" />
            <span className="font-display font-bold text-xs text-[#0F1115]">PostgreSQL</span>
          </button>
        </div>

        {/* Mobile Quick Jump Strip */}
        <div className="sm:hidden flex flex-wrap justify-center gap-1.5 mt-3">
          {[
            { id: 'cloudflare' as const, label: 'Cloudflare', icon: <CloudflareLogo className="w-4 h-4" /> },
            { id: 'docker' as const, label: 'Docker', icon: <DockerLogo className="w-4 h-4" /> },
            { id: 'nodejs' as const, label: 'Node.js', icon: <NodeJsLogo className="w-4 h-4" /> },
            { id: 'orm' as const, label: 'ORM', icon: <DrizzleLogo className="w-4 h-4" /> },
            { id: 'redis' as const, label: 'Redis', icon: <RedisLogo className="w-4 h-4" /> },
            { id: 'postgresql' as const, label: 'PostgreSQL', icon: <PostgresLogo className="w-4 h-4" /> },
            { id: 'aws' as const, label: 'AWS', icon: <AwsLogo className="w-4 h-4" /> },
            { id: 'telemetry' as const, label: 'CI/CD', icon: <TelemetryLogo className="w-4 h-4" /> },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectLayer(item.id)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white border border-[#0F1115]/10 text-[10.5px] font-semibold text-[#0F1115] shadow-xs cursor-pointer"
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

interface NodeDioramaProps {
  layerId: InfraLayerId
  isActive: boolean
  commitLocked?: boolean
  selectedOrm?: 'Drizzle ORM' | 'Prisma' | 'TypeORM'
}

/**
 * Large, uncluttered 3D Isometric Hardware Container Diorama for each stack layer.
 */
export const NodeHardwareDiorama3D: React.FC<NodeDioramaProps> = ({
  layerId,
  isActive,
  commitLocked = false,
  selectedOrm = 'Drizzle ORM',
}) => {
  return (
    <motion.div
      whileHover={{ rotateX: 4, rotateY: -6, scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      style={{ perspective: '950px', transformStyle: 'preserve-3d' }}
      className="relative w-full h-[240px] sm:h-[290px] flex items-center justify-center"
    >
      {/* Big Floating 3D Isometric Hardware Form (no background box) */}
      <div className="relative z-10 flex items-center justify-center w-full h-full">
        {layerId === 'cloudflare' && (
          <div className="relative flex items-center justify-center">
            <svg viewBox="0 0 220 175" className="w-[260px] sm:w-[315px] h-auto drop-shadow-[0_24px_38px_rgba(7,25,64,0.34)]">
              <ellipse cx="110" cy="142" rx="76" ry="26" fill="#0B4F9F" />
              <ellipse cx="110" cy="132" rx="76" ry="26" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.6" />
              <ellipse cx="110" cy="129" rx="48" ry="16" fill="#3898EC" fillOpacity="0.22" />
              <path
                d="M62 126V58a48 18 0 0 1 96 0v68a48 18 0 0 1-96 0Z"
                fill="rgba(56, 152, 236, 0.28)"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <ellipse cx="110" cy="58" rx="48" ry="18" fill="rgba(255,255,255,0.5)" stroke="#BAE6FD" strokeWidth="1.5" />
              <circle cx="48" cy="132" r="6" fill={isActive ? '#D4FF33' : '#3898EC'} stroke="#0F1115" strokeWidth="1.6" />
            </svg>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[68%] p-3.5 rounded-2xl bg-white/95 shadow-xl">
              <CloudflareLogo className="w-12 h-12 sm:w-14 sm:h-14" />
            </div>
          </div>
        )}

        {layerId === 'docker' && (
          <div className="relative flex items-center justify-center">
            <svg viewBox="0 0 230 175" className="w-[270px] sm:w-[325px] h-auto drop-shadow-[0_24px_38px_rgba(29,99,237,0.28)]">
              <path d="M115 36L194 74 115 112 36 74Z" fill="#60A5FA" stroke="#1D63ED" strokeWidth="1.6" />
              <path d="M36 74v60l79 38v-60L36 74Z" fill="#2563EB" />
              <path d="M194 74v60l-79 38v-60l79-38Z" fill="#1D4ED8" />
              <line x1="62" y1="88" x2="62" y2="144" stroke="#93C5FD" strokeWidth="2.5" />
              <line x1="88" y1="100" x2="88" y2="156" stroke="#93C5FD" strokeWidth="2.5" />
              {[0, 1, 2].map((i) => (
                <g key={i} transform={`translate(${58 + i * 32}, ${30 + i * 11})`}>
                  <path d="M18 0L36 9 18 18 0 9Z" fill="#FFFFFF" />
                  <path d="M0 9v18l18 9V18L0 9Z" fill="#BAE6FD" />
                  <path d="M36 9v18l-18 9V18l18-9Z" fill="#3898EC" />
                </g>
              ))}
              <circle cx="52" cy="112" r="5" fill={isActive ? '#D4FF33' : '#22C55E'} stroke="#0F1115" strokeWidth="1.4" />
            </svg>
            <div className="absolute right-2 bottom-2 p-3 rounded-2xl bg-white/95 shadow-xl">
              <DockerLogo className="w-11 h-11 sm:w-13 sm:h-13" />
            </div>
          </div>
        )}

        {layerId === 'nodejs' && (
          <div className="relative flex items-center justify-center">
            <svg viewBox="0 0 220 175" className="w-[260px] sm:w-[315px] h-auto drop-shadow-[0_24px_38px_rgba(15,17,21,0.24)]">
              <ellipse cx="110" cy="144" rx="70" ry="22" fill="#0F1115" />
              <ellipse cx="110" cy="136" rx="70" ry="22" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.4" />
              <path d="M110 34L158 56V112L110 134L62 112V56L110 34Z" fill="#1E293B" stroke="#68A063" strokeWidth="2" />
              <path d="M110 34L158 56L110 78L62 56L110 34Z" fill="#334155" />
              <path d="M110 78L158 56V112L110 134V78Z" fill="#0F172A" />
              <circle cx="76" cy="96" r="5" fill={isActive ? '#D4FF33' : '#68A063'} />
            </svg>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[58%] p-3 rounded-2xl bg-white/95 shadow-xl">
              <NodeJsLogo className="w-12 h-12 sm:w-14 sm:h-14" />
            </div>
          </div>
        )}

        {layerId === 'orm' && (
          <div className="relative flex items-center justify-center">
            <svg viewBox="0 0 220 175" className="w-[260px] sm:w-[315px] h-auto drop-shadow-[0_24px_38px_rgba(15,17,21,0.24)]">
              <ellipse cx="110" cy="142" rx="72" ry="24" fill="#1E293B" />
              <ellipse cx="110" cy="134" rx="72" ry="24" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
              <path d="M110 40L166 67 110 94 54 67Z" fill="#D4FF33" stroke="#0F1115" strokeWidth="1.5" />
              <path d="M54 67v46l56 27V94L54 67Z" fill="#0F1115" />
              <path d="M166 67v46l-56 27V94l56-27Z" fill="#334155" />
            </svg>
            <div className="absolute right-2 bottom-2 p-3 rounded-2xl bg-white/95 shadow-xl">
              {selectedOrm === 'Drizzle ORM' && <DrizzleLogo className="w-11 h-11 sm:w-12 sm:h-12" />}
              {selectedOrm === 'Prisma' && <PrismaLogo className="w-11 h-11 sm:w-12 sm:h-12" />}
              {selectedOrm === 'TypeORM' && <TypeOrmLogo className="w-11 h-11 sm:w-12 sm:h-12" />}
            </div>
          </div>
        )}

        {layerId === 'redis' && (
          <div className="relative flex items-center justify-center">
            <svg viewBox="0 0 220 175" className="w-[260px] sm:w-[315px] h-auto drop-shadow-[0_24px_38px_rgba(220,38,38,0.26)]">
              {[0, 1, 2].map((s) => (
                <g key={s} transform={`translate(0, ${-s * 22})`}>
                  <path
                    d="M110 86L176 113 110 140 44 113Z"
                    fill={s === 2 ? '#FF4438' : '#DC2626'}
                    stroke="#FFFFFF"
                    strokeOpacity="0.35"
                  />
                  <path d="M44 113v13l66 27v-13L44 113Z" fill="#991B1B" />
                  <path d="M176 113v13l-66 27v-13l66-27Z" fill="#B91C1C" />
                </g>
              ))}
              <circle cx="110" cy="68" r="7" fill={isActive ? '#D4FF33' : '#FFFFFF'} />
            </svg>
            <div className="absolute right-2 bottom-2 p-3 rounded-2xl bg-white/95 shadow-xl">
              <RedisLogo className="w-11 h-11 sm:w-13 sm:h-13" />
            </div>
          </div>
        )}

        {layerId === 'postgresql' && (
          <div className="relative flex items-center justify-center">
            <svg viewBox="0 0 220 178" className="w-[260px] sm:w-[315px] h-auto drop-shadow-[0_24px_40px_rgba(51,103,145,0.3)]">
              <ellipse
                cx="110"
                cy="150"
                rx="74"
                ry="24"
                fill={commitLocked ? '#D4FF33' : '#0B4F9F'}
              />
              <ellipse cx="110" cy="142" rx="70" ry="22" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="1.5" />
              {[0, 1, 2].map((tier) => (
                <g key={tier} transform={`translate(0, ${-tier * 28})`}>
                  <path d="M110 88L164 110 110 132 56 110Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
                  <path d="M56 110v20l54 22v-20l-54-22Z" fill="#1E293B" />
                  <path d="M164 110v20l-54 22v-20l54-22Z" fill="#336791" />
                  <circle cx="72" cy="126" r="3.5" fill={commitLocked ? '#D4FF33' : '#3898EC'} />
                </g>
              ))}
              <path d="M110 32L164 54 110 76 56 54Z" fill="#FFFFFF" stroke="#336791" strokeWidth="1.5" />
            </svg>
            <div className="absolute right-2 bottom-2 p-3 rounded-2xl bg-white/95 shadow-xl">
              <PostgresLogo className="w-12 h-12 sm:w-14 sm:h-14" />
            </div>
          </div>
        )}

        {layerId === 'aws' && (
          <div className="relative flex items-center justify-center">
            <svg viewBox="0 0 220 175" className="w-[260px] sm:w-[315px] h-auto drop-shadow-[0_24px_38px_rgba(35,47,62,0.26)]">
              <ellipse cx="110" cy="144" rx="74" ry="22" fill="#232F3E" />
              <ellipse cx="110" cy="136" rx="74" ry="22" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.4" />
              {[0, 1].map((col) => (
                <g key={col} transform={`translate(${col * 56 - 28}, ${col * 12})`}>
                  <path d="M110 38L142 53 110 68 78 53Z" fill="#FF9900" />
                  <path d="M78 53v64l32 15V68L78 53Z" fill="#232F3E" />
                  <path d="M142 53v64l-32 15V68l32-15Z" fill="#37475A" />
                </g>
              ))}
            </svg>
            <div className="absolute right-2 bottom-2 p-3 rounded-2xl bg-white/95 shadow-xl">
              <AwsLogo className="w-11 h-11 sm:w-13 sm:h-13" />
            </div>
          </div>
        )}

        {layerId === 'telemetry' && (
          <div className="relative flex items-center justify-center">
            <svg viewBox="0 0 220 175" className="w-[260px] sm:w-[315px] h-auto drop-shadow-[0_24px_38px_rgba(15,17,21,0.24)]">
              <ellipse cx="110" cy="144" rx="72" ry="22" fill="#0F1115" />
              <ellipse cx="110" cy="136" rx="72" ry="22" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.4" />
              <path d="M110 42L166 68 110 94 54 68Z" fill="#4F46E5" />
              <path d="M54 68v44l56 26V94L54 68Z" fill="#0F1115" />
              <path d="M166 68v44l-56 26V94l56-26Z" fill="#1E293B" />
              <polyline
                points="66,94 82,102 92,90 102,110"
                fill="none"
                stroke="#D4FF33"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="absolute right-2 bottom-2 p-3 rounded-2xl bg-white/95 shadow-xl">
              <TelemetryLogo className="w-11 h-11 sm:w-13 sm:h-13" />
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}
