import React from 'react'
import { motion, useTransform, type MotionValue } from 'framer-motion'
import { SharedLiveApp, type DeviceMode } from './SharedLiveApp'

interface StaticHardwareProps {
  mode: DeviceMode
}

/**
 * Mobile / Compact fallback hardware card with subtle 3D angle.
 */
export const StaticDeviceFrame: React.FC<StaticHardwareProps> = ({ mode }) => {
  const isMobile = mode === 'mobile'
  const isDesktop = mode === 'desktop'
  const isTablet = mode === 'tablet'

  const dimensions = isMobile
    ? { w: 256, h: 500, r: 42, p: 9, ry: -6, rx: 3 }
    : isDesktop
      ? { w: '100%', h: 245, r: 16, p: 8, ry: 4, rx: 2 }
      : { w: '100%', h: 270, r: 24, p: 10, ry: -5, rx: 3 }

  return (
    <div
      className="w-full flex flex-col items-center justify-center"
      style={{ perspective: '1000px' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20, rotateY: dimensions.ry * 1.4 }}
        whileInView={{
          opacity: 1,
          y: 0,
          rotateY: dimensions.ry,
          rotateX: dimensions.rx,
        }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ type: 'spring', stiffness: 120, damping: 24 }}
        style={{
          width: dimensions.w,
          maxWidth: isMobile ? 265 : 440,
          height: dimensions.h,
          borderRadius: dimensions.r,
          padding: dimensions.p,
          transformStyle: 'preserve-3d',
        }}
        className="relative bg-gradient-to-br from-[#2B303B] via-[#171A21] to-[#0D0F14] border border-white/30 shadow-[0_28px_60px_-15px_rgba(7,30,75,0.42),inset_0_1px_1px_rgba(255,255,255,0.45)]"
      >
        {/* Inner screen */}
        <div
          style={{ borderRadius: Math.max(8, dimensions.r - dimensions.p) }}
          className="relative w-full h-full overflow-hidden bg-[#F5F8FC] ring-1 ring-black/40"
        >
          {isMobile && (
            <div className="pointer-events-none absolute top-2.5 left-1/2 -translate-x-1/2 z-20 w-20 h-5 rounded-full bg-black flex items-center justify-end px-2">
              <span className="w-2 h-2 rounded-full bg-[#1a2b4c] ring-1 ring-white/15" />
            </div>
          )}

          {isDesktop && (
            <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 z-20 w-16 h-2.5 rounded-b-md bg-black flex items-center justify-center">
              <span className="w-1 h-1 rounded-full bg-[#3898EC]" />
            </div>
          )}

          {isTablet && (
            <div className="pointer-events-none absolute -top-2.5 right-10 z-20 flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#0F1115] border border-white/25 text-[8px] font-mono text-[#D4FF33] shadow-md">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4FF33]" />
              <span>Pencil Hover</span>
            </div>
          )}

          <SharedLiveApp mode={mode} />

          {/* Diagonal glass glare */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-tr from-transparent via-white/10 to-white/20 opacity-45"
          />
        </div>
      </motion.div>

      {/* MacBook base lip for mobile preview */}
      {isDesktop && (
        <div className="w-[94%] max-w-[460px] h-3 -mt-0.5 rounded-b-xl bg-gradient-to-b from-[#CBD5E1] to-[#64748B] shadow-lg flex items-start justify-center">
          <div className="w-14 h-1 rounded-b-full bg-[#475569]" />
        </div>
      )}
    </div>
  )
}

interface MorphingHardwareStageProps {
  mode: DeviceMode
  x: MotionValue<number>
  y: MotionValue<number>
  width: MotionValue<number>
  height: MotionValue<number>
  borderRadius: MotionValue<number>
  rotateY: MotionValue<number>
  rotateX: MotionValue<number>
  islandOpacity: MotionValue<number>
  macLipOpacity: MotionValue<number>
  pencilOpacity: MotionValue<number>
  innerScrollY: number
}

/**
 * Continuous scroll-driven 3D morphing hardware shell (Phone -> MacBook -> iPad Pro).
 */
export const MorphingHardwareFrame: React.FC<MorphingHardwareStageProps> = ({
  mode,
  x,
  y,
  width,
  height,
  borderRadius,
  rotateY,
  rotateX,
  islandOpacity,
  macLipOpacity,
  pencilOpacity,
  innerScrollY,
}) => {
  return (
    <motion.div
      style={{
        x,
        y,
        rotateY,
        rotateX,
        transformStyle: 'preserve-3d',
      }}
      className="relative pointer-events-auto flex flex-col items-center"
    >
      {/* Floating Apple Pencil indicator (Chapter 3: iPad Pro) */}
      <motion.div
        style={{ opacity: pencilOpacity }}
        className="pointer-events-none absolute -top-7 right-12 z-30 flex items-center gap-2 px-3 py-1 rounded-full bg-[#0F1115]/90 backdrop-blur-md border border-white/25 text-[10px] font-mono text-white shadow-xl"
      >
        <span className="w-2 h-2 rounded-full bg-[#D4FF33] shadow-[0_0_8px_#D4FF33]" />
        <span>Apple Pencil Hover • 120Hz</span>
      </motion.div>

      {/* Main Titanium / Anodized Aluminum Bezel */}
      <motion.div
        style={{
          width,
          height,
          borderRadius,
        }}
        className="relative p-[10px] bg-gradient-to-br from-[#373D49] via-[#1B1F27] to-[#0E1015] border border-white/35 shadow-[0_42px_90px_-20px_rgba(7,30,75,0.48),0_12px_30px_-10px_rgba(15,17,21,0.35),inset_0_1px_1px_rgba(255,255,255,0.5)]"
      >
        {/* Titanium side hardware buttons (visible on Phone state) */}
        <motion.div
          style={{ opacity: islandOpacity }}
          aria-hidden="true"
          className="pointer-events-none absolute -left-[3px] top-24 w-[3px] h-7 rounded-l-sm bg-[#64748B]"
        />
        <motion.div
          style={{ opacity: islandOpacity }}
          aria-hidden="true"
          className="pointer-events-none absolute -left-[3px] top-34 w-[3px] h-11 rounded-l-sm bg-[#64748B]"
        />
        <motion.div
          style={{ opacity: islandOpacity }}
          aria-hidden="true"
          className="pointer-events-none absolute -right-[3px] top-28 w-[3px] h-14 rounded-r-sm bg-[#64748B]"
        />

        {/* Inner Glass Viewport */}
        <motion.div
          style={{
            borderRadius: useInnerRadius(borderRadius),
          }}
          className="relative w-full h-full overflow-hidden bg-[#F5F8FC] ring-1 ring-black/60"
        >
          {/* Phone Dynamic Island */}
          <motion.div
            style={{ opacity: islandOpacity }}
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 left-1/2 -translate-x-1/2 z-30 w-[86px] h-[22px] rounded-full bg-black flex items-center justify-end px-2 shadow-inner"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#162749] ring-1 ring-white/15" />
          </motion.div>

          {/* MacBook Webcam Notch */}
          <motion.div
            style={{ opacity: macLipOpacity }}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 z-30 w-20 h-3 rounded-b-lg bg-black flex items-center justify-center"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#3898EC]/80" />
          </motion.div>

          {/* THE SINGLE LIVE REFLOWING APPLICATION */}
          <SharedLiveApp mode={mode} innerScrollY={innerScrollY} />

          {/* Diagonal Screen Glass Glare */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-40 bg-gradient-to-tr from-transparent via-white/10 to-white/22 opacity-40"
          />
        </motion.div>
      </motion.div>

      {/* MacBook Pro Aluminum Base / Hinge Lip */}
      <motion.div
        style={{
          opacity: macLipOpacity,
          width: useMacBaseWidth(width),
        }}
        aria-hidden="true"
        className="pointer-events-none h-3.5 -mt-0.5 rounded-b-2xl bg-gradient-to-b from-[#E2E8F0] via-[#94A3B8] to-[#64748B] shadow-[0_18px_36px_-8px_rgba(15,17,21,0.35)] flex items-start justify-center border-t border-white/60"
      >
        <div className="w-16 h-1 rounded-b-full bg-[#475569]/80" />
      </motion.div>

      {/* Ambient Depth Shadow Floating Beneath Hardware */}
      <div
        aria-hidden="true"
        className="pointer-events-none mt-6 w-[72%] h-7 rounded-full bg-[#072654]/28 blur-xl"
      />
    </motion.div>
  )
}

function useInnerRadius(outerRadius: MotionValue<number>) {
  return useTransform(outerRadius, (r) => Math.max(8, r - 10))
}

function useMacBaseWidth(frameWidth: MotionValue<number>) {
  return useTransform(frameWidth, (w) => Math.round(w * 1.12))
}
