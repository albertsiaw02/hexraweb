import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Activity,
  ArrowUpRight,
  Bell,
  CheckCircle2,
  Command,
  Database,
  Layers,
  LayoutDashboard,
  ShieldCheck,
  SlidersHorizontal,
  TrendingUp,
  Wallet,
} from 'lucide-react'

export type DeviceMode = 'mobile' | 'desktop' | 'tablet'

interface SharedLiveAppProps {
  mode: DeviceMode
  innerScrollY?: number
}

const CHART_SERIES: Record<'7D' | '30D' | '90D', number[]> = {
  '7D': [38, 46, 42, 59, 64, 71, 88],
  '30D': [28, 36, 48, 44, 62, 74, 92],
  '90D': [22, 34, 41, 56, 68, 83, 96],
}

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'ledgers', label: 'Ledgers', icon: Wallet },
  { id: 'nodes', label: 'Nodes', icon: Database },
  { id: 'alerts', label: 'Telemetry', icon: Bell },
]

export const SharedLiveApp: React.FC<SharedLiveAppProps> = ({
  mode,
  innerScrollY = 0,
}) => {
  const [activeNav, setActiveNav] = useState('overview')
  const [timeframe, setTimeframe] = useState<'7D' | '30D' | '90D'>('30D')
  const [autoSettle, setAutoSettle] = useState(true)
  const [replicaSync, setReplicaSync] = useState(true)
  const [hoveredBar, setHoveredBar] = useState<number | null>(5)

  const points = CHART_SERIES[timeframe]
  const isMobile = mode === 'mobile'
  const isDesktop = mode === 'desktop'
  const isTablet = mode === 'tablet'

  const breakpointTag = isMobile
    ? '390 × 844'
    : isDesktop
      ? '1440 × 900'
      : '1194 × 834'

  return (
    <div className="relative w-full h-full bg-[#F5F8FC] text-[#0F1115] flex flex-col overflow-hidden select-none">
      {/* Unified App Shell Container */}
      <div
        className={`flex-1 flex min-h-0 ${
          isMobile ? 'flex-col' : 'flex-row'
        }`}
      >
        {/* Desktop Sidebar OR Tablet Compact Rail */}
        {!isMobile && (
          <motion.aside
            layout
            transition={{ type: 'spring', stiffness: 160, damping: 24 }}
            className={`shrink-0 bg-white/85 backdrop-blur-md border-r border-[#0F1115]/8 flex flex-col justify-between ${
              isDesktop ? 'w-[138px] p-2.5' : 'w-[54px] p-2 items-center'
            }`}
          >
            <div className="space-y-3 w-full">
              {/* Brand Row */}
              <div
                className={`flex items-center gap-2 px-1 py-1 ${
                  isTablet ? 'justify-center' : ''
                }`}
              >
                <div className="w-6 h-6 rounded-lg bg-[#0B4F9F] text-[#D4FF33] flex items-center justify-center font-mono text-[10px] font-bold shrink-0">
                  K
                </div>
                {isDesktop && (
                  <div className="min-w-0">
                    <div className="font-display font-bold text-[11px] leading-none truncate">
                      Kestrel OS
                    </div>
                    <div className="font-mono text-[8px] text-[#0F1115]/45 mt-0.5">
                      PROD CLUSTER
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Command Hint (Desktop only) */}
              {isDesktop && (
                <div className="flex items-center justify-between px-2 py-1 rounded-lg bg-[#0F1115]/[0.04] border border-[#0F1115]/8 text-[9px] text-[#0F1115]/55 font-mono">
                  <span>Search...</span>
                  <span className="inline-flex items-center gap-0.5 text-[8px]">
                    <Command className="w-2.5 h-2.5" />K
                  </span>
                </div>
              )}

              {/* Navigation Links */}
              <nav className="space-y-1 w-full">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon
                  const active = activeNav === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveNav(item.id)}
                      title={item.label}
                      className={`w-full flex items-center gap-2 rounded-lg transition-colors cursor-pointer ${
                        isDesktop ? 'px-2 py-1.5' : 'p-2 justify-center'
                      } ${
                        active
                          ? 'bg-[#0F1115] text-white'
                          : 'text-[#0F1115]/60 hover:bg-[#0F1115]/5 hover:text-[#0F1115]'
                      }`}
                    >
                      <Icon
                        className={`w-3.5 h-3.5 shrink-0 ${
                          active ? 'text-[#D4FF33]' : ''
                        }`}
                      />
                      {isDesktop && (
                        <span className="text-[10px] font-medium truncate">
                          {item.label}
                        </span>
                      )}
                    </button>
                  )
                })}
              </nav>
            </div>

            {/* Bottom System Health Pill */}
            <div
              className={`rounded-xl bg-[#D4FF33]/35 border border-[#0F1115]/10 ${
                isDesktop ? 'p-2' : 'p-1.5'
              }`}
            >
              <div className="flex items-center justify-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                {isDesktop && (
                  <span className="font-mono text-[8.5px] font-semibold text-[#0F1115]">
                    99.99% SLA
                  </span>
                )}
              </div>
            </div>
          </motion.aside>
        )}

        {/* Main Workspace Canvas (Reflows dynamically by mode) */}
        <div className="flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden">
          {/* App Top Bar */}
          <div
            className={`shrink-0 flex items-center justify-between border-b border-[#0F1115]/8 bg-white/75 backdrop-blur-md ${
              isMobile ? 'px-3.5 pt-8 pb-2.5' : 'px-3.5 py-2'
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              {isMobile && (
                <div className="w-5 h-5 rounded-md bg-[#0B4F9F] text-[#D4FF33] flex items-center justify-center font-mono text-[9px] font-bold shrink-0">
                  K
                </div>
              )}
              <div className="min-w-0">
                <div className="font-display font-bold text-[11px] sm:text-[12px] tracking-tight truncate">
                  Treasury Telemetry
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <span className="font-mono text-[8px] px-1.5 py-0.5 rounded-full bg-[#0F1115]/6 text-[#0F1115]/70">
                {breakpointTag}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[8px] font-semibold px-1.5 py-0.5 rounded-full bg-[#D4FF33] text-[#0F1115]">
                <span className="w-1 h-1 rounded-full bg-[#0F1115]" />
                LIVE
              </span>
            </div>
          </div>

          {/* Scrollable Inner App Content */}
          <motion.div
            animate={{ y: isMobile ? -innerScrollY : 0 }}
            transition={{ type: 'spring', stiffness: 160, damping: 26 }}
            className={`flex-1 overflow-hidden ${
              isMobile
                ? 'p-3 space-y-2.5'
                : isDesktop
                  ? 'p-3 space-y-2.5'
                  : 'p-3 space-y-2.5'
            }`}
          >
            {/* Metric Summary Grid: 2 cols on mobile, 3 cols on desktop/tablet */}
            <div
              className={`grid gap-2 ${
                isMobile ? 'grid-cols-2' : 'grid-cols-3'
              }`}
            >
              <motion.div
                layout
                className="rounded-xl p-2.5 bg-gradient-to-br from-[#0B4F9F] to-[#247CD9] text-white shadow-sm"
              >
                <div className="flex items-center justify-between text-[8px] font-mono text-white/75">
                  <span>LIQUIDITY</span>
                  <TrendingUp className="w-2.5 h-2.5 text-[#D4FF33]" />
                </div>
                <div className="font-display font-bold text-[15px] sm:text-[16px] leading-tight mt-1">
                  $142.8k
                </div>
                <div className="font-mono text-[8px] text-[#D4FF33] mt-0.5">
                  +28.4% MoM
                </div>
              </motion.div>

              <motion.div
                layout
                className="rounded-xl p-2.5 bg-white border border-[#0F1115]/8 shadow-xs"
              >
                <div className="flex items-center justify-between text-[8px] font-mono text-[#0F1115]/55">
                  <span>P95 LATENCY</span>
                  <Activity className="w-2.5 h-2.5 text-[#3898EC]" />
                </div>
                <div className="font-display font-bold text-[15px] sm:text-[16px] leading-tight mt-1">
                  9.4ms
                </div>
                <div className="font-mono text-[8px] text-emerald-600 mt-0.5">
                  3 Replicas
                </div>
              </motion.div>

              {!isMobile && (
                <motion.div
                  layout
                  className="rounded-xl p-2.5 bg-[#0F1115] text-white shadow-xs"
                >
                  <div className="flex items-center justify-between text-[8px] font-mono text-white/55">
                    <span>THROUGHPUT</span>
                    <Layers className="w-2.5 h-2.5 text-[#D4FF33]" />
                  </div>
                  <div className="font-display font-bold text-[15px] sm:text-[16px] leading-tight mt-1">
                    520k/d
                  </div>
                  <div className="font-mono text-[8px] text-[#D4FF33] mt-0.5">
                    0 Dropped
                  </div>
                </motion.div>
              )}
            </div>

            {/* Middle Split Area: Chart + Side Controls/Rows */}
            <div
              className={`grid gap-2.5 ${
                isMobile
                  ? 'grid-cols-1'
                  : isDesktop
                    ? 'grid-cols-12'
                    : 'grid-cols-12'
              }`}
            >
              {/* Revenue / Telemetry Chart Card */}
              <motion.div
                layout
                className={`rounded-xl bg-white border border-[#0F1115]/8 p-2.5 shadow-xs ${
                  isMobile
                    ? 'col-span-1'
                    : isDesktop
                      ? 'col-span-7'
                      : 'col-span-7'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="text-[10px] font-semibold text-[#0F1115]">
                      Settlement Volume
                    </div>
                    <div className="font-mono text-[8px] text-[#0F1115]/45">
                      Interactive telemetry bars
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 bg-[#0F1115]/[0.05] p-0.5 rounded-lg">
                    {(['7D', '30D', '90D'] as const).map((tf) => (
                      <button
                        key={tf}
                        type="button"
                        onClick={() => setTimeframe(tf)}
                        className={`px-1.5 py-0.5 rounded-md font-mono text-[8px] font-semibold transition-colors cursor-pointer ${
                          timeframe === tf
                            ? 'bg-[#0F1115] text-[#D4FF33]'
                            : 'text-[#0F1115]/55 hover:text-[#0F1115]'
                        }`}
                      >
                        {tf}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Interactive Bar + Area Visualization */}
                <div
                  className={`flex items-end gap-1.5 pt-2 ${
                    isMobile ? 'h-16' : 'h-24'
                  }`}
                >
                  {points.map((val, idx) => {
                    const isFocused = hoveredBar === idx
                    return (
                      <button
                        key={idx}
                        type="button"
                        onMouseEnter={() => setHoveredBar(idx)}
                        onClick={() => setHoveredBar(idx)}
                        aria-label={`Period ${idx + 1}: ${val}%`}
                        className="flex-1 h-full flex flex-col justify-end group cursor-pointer"
                      >
                        <div
                          className="w-full rounded-t-md transition-all duration-300"
                          style={{
                            height: `${val}%`,
                            background: isFocused
                              ? '#D4FF33'
                              : idx === points.length - 1
                                ? '#0B4F9F'
                                : 'rgba(56, 152, 236, 0.35)',
                            border: isFocused
                              ? '1px solid #0F1115'
                              : '1px solid transparent',
                          }}
                        />
                      </button>
                    )
                  })}
                </div>
              </motion.div>

              {/* Quick Toggles & Ledger Stream (Side-by-side drawer on Desktop/Tablet, stacked on Mobile) */}
              <motion.div
                layout
                className={`space-y-2 ${
                  isMobile
                    ? 'col-span-1'
                    : isDesktop
                      ? 'col-span-5'
                      : 'col-span-5'
                }`}
              >
                {/* Interactive Toggles Card */}
                <div className="rounded-xl bg-white border border-[#0F1115]/8 p-2.5 space-y-1.5 shadow-xs">
                  <div className="flex items-center justify-between text-[9px] font-mono text-[#0F1115]/55">
                    <span>CONTROLS</span>
                    <SlidersHorizontal className="w-2.5 h-2.5" />
                  </div>

                  <button
                    type="button"
                    onClick={() => setAutoSettle((v) => !v)}
                    className="w-full flex items-center justify-between text-left py-0.5 cursor-pointer"
                  >
                    <span className="text-[9.5px] font-medium text-[#0F1115]">
                      Auto-Settlement
                    </span>
                    <span
                      className={`w-7 h-4 rounded-full p-0.5 transition-colors flex items-center ${
                        autoSettle ? 'bg-[#0B4F9F] justify-end' : 'bg-[#0F1115]/15 justify-start'
                      }`}
                    >
                      <span className="w-3 h-3 rounded-full bg-white shadow-xs" />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setReplicaSync((v) => !v)}
                    className="w-full flex items-center justify-between text-left py-0.5 cursor-pointer"
                  >
                    <span className="text-[9.5px] font-medium text-[#0F1115]">
                      Replica Failover
                    </span>
                    <span
                      className={`w-7 h-4 rounded-full p-0.5 transition-colors flex items-center ${
                        replicaSync ? 'bg-[#D4FF33] justify-end' : 'bg-[#0F1115]/15 justify-start'
                      }`}
                    >
                      <span className="w-3 h-3 rounded-full bg-[#0F1115] shadow-xs" />
                    </span>
                  </button>
                </div>

                {/* Live Ledger Events */}
                <div className="rounded-xl bg-white border border-[#0F1115]/8 p-2 space-y-1.5 shadow-xs">
                  {[
                    { label: 'Stripe Batch #409', val: '+$14.2k', ok: true },
                    { label: 'PG Partition Sync', val: '8.2ms', ok: true },
                    ...(isMobile
                      ? [{ label: 'iOS Keychain Auth', val: 'Verified', ok: true }]
                      : []),
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between text-[9px] px-1.5 py-1 rounded-lg bg-[#F5F8FC]"
                    >
                      <span className="flex items-center gap-1 font-medium text-[#0F1115]/80 truncate">
                        <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
                        <span className="truncate">{row.label}</span>
                      </span>
                      <span className="font-mono font-semibold text-[#0B4F9F] shrink-0">
                        {row.val}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Extra Mobile Scrollable Card (revealed smoothly as Section 1 scrolls) */}
            {isMobile && (
              <div className="rounded-xl bg-[#0F1115] text-white p-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#D4FF33]" />
                  <div>
                    <div className="text-[10px] font-semibold">
                      Biometric Approval
                    </div>
                    <div className="font-mono text-[8px] text-white/55">
                      Face ID • 60fps spring
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D4FF33]" />
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Mobile Bottom Thumb-Friendly Tab Bar */}
      {isMobile && (
        <motion.nav
          layout
          transition={{ type: 'spring', stiffness: 180, damping: 24 }}
          aria-label="Mobile app navigation"
          className="shrink-0 bg-white/90 backdrop-blur-lg border-t border-[#0F1115]/8 px-3 pt-1.5 pb-3.5 flex items-center justify-around"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const active = activeNav === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveNav(item.id)}
                className="flex flex-col items-center gap-0.5 cursor-pointer"
              >
                <span
                  className={`p-1 rounded-lg transition-colors ${
                    active ? 'bg-[#0F1115] text-[#D4FF33]' : 'text-[#0F1115]/45'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </span>
                <span
                  className={`text-[8px] font-medium ${
                    active ? 'text-[#0F1115]' : 'text-[#0F1115]/45'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            )
          })}
        </motion.nav>
      )}
    </div>
  )
}
