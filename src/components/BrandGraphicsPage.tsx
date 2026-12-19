import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowUpRight,
  Brush,
  Check,
  ChevronDown,
  Crop,
  Eye,
  EyeOff,
  Frame,
  Grid2X2,
  Layers,
  Maximize,
  MousePointer2,
  Pause,
  PenTool,
  Play,
  Repeat2,
  SlidersHorizontal,
  Type,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { HexMark } from './HexMark'

type StudioMode = 'photoshop' | 'motion'

interface Artwork {
  title: string
  subtitle: string
  file: string
  image: string
  tint: string
  label: string
}

interface MotionVideo {
  title: string
  subtitle: string
  file: string
  videoUrl: string
  durationSeconds: number
  label: string
}

const artworks: Artwork[] = [
  {
    title: 'Brand Key Visual',
    subtitle: 'Core identity / 2025',
    file: 'Hexra_Brand_System_v4.psd',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=85',
    tint: 'blue',
    label: '01 / IDENTITY',
  },
  {
    title: '3D Product Composite',
    subtitle: 'Glass hardware study',
    file: 'Hexra_Glass_Hardware.psd',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1800&q=85',
    tint: 'lime',
    label: '02 / OBJECT',
  },
  {
    title: 'Campaign Poster',
    subtitle: 'A new point of view',
    file: 'Hexra_Campaign_01.psd',
    image:
      'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1800&q=85',
    tint: 'violet',
    label: '03 / CAMPAIGN',
  },
  {
    title: 'Hardware Render',
    subtitle: 'Material / light / form',
    file: 'Hexra_Device_Render.psd',
    image:
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1800&q=85',
    tint: 'silver',
    label: '04 / RENDER',
  },
]

const motionVideos: MotionVideo[] = [
  {
    title: 'Logo Reveal',
    subtitle: 'Identity / 00:18',
    file: 'Hexra_Launch_Reel_60fps.comp',
    videoUrl: '',
    durationSeconds: 18,
    label: '01 / REVEAL',
  },
  {
    title: 'UI Micro-Motion',
    subtitle: 'Product / 00:15',
    file: 'Hexra_UI_MicroMotion.comp',
    videoUrl: '',
    durationSeconds: 15,
    label: '02 / PRODUCT',
  },
  {
    title: '3D Glass Loop',
    subtitle: 'Materials / 00:12',
    file: 'Hexra_Glass_Loop.comp',
    videoUrl: '',
    durationSeconds: 12,
    label: '03 / MATERIAL',
  },
  {
    title: 'Social Launch Cut',
    subtitle: 'Campaign / 00:20',
    file: 'Hexra_Social_Cut.comp',
    videoUrl: '',
    durationSeconds: 20,
    label: '04 / CAMPAIGN',
  },
]

const tools = [
  { name: 'Move', icon: MousePointer2 },
  { name: 'Select', icon: Frame },
  { name: 'Brush', icon: Brush },
  { name: 'Pen', icon: PenTool },
  { name: 'Type', icon: Type },
  { name: 'Crop', icon: Crop },
]

const layerNames = [
  'Lime accent / overlay',
  'HexraTech / wordmark',
  'Artwork / base image',
]
const keyframePositions = [9, 22, 38, 57, 72, 89]

export function BrandGraphicsPage({
  onBack,
  onStartProject,
}: {
  onBack: () => void
  onStartProject: () => void
}) {
  const [mode, setMode] = useState<StudioMode>('photoshop')
  const [artworkIndex, setArtworkIndex] = useState(0)
  const [videoIndex, setVideoIndex] = useState(0)
  const [activeTool, setActiveTool] = useState('Move')
  const [visibleLayers, setVisibleLayers] = useState([true, true, true])
  const [showGrid, setShowGrid] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const [loop, setLoop] = useState(true)
  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [videoError, setVideoError] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const artwork = artworks[artworkIndex]
  const clip = motionVideos[videoIndex]

  useEffect(() => {
    if (mode !== 'motion' || !playing || clip.videoUrl) return
    const timer = window.setTimeout(() => {
      const nextTime = currentTime + 0.1
      if (nextTime >= clip.durationSeconds) {
        setCurrentTime(loop ? 0 : clip.durationSeconds)
        if (!loop) setPlaying(false)
      } else {
        setCurrentTime(nextTime)
      }
    }, 100)
    return () => window.clearTimeout(timer)
  }, [clip.durationSeconds, clip.videoUrl, currentTime, loop, mode, playing])

  const switchMode = (nextMode: StudioMode) => {
    setMode(nextMode)
    if (nextMode === 'motion') {
      setPlaying(false)
      setCurrentTime(0)
      setDuration(clip.durationSeconds)
      setVideoError(false)
    } else {
      videoRef.current?.pause()
      setPlaying(false)
    }
  }

  const selectVideo = (index: number) => {
    setVideoIndex(index)
    setPlaying(false)
    setCurrentTime(0)
    setDuration(motionVideos[index].durationSeconds)
    setVideoError(false)
  }

  const togglePlayback = async () => {
    if (!clip.videoUrl) {
      setPlaying((value) => !value)
      return
    }
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      try {
        await video.play()
        setPlaying(true)
      } catch {
        setPlaying(false)
        setVideoError(true)
      }
    } else {
      video.pause()
      setPlaying(false)
    }
  }

  const seekVideo = (value: number) => {
    const video = videoRef.current
    if (!clip.videoUrl && Number.isFinite(value)) {
      setCurrentTime(Math.min(value, clip.durationSeconds))
    } else if (video && Number.isFinite(value)) {
      video.currentTime = value
      setCurrentTime(value)
    }
  }

  const formatTime = (time: number) => {
    if (!Number.isFinite(time)) return '00:00'
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  }

  return (
    <div className="min-h-screen lg:h-screen flex flex-col bg-[#1E1E1E] text-white selection:bg-[#0D99FF] selection:text-white overflow-x-hidden lg:overflow-hidden">
      {/* Top Studio Toolbar matching FigmaPage */}
      <header className="sticky top-0 z-40 h-13 sm:h-14 shrink-0 bg-[#2C2C2C] border-b border-white/10 px-2.5 sm:px-4 flex items-center justify-between gap-2">
        {/* Left: Back to HexraTech + Studio Mode Tabs */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-white/8 hover:bg-white/15 border border-white/10 text-xs font-medium text-white transition-colors shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">HexraTech</span>
          </button>

          <div
            className="flex items-center gap-0.5 bg-[#1E1E1E] p-1 rounded-lg border border-white/8"
            role="tablist"
            aria-label="Studio mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'photoshop'}
              onClick={() => switchMode('photoshop')}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-md font-mono text-[9.5px] sm:text-[10.5px] font-semibold transition-colors cursor-pointer ${
                mode === 'photoshop'
                  ? 'bg-[#0D99FF] text-white shadow-xs'
                  : 'text-white/60 hover:text-white hover:bg-white/6'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  mode === 'photoshop' ? 'bg-[#D4FF33]' : 'bg-white/35'
                }`}
              />
              <span className="hidden xs:inline sm:inline">PHOTOSHOP</span>
              <span className="xs:hidden sm:hidden">PS</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'motion'}
              onClick={() => switchMode('motion')}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-md font-mono text-[9.5px] sm:text-[10.5px] font-semibold transition-colors cursor-pointer ${
                mode === 'motion'
                  ? 'bg-[#0D99FF] text-white shadow-xs'
                  : 'text-white/60 hover:text-white hover:bg-white/6'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  mode === 'motion' ? 'bg-[#D4FF33]' : 'bg-white/35'
                }`}
              />
              <span className="hidden xs:inline sm:inline">MOTION</span>
              <span className="xs:hidden sm:hidden">AE</span>
            </button>
          </div>
        </div>

        {/* Center: Breadcrumb + Active File */}
        <div className="hidden md:flex items-center gap-2 text-xs text-white/80 truncate">
          <HexMark className="w-4 h-4 shrink-0" variant="lime" />
          <span className="text-white/45">HexraTech Studio</span>
          <span className="text-white/30">/</span>
          <span className="font-semibold text-white truncate">
            {mode === 'photoshop' ? artwork.file : clip.file}
          </span>
          <span className="ml-1 font-mono text-[10px] px-2 py-0.5 rounded bg-white/8 text-[#D4FF33]">
            {mode === 'photoshop' ? 'RGB / 8' : '60 FPS'}
          </span>
        </div>

        {/* Right: CTA */}
        <button
          type="button"
          onClick={onStartProject}
          className="inline-flex items-center gap-1.5 bg-[#D4FF33] hover:bg-[#dcff57] text-[#0F1115] font-mono text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.08em] px-3 sm:px-3.5 py-1.5 rounded-lg transition-colors shrink-0 cursor-pointer"
        >
          <span>START A PROJECT</span>
          <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.3]" />
        </button>
      </header>

      {/* Main Full-Screen Studio Workspace */}
      <main className="flex flex-1 min-h-0 flex-col overflow-hidden bg-[#1E1E1E]">
        <AnimatePresence mode="wait" initial={false}>
          {mode === 'photoshop' ? (
            <motion.div
              key="photoshop"
              className="flex flex-1 min-h-0 flex-col"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              role="tabpanel"
            >
              {/* Sub-header info bar */}
              <div className="flex h-10 shrink-0 items-center gap-3 border-b border-white/10 bg-[#252526] px-3 text-[9px] text-white/60 sm:px-4">
                <span className="flex min-w-0 items-center gap-2 truncate font-mono text-[9px]">
                  <i className="h-1.5 w-1.5 shrink-0 rounded-sm bg-[#D4FF33]" />
                  {artwork.file}
                  <ChevronDown size={12} />
                </span>
                <div className="ml-auto flex shrink-0 items-center gap-1.5 font-mono text-[8px] sm:gap-2">
                  <span className="rounded bg-white/5 px-2 py-1">100%</span>
                  <span className="hidden rounded bg-white/5 px-2 py-1 sm:inline">3000 × 2000</span>
                  <button
                    className="inline-flex items-center gap-1.5 rounded border border-white/10 px-2 py-1 hover:bg-white/10 cursor-pointer"
                    type="button"
                  >
                    <SlidersHorizontal size={11} /> ADJUST
                  </button>
                </div>
              </div>

              <div className="grid flex-1 min-h-0 grid-cols-[40px_minmax(0,1fr)] lg:grid-cols-[46px_minmax(0,1fr)_248px]">
                {/* Left Tool Rail */}
                <aside
                  className="flex flex-col items-center gap-2 border-r border-white/10 bg-[#252526] py-3"
                  aria-label="Artwork tools"
                >
                  {tools.map(({ name, icon: Icon }) => (
                    <button
                      key={name}
                      type="button"
                      aria-label={name}
                      aria-pressed={activeTool === name}
                      className={`grid h-8 w-8 place-items-center rounded-md transition cursor-pointer ${
                        activeTool === name
                          ? 'bg-[#0D99FF] text-white shadow'
                          : 'text-white/55 hover:bg-white/10 hover:text-white'
                      }`}
                      onClick={() => setActiveTool(name)}
                    >
                      <Icon size={15} strokeWidth={1.8} />
                    </button>
                  ))}
                  <span className="my-1 h-px w-5 bg-white/15" />
                  <button
                    type="button"
                    aria-label="Toggle grid overlay"
                    aria-pressed={showGrid}
                    className={`grid h-8 w-8 place-items-center rounded-md transition cursor-pointer ${
                      showGrid
                        ? 'bg-[#0D99FF] text-white'
                        : 'text-white/55 hover:bg-white/10 hover:text-white'
                    }`}
                    onClick={() => setShowGrid((value) => !value)}
                  >
                    <Grid2X2 size={15} />
                  </button>
                </aside>

                {/* Center Dot-Grid Canvas */}
                <div className="relative flex min-h-[300px] min-w-0 items-center justify-center overflow-hidden bg-[#1E1E1E] bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] bg-[size:20px_20px] p-4 sm:p-8">
                  <div className="absolute inset-x-7 top-2 flex justify-between font-mono text-[7px] text-white/35 sm:inset-x-10">
                    <span>0</span><span>500</span><span>1000</span><span>1500</span><span>2000</span><span>2500</span><span>3000</span>
                  </div>
                  <div className="absolute bottom-8 left-2 top-10 flex flex-col justify-between font-mono text-[7px] text-white/35">
                    <span>0</span><span>500</span><span>1000</span><span>1500</span><span>2000</span>
                  </div>

                  <div className="relative aspect-[3/2] max-h-full w-full max-w-[880px] overflow-hidden rounded-sm bg-[#102238] shadow-[0_24px_65px_rgba(0,0,0,0.5)]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={artwork.title}
                        className={`absolute inset-0 bg-cover bg-center ${
                          artwork.tint === 'silver'
                            ? 'grayscale-[20%]'
                            : artwork.tint === 'violet'
                              ? 'hue-rotate-[35deg]'
                              : ''
                        }`}
                        style={{
                          backgroundImage: `url("${artwork.image}")`,
                          opacity: visibleLayers[2] ? 1 : 0,
                        }}
                        initial={{ opacity: 0, scale: 1.035 }}
                        animate={{ opacity: visibleLayers[2] ? 1 : 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.985 }}
                        transition={{ duration: 0.3 }}
                      />
                    </AnimatePresence>
                    <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,19,38,0.82),rgba(4,19,38,0.18)_62%,rgba(4,19,38,0.05)),linear-gradient(0deg,rgba(3,17,34,0.42),transparent_42%)]" />
                    {visibleLayers[0] && (
                      <div
                        className={`absolute -right-[8%] -top-[22%] h-[150%] w-[48%] rotate-[20deg] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(212,255,51,0.58),rgba(212,255,51,0.12)_40%,transparent_70%)] mix-blend-screen ${
                          artwork.tint === 'violet' ? 'hue-rotate-[100deg]' : ''
                        }`}
                      />
                    )}
                    {visibleLayers[1] && (
                      <div className="absolute inset-0 flex flex-col justify-between p-[6%] text-white">
                        <div className="flex items-center gap-2">
                          <HexMark className="h-8 w-8" variant="light" />
                          <span className="font-mono text-[7px] font-semibold leading-relaxed tracking-[0.12em]">
                            HEXRATECH<br />VISUAL SYSTEMS
                          </span>
                        </div>
                        <div>
                          <span className="mb-2 inline-block font-mono text-[7px] font-semibold tracking-[0.12em] text-[#D4FF33]">
                            {artwork.label}
                          </span>
                          <strong className="block font-display text-[clamp(1.7rem,4vw,3.7rem)] font-bold leading-[0.88] tracking-[-0.075em]">
                            Make<br />
                            <i className="not-italic text-[#D4FF33]">space</i><br />
                            for what’s next.
                          </strong>
                        </div>
                        <div className="flex justify-between font-mono text-[6px] tracking-[0.12em] text-white/70">
                          <span>DESIGN / ENGINEERING / MOTION</span>
                          <b>HT—025</b>
                        </div>
                      </div>
                    )}
                    {visibleLayers[2] && (
                      <>
                        <span className="absolute left-[62%] top-[25%] h-2 w-2 rounded-full border border-white/80 shadow-[0_0_0_2px_rgba(10,20,30,0.3)]" />
                        <span className="absolute bottom-[23%] right-[16%] h-2 w-2 rounded-full border border-white/80 shadow-[0_0_0_2px_rgba(10,20,30,0.3)]" />
                      </>
                    )}
                    {showGrid && (
                      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(212,255,51,0.24)_1px,transparent_1px),linear-gradient(90deg,rgba(212,255,51,0.24)_1px,transparent_1px)] bg-[size:10%_10%]" />
                    )}
                    <span className="absolute right-2 top-2 rounded border border-white/25 bg-black/35 px-2 py-1 font-mono text-[7px] tracking-wide text-white/90">
                      {activeTool.toUpperCase()} / {artwork.label}
                    </span>
                  </div>
                  <span className="absolute bottom-2 right-3 flex items-center gap-1 font-mono text-[8px] text-white/45">
                    <Maximize size={11} /> 100%
                  </span>
                </div>

                {/* Right Layers Sidebar */}
                <aside className="col-span-2 border-t border-white/10 bg-[#252526] p-3 lg:col-span-1 lg:col-start-3 lg:row-start-1 lg:border-l lg:border-t-0 overflow-y-auto">
                  <div className="mb-2 flex items-center justify-between font-mono text-[9px] font-semibold tracking-[0.12em] text-white/75">
                    <span>LAYERS</span>
                    <Layers size={14} />
                  </div>
                  <div className="flex gap-1 lg:flex-col">
                    {layerNames.map((name, index) => (
                      <div
                        className={`flex min-w-0 flex-1 items-center gap-1.5 rounded-md border p-1.5 lg:flex-none ${
                          index === 0
                            ? 'border-[#0D99FF]/35 bg-[#0D99FF]/10'
                            : 'border-transparent'
                        }`}
                        key={name}
                      >
                        <button
                          className="grid h-5 w-5 shrink-0 place-items-center text-white/60 hover:text-white cursor-pointer"
                          type="button"
                          aria-label={`${visibleLayers[index] ? 'Hide' : 'Show'} ${name}`}
                          aria-pressed={visibleLayers[index]}
                          onClick={() =>
                            setVisibleLayers((layers) =>
                              layers.map((visible, layerIndex) =>
                                layerIndex === index ? !visible : visible,
                              ),
                            )
                          }
                        >
                          {visibleLayers[index] ? <Eye size={13} /> : <EyeOff size={13} />}
                        </button>
                        <span
                          className={`hidden h-6 w-7 shrink-0 rounded border border-white/10 lg:block ${
                            index === 0
                              ? 'bg-gradient-to-br from-[#D4FF33] to-[#17334D]'
                              : index === 1
                                ? 'bg-[#142A43]'
                                : 'bg-gradient-to-br from-slate-400 to-slate-800'
                          }`}
                        />
                        <span className="truncate text-[8px] text-white/75 sm:text-[9px]">
                          {name}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-white/10 pt-3 font-mono text-[8px] text-white/50 lg:mt-4 lg:flex-col lg:items-start">
                    <span className="w-full uppercase tracking-[0.12em] text-white/40">Document</span>
                    <span><b className="text-white/80">3000 × 2000</b> px</span>
                    <span><b className="text-white/80">RGB</b> / 8 bit</span>
                    <span className="hidden text-white/70 lg:inline">HexraTech Brand &amp; Graphics</span>
                  </div>
                  <div className="mt-3 hidden items-center gap-1.5 border-t border-white/10 pt-2.5 font-mono text-[7px] tracking-[0.1em] text-white/45 lg:flex">
                    <i className="h-1.5 w-1.5 rounded-full bg-[#89C994]" /> ALL CHANGES SAVED
                  </div>
                </aside>
              </div>

              {/* Bottom Artwork Selector Bar */}
              <div className="flex min-h-[70px] shrink-0 items-center gap-3 border-t border-white/10 bg-[#252526] px-3 py-2 sm:px-4">
                <div className="hidden shrink-0 flex-col gap-0.5 font-mono text-[8.5px] font-semibold tracking-[0.1em] text-white/70 sm:flex">
                  <span>ARTWORK</span>
                  <small className="text-[7px] font-normal text-white/35">SELECT CANVAS</small>
                </div>
                <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto">
                  {artworks.map((item, index) => (
                    <button
                      type="button"
                      className={`flex min-w-[148px] items-center gap-2 rounded-lg border p-1.5 text-left transition cursor-pointer ${
                        artworkIndex === index
                          ? 'border-[#0D99FF]/45 bg-[#0D99FF]/10'
                          : 'border-transparent hover:bg-white/5'
                      }`}
                      key={item.title}
                      onClick={() => setArtworkIndex(index)}
                      aria-pressed={artworkIndex === index}
                    >
                      <span
                        className="relative grid h-9 w-11 shrink-0 place-items-center overflow-hidden rounded bg-cover bg-center"
                        style={{
                          backgroundImage: `linear-gradient(135deg,rgba(6,23,41,.25),rgba(212,255,51,.24)),url("${item.image}")`,
                        }}
                      >
                        {artworkIndex === index && <Check size={13} className="text-white drop-shadow" />}
                      </span>
                      <span className="flex min-w-0 flex-col gap-0.5">
                        <b className="truncate text-[9px] font-medium text-white/85">{item.title}</b>
                        <small className="truncate text-[7.5px] text-white/45">{item.subtitle}</small>
                      </span>
                    </button>
                  ))}
                </div>
                <span className="hidden shrink-0 font-mono text-[8.5px] text-white/45 sm:inline">
                  0{artworkIndex + 1} / 0{artworks.length}
                </span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="motion"
              className="flex flex-1 min-h-0 flex-col"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              role="tabpanel"
            >
              {/* Sub-header info bar */}
              <div className="flex h-10 shrink-0 items-center gap-3 border-b border-white/10 bg-[#252526] px-3 text-[9px] text-white/60 sm:px-4">
                <span className="flex min-w-0 items-center gap-2 truncate font-mono text-[9px]">
                  <i className="h-1.5 w-1.5 shrink-0 rounded-sm bg-[#D4FF33]" />
                  {clip.file}
                  <ChevronDown size={12} />
                </span>
                <div className="ml-auto flex shrink-0 items-center gap-1.5 font-mono text-[8px] sm:gap-2">
                  <span className="hidden rounded bg-white/5 px-2 py-1 sm:inline">1920 × 1080</span>
                  <span className="hidden rounded bg-white/5 px-2 py-1 sm:inline">60 FPS</span>
                  <button
                    className={`inline-flex items-center gap-1 rounded border px-2 py-1 cursor-pointer ${
                      loop
                        ? 'border-[#D4FF33]/30 bg-[#D4FF33]/10 text-[#D4FF33]'
                        : 'border-white/10 hover:bg-white/10'
                    }`}
                    type="button"
                    onClick={() => setLoop((value) => !value)}
                  >
                    <Repeat2 size={11} /> LOOP
                  </button>
                </div>
              </div>

              <div className="grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_260px]">
                {/* Motion Viewport */}
                <div className="flex min-w-0 min-h-[280px] flex-col items-center justify-center bg-[#1E1E1E] px-3 py-4 sm:px-6">
                  <div className="relative mx-auto aspect-video max-h-full w-full max-w-[960px] overflow-hidden rounded-sm bg-[radial-gradient(ellipse_at_68%_45%,#2868a0,#102740_47%,#091522_100%)] shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
                    {clip.videoUrl ? (
                      <video
                        key={clip.videoUrl}
                        ref={videoRef}
                        className="absolute inset-0 h-full w-full object-cover opacity-60 saturate-75"
                        src={clip.videoUrl}
                        muted={muted}
                        loop={loop}
                        playsInline
                        preload="metadata"
                        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
                        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
                        onPlay={() => setPlaying(true)}
                        onPause={() => setPlaying(false)}
                        onError={() => setVideoError(true)}
                      />
                    ) : (
                      <div
                        className={`absolute inset-0 overflow-hidden ${
                          videoIndex === 1
                            ? 'bg-[radial-gradient(ellipse_at_68%_47%,#779226,#384b22_26%,transparent_56%),linear-gradient(125deg,#10170c,#293a1c_58%,#101710)]'
                            : videoIndex === 2
                              ? 'bg-[radial-gradient(ellipse_at_68%_47%,#7db2c9,#235071_25%,transparent_55%),linear-gradient(125deg,#091824,#153548_58%,#0a1520)]'
                              : videoIndex === 3
                                ? 'bg-[radial-gradient(ellipse_at_68%_47%,#806cae,#3e315d_25%,transparent_55%),linear-gradient(125deg,#121223,#292442_58%,#10111f)]'
                                : 'bg-[radial-gradient(ellipse_at_68%_47%,#2868a0,#102740_47%,#091522)]'
                        }`}
                      >
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(196,225,249,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(196,225,249,0.12)_1px,transparent_1px)] bg-[size:44px_44px] opacity-40" />
                        <motion.div
                          className="absolute left-[68%] top-1/2 h-[54%] aspect-square rounded-full border border-[#D4FF33]/70 shadow-[0_0_28px_rgba(212,255,51,0.15),inset_0_0_20px_rgba(212,255,51,0.1)]"
                          animate={playing ? { rotate: 360 } : { rotate: 18 }}
                          transition={
                            playing
                              ? { duration: 14, ease: 'linear', repeat: Infinity }
                              : { duration: 0.4 }
                          }
                          style={{ transform: 'translate(-50%,-50%) rotateX(66deg) rotateZ(-29deg)' }}
                        />
                        <motion.div
                          className="absolute left-[68%] top-1/2 grid h-[20%] aspect-square -translate-x-1/2 -translate-y-1/2 rotate-[30deg] place-items-center rounded-[28%] border border-white/50 bg-gradient-to-br from-white/40 via-slate-300/10 to-[#D4FF33]/20 shadow-[0_0_40px_rgba(81,168,234,0.3)] backdrop-blur-lg"
                          animate={playing ? { y: [-4, 6, -4] } : { y: 0 }}
                          transition={{
                            duration: 5,
                            ease: 'easeInOut',
                            repeat: playing ? Infinity : 0,
                          }}
                        >
                          <HexMark
                            className="h-1/2 w-1/2 -rotate-[30deg] drop-shadow-[0_0_8px_rgba(212,255,51,0.6)]"
                            variant="lime"
                          />
                        </motion.div>
                        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,16,29,0.72),rgba(5,16,29,0.08)_72%),linear-gradient(0deg,rgba(4,15,28,0.78),transparent_40%)]" />
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-[5%] text-white">
                      <div className="flex items-center gap-2">
                        <HexMark className="h-9 w-9 sm:h-11 sm:w-11" variant="lime" />
                        <span className="font-mono text-[7px] font-semibold leading-relaxed tracking-[0.12em]">
                          HEXRATECH<br /><small className="text-white/55">BRAND / MOTION</small>
                        </span>
                      </div>
                      <div>
                        <span className="font-mono text-[7px] font-semibold tracking-[0.12em] text-[#D4FF33]">
                          {clip.label}
                        </span>
                        <strong className="mt-1 block font-display text-[clamp(1.8rem,4vw,3.8rem)] font-bold leading-[0.88] tracking-[-0.075em]">
                          Ideas in<br /><i className="not-italic text-[#D4FF33]">motion.</i>
                        </strong>
                      </div>
                      <span className="font-mono text-[6px] tracking-[0.12em] text-white/55">
                        DESIGN SYSTEM / 2025
                      </span>
                    </div>
                    {videoError && (
                      <p className="absolute right-2 top-2 rounded-lg border border-white/20 bg-black/70 p-2 font-mono text-[8px] text-white">
                        Video unavailable. Check the URL in <code className="text-[#D4FF33]">motionVideos</code>.
                      </p>
                    )}
                    <div className="absolute inset-x-2 bottom-2 flex items-center gap-2 rounded-xl border border-white/30 bg-white/15 px-2 py-1.5 text-white shadow-lg backdrop-blur-xl sm:inset-x-3 sm:bottom-3 sm:gap-3 sm:px-3">
                      <button
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"
                        type="button"
                        aria-label={playing ? 'Pause clip' : 'Play clip'}
                        onClick={togglePlayback}
                      >
                        {playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
                      </button>
                      <button
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"
                        type="button"
                        aria-label={muted ? 'Unmute clip' : 'Mute clip'}
                        onClick={() => setMuted((value) => !value)}
                      >
                        {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                      </button>
                      <span className="font-mono text-[7px] text-white/80">{formatTime(currentTime)}</span>
                      <input
                        className="h-1 min-w-0 flex-1 cursor-pointer accent-[#D4FF33]"
                        aria-label="Clip timeline"
                        type="range"
                        min={0}
                        max={duration || 100}
                        step={0.1}
                        value={duration ? Math.min(currentTime, duration) : 0}
                        onChange={(event) => seekVideo(Number(event.target.value))}
                      />
                      <span className="font-mono text-[7px] text-white/80">{formatTime(duration)}</span>
                      <button
                        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full cursor-pointer ${
                          loop ? 'text-[#D4FF33]' : 'text-white/60'
                        } hover:bg-white/15`}
                        type="button"
                        aria-label={loop ? 'Disable loop' : 'Enable loop'}
                        onClick={() => setLoop((value) => !value)}
                      >
                        <Repeat2 size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="mx-auto flex w-full max-w-[960px] justify-between pt-2 font-mono text-[7px] tracking-[0.08em] text-white/40">
                    <span><i className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-[#89C994]" />COMPOSITION PREVIEW</span>
                    <span>1920 × 1080 &nbsp;·&nbsp; 60 FPS &nbsp;·&nbsp; PRORES 4444</span>
                  </div>
                </div>

                {/* Right Compositions Sidebar */}
                <aside className="border-t border-white/10 bg-[#252526] p-3 lg:border-l lg:border-t-0 overflow-y-auto">
                  <div className="mb-2 flex items-center justify-between font-mono text-[9px] font-semibold tracking-[0.12em] text-white/70">
                    <span>COMPOSITIONS</span>
                    <span className="text-white/35">04</span>
                  </div>
                  <div className="flex gap-1 overflow-x-auto lg:flex-col">
                    {motionVideos.map((item, index) => (
                      <button
                        type="button"
                        key={item.title}
                        className={`flex min-w-[160px] flex-1 items-center gap-2 rounded-lg border p-1.5 text-left transition cursor-pointer lg:min-w-0 ${
                          videoIndex === index
                            ? 'border-[#0D99FF]/40 bg-[#0D99FF]/10'
                            : 'border-transparent hover:bg-white/5'
                        }`}
                        onClick={() => selectVideo(index)}
                        aria-pressed={videoIndex === index}
                      >
                        <span
                          className={`relative grid h-9 w-12 shrink-0 place-items-center overflow-hidden rounded ${
                            index === 1
                              ? 'bg-gradient-to-br from-[#D4FF33] to-[#739513]'
                              : index === 2
                                ? 'bg-gradient-to-br from-[#1A3352] to-[#6EA3BC]'
                                : index === 3
                                  ? 'bg-gradient-to-br from-[#25224E] to-[#8669B1]'
                                  : 'bg-gradient-to-br from-[#0D1B2B] to-[#155B89]'
                          }`}
                        >
                          <HexMark className="relative z-10 h-5 w-5" variant={index === 1 ? 'dark' : 'lime'} />
                          <i className="absolute right-[-12px] top-2 h-1 w-12 rotate-[-35deg] bg-[#D4FF33]/70" />
                        </span>
                        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                          <b className="truncate text-[9px] font-medium text-white/85">{item.title}</b>
                          <small className="text-[7.5px] text-white/45">{item.subtitle}</small>
                        </span>
                        <span
                          className={`grid h-5 w-5 shrink-0 place-items-center rounded-full font-mono text-[7.5px] ${
                            videoIndex === index ? 'bg-[#D4FF33] text-[#0F1115]' : 'text-white/40'
                          }`}
                        >
                          {videoIndex === index ? <Play size={10} fill="currentColor" /> : `0${index + 1}`}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 hidden border-t border-white/10 pt-3 font-mono lg:block">
                    <span className="block text-[7.5px] tracking-[0.12em] text-white/40">ACTIVE COMPOSITION</span>
                    <b className="mt-1.5 block break-all text-[8.5px] font-medium text-white/75">{clip.file}</b>
                    <small className="mt-1.5 block text-[7.5px] text-white/40">1920 × 1080 px &nbsp; / &nbsp; 60 FPS</small>
                  </div>
                </aside>
              </div>

              {/* Bottom Keyframe Sequence Timeline */}
              <div className="shrink-0 border-t border-white/10 bg-[#252526] px-3 py-2 sm:px-4">
                <div className="mb-2 flex items-center gap-3 font-mono text-[8px] tracking-[0.08em] text-white/45">
                  <span>SEQUENCE</span>
                  <b className="text-white/75">{clip.title}</b>
                  <span className="ml-auto text-white/60">
                    {formatTime(currentTime)} <i className="text-white/30">/</i> {formatTime(duration)}
                  </span>
                  <button
                    className={`${loop ? 'text-[#D4FF33]' : 'text-white/40'} cursor-pointer`}
                    type="button"
                    aria-label="Toggle timeline loop"
                    onClick={() => setLoop((value) => !value)}
                  >
                    <Repeat2 size={13} />
                  </button>
                </div>
                <div className="grid grid-cols-[58px_minmax(0,1fr)] gap-2">
                  <div className="flex flex-col justify-between py-0.5 font-mono text-[7px] text-white/45">
                    <span>Position</span><span>Scale</span><span>Opacity</span>
                  </div>
                  <div className="relative flex flex-col gap-1">
                    {['#68A2D0', '#C6A866', '#7BA482'].map((color, trackIndex) => (
                      <div className="relative h-3 rounded-sm bg-white/5" key={color}>
                        <span
                          className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2"
                          style={{ backgroundColor: `${color}66` }}
                        />
                        {keyframePositions.map((position, index) => (
                          <i
                            className="absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rotate-45 border bg-[#252526]"
                            style={{ left: `${position}%`, borderColor: color }}
                            key={`${trackIndex}-${index}`}
                          />
                        ))}
                      </div>
                    ))}
                    <span
                      className="pointer-events-none absolute -bottom-0.5 -top-0.5 w-px bg-[#ED6B56] transition-[left] duration-100"
                      style={{ left: `${duration ? Math.min(100, (currentTime / duration) * 100) : 0}%` }}
                    />
                  </div>
                </div>
                <div className="ml-[66px] mt-1 flex justify-between font-mono text-[6.5px] text-white/35">
                  <span>00:00</span><span>00:05</span><span>00:10</span><span>00:15</span><span>00:20</span><span>00:25</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Workspace Status Strip */}
        <footer className="flex h-7 shrink-0 items-center justify-between border-t border-white/10 bg-[#2C2C2C] px-3 font-mono text-[7px] tracking-[0.08em] text-white/45 sm:px-4">
          <span><i className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#89C994]" />LOCAL WORKSPACE / READY</span>
          <span>HEXRATECH CREATIVE STUDIO &nbsp;·&nbsp; V 2.5.01</span>
        </footer>
      </main>
    </div>
  )
}
