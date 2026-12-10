import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Frame,
  Layers,
  MessageSquare,
  Minus,
  MousePointer2,
  PanelLeft,
  Play,
  Plus,
  Sliders,
  Smartphone,
  Sparkles,
  Type,
  X,
} from 'lucide-react'
import { HexMark } from './HexMark'

type FigmaTool = 'move' | 'frame' | 'text' | 'comment'
type InspectorTab = 'design' | 'inspect'
type LeftTab = 'layers' | 'assets'

interface ArtboardConfig {
  id: string
  name: string
  category: string
  width: number
  height: number
  x: number
  y: number
  fill: string
  defaultRadius: number
  defaultBlur: number
}

interface CanvasComment {
  id: string
  x: number
  y: number
  author: string
  text: string
}

const ARTBOARDS: ArtboardConfig[] = [
  {
    id: 'tokens',
    name: '01 / Surface & Color Tokens',
    category: 'FOUNDATIONS',
    width: 340,
    height: 256,
    x: 40,
    y: 44,
    fill: '#FFFFFF',
    defaultRadius: 24,
    defaultBlur: 20,
  },
  {
    id: 'components',
    name: '02 / Apple Glass Kit',
    category: 'COMPONENTS',
    width: 360,
    height: 256,
    x: 416,
    y: 44,
    fill: '#0B4F9F',
    defaultRadius: 24,
    defaultBlur: 22,
  },
  {
    id: 'typography',
    name: '03 / Type & Spacing Scale',
    category: 'SPECIMEN',
    width: 340,
    height: 248,
    x: 40,
    y: 336,
    fill: '#F8FAFC',
    defaultRadius: 22,
    defaultBlur: 16,
  },
  {
    id: 'mobile-preview',
    name: '04 / Mobile 390px Frame',
    category: 'RESPONSIVE',
    width: 360,
    height: 248,
    x: 416,
    y: 336,
    fill: '#0F1115',
    defaultRadius: 26,
    defaultBlur: 24,
  },
]

const COLOR_TOKENS = [
  { name: 'sapphire.deep', hex: '#0B4F9F', role: 'Primary Atmospheric Base' },
  { name: 'cobalt.mid', hex: '#3898EC', role: 'Interactive Highlights' },
  { name: 'electric.lime', hex: '#D4FF33', role: 'Primary Action & Metrics' },
  { name: 'obsidian.ink', hex: '#0F1115', role: 'High-Contrast Typography' },
  { name: 'glass.light', hex: 'rgba(255,255,255,0.65)', role: 'Frosted Light Surface' },
]

interface FigmaPageProps {
  onBack: () => void
  onBookSystem: () => void
}

export const FigmaPage: React.FC<FigmaPageProps> = ({
  onBack,
  onBookSystem,
}) => {
  const canvasRef = useRef<HTMLDivElement>(null)

  const [activeTool, setActiveTool] = useState<FigmaTool>('move')
  const [selectedId, setSelectedId] = useState<string>('components')
  const [leftTab, setLeftTab] = useState<LeftTab>('layers')
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('design')
  const [zoom, setZoom] = useState<number>(100)

  // Live editable properties synced between canvas & inspector
  const [radiusMap, setRadiusMap] = useState<Record<string, number>>({
    tokens: 24,
    components: 24,
    typography: 22,
    'mobile-preview': 26,
  })
  const [blurMap, setBlurMap] = useState<Record<string, number>>({
    tokens: 20,
    components: 22,
    typography: 16,
    'mobile-preview': 24,
  })
  const [activeTokenHex, setActiveTokenHex] = useState<string>('#D4FF33')
  const [editableCtaLabel, setEditableCtaLabel] = useState<string>('BOOK A CALL')
  const [pillActiveState, setPillActiveState] = useState<boolean>(true)
  const [copiedCode, setCopiedCode] = useState<boolean>(false)
  const [prototypeToast, setPrototypeToast] = useState<boolean>(false)

  // Mobile responsive drawers
  const [mobileLayersOpen, setMobileLayersOpen] = useState<boolean>(false)
  const [mobileInspectOpen, setMobileInspectOpen] = useState<boolean>(false)

  // Custom Figma Cursor tracking inside canvas
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({ x: -200, y: -200 })
  const [cursorInside, setCursorInside] = useState<boolean>(false)

  // Interactive Comments on canvas
  const [comments, setComments] = useState<CanvasComment[]>([
    {
      id: 'c-1',
      x: 368,
      y: 36,
      author: 'Maya Lin',
      text: 'Verified 20px backdrop-filter + 1px specular border parity with React.',
    },
  ])
  const [openCommentId, setOpenCommentId] = useState<string | null>(null)

  // Multiplayer ambient cursor animation
  const [mayaCursor, setMayaCursor] = useState({ x: 520, y: 185 })
  useEffect(() => {
    let t = 0
    const id = window.setInterval(() => {
      t += 0.04
      setMayaCursor({
        x: 490 + Math.cos(t) * 85,
        y: 175 + Math.sin(t * 1.4) * 55,
      })
    }, 50)
    return () => window.clearInterval(id)
  }, [])

  // Keyboard shortcuts like real Figma (V, F, T, C)
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return
      }
      const k = e.key.toLowerCase()
      if (k === 'v') setActiveTool('move')
      if (k === 'f') setActiveTool('frame')
      if (k === 't') setActiveTool('text')
      if (k === 'c') setActiveTool('comment')
      if (e.key === 'Escape') {
        setOpenCommentId(null)
        setMobileLayersOpen(false)
        setMobileInspectOpen(false)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  const selectedBoard =
    ARTBOARDS.find((b) => b.id === selectedId) ?? ARTBOARDS[0]
  const currentRadius = radiusMap[selectedBoard.id] ?? 24
  const currentBlur = blurMap[selectedBoard.id] ?? 20

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setCursorPos({
      x: e.clientX,
      y: e.clientY,
    })
    if (!cursorInside) setCursorInside(true)
  }

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (activeTool !== 'comment') return
    const rect = canvasRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = Math.round(e.clientX - rect.left)
    const y = Math.round(e.clientY - rect.top)
    const newId = `c-${Date.now()}`
    setComments((prev) => [
      ...prev,
      {
        id: newId,
        x,
        y,
        author: 'You',
        text: `Token note pinned at (${x}, ${y}) — ready for dev handoff.`,
      },
    ])
    setOpenCommentId(newId)
    setActiveTool('move')
  }

  const cssSnippet = `/* ${selectedBoard.name} */
.hexra-${selectedBoard.id} {
  border-radius: ${currentRadius}px;
  backdrop-filter: blur(${currentBlur}px) saturate(180%);
  -webkit-backdrop-filter: blur(${currentBlur}px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.35);
  accent-color: ${activeTokenHex};
}`

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(cssSnippet).catch(() => {})
    setCopiedCode(true)
    setTimeout(() => setCopiedCode(false), 1800)
  }

  const toolBadgeLabel =
    activeTool === 'move'
      ? 'You • Move'
      : activeTool === 'frame'
        ? 'You • Frame'
        : activeTool === 'text'
          ? 'You • Text'
          : 'You • Pin Note'

  return (
    <div className="min-h-screen flex flex-col bg-[#1E1E1E] text-white selection:bg-[#0D99FF] selection:text-white overflow-x-hidden">
      {/* Top Figma Studio Toolbar */}
      <header className="sticky top-0 z-40 h-13 sm:h-14 bg-[#2C2C2C] border-b border-white/10 px-2.5 sm:px-4 flex items-center justify-between gap-2">
        {/* Left: Back to HexraTech + Tool Switcher */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-white/8 hover:bg-white/15 border border-white/10 text-xs font-medium text-white transition-colors shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden xs:inline sm:inline">HexraTech</span>
          </button>

          {/* Tool Selector */}
          <div
            role="toolbar"
            aria-label="Figma canvas tools"
            className="flex items-center gap-0.5 bg-[#1E1E1E] p-1 rounded-lg border border-white/8"
          >
            {[
              { id: 'move' as const, icon: MousePointer2, label: 'Move (V)' },
              { id: 'frame' as const, icon: Frame, label: 'Frame (F)' },
              { id: 'text' as const, icon: Type, label: 'Text (T)' },
              { id: 'comment' as const, icon: MessageSquare, label: 'Comment (C)' },
            ].map((tool) => {
              const Icon = tool.icon
              const active = activeTool === tool.id
              return (
                <button
                  key={tool.id}
                  type="button"
                  title={tool.label}
                  aria-label={tool.label}
                  onClick={() => setActiveTool(tool.id)}
                  className={`w-7 h-7 sm:w-8 sm:h-7 rounded-md flex items-center justify-center transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0D99FF] text-white shadow-xs'
                      : 'text-white/65 hover:text-white hover:bg-white/8'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </button>
              )
            })}
          </div>
        </div>

        {/* Center: File Title + Breadcrumb */}
        <div className="hidden md:flex items-center gap-2 text-xs text-white/80 truncate">
          <HexMark className="w-4 h-4 shrink-0" variant="lime" />
          <span className="text-white/45">HexraTech Systems</span>
          <span className="text-white/30">/</span>
          <span className="font-semibold text-white truncate">
            Glassify Design System v4.2
          </span>
          <span className="ml-1 font-mono text-[10px] px-2 py-0.5 rounded bg-white/8 text-[#D4FF33]">
            LIVE SYNC
          </span>
        </div>

        {/* Right: Collaborators, Zoom, Prototype & Book CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Multiplayer Avatars */}
          <div className="hidden lg:flex items-center -space-x-1.5 mr-1">
            <span
              title="Maya Lin — Design Lead"
              className="w-6 h-6 rounded-full bg-[#0D99FF] text-[10px] font-mono font-bold flex items-center justify-center ring-2 ring-[#2C2C2C]"
            >
              ML
            </span>
            <span
              title="You — Interactive Guest"
              className="w-6 h-6 rounded-full bg-[#D4FF33] text-[#0F1115] text-[10px] font-mono font-bold flex items-center justify-center ring-2 ring-[#2C2C2C]"
            >
              YOU
            </span>
          </div>

          {/* Zoom Controls (Desktop/Tablet) */}
          <div className="hidden sm:flex items-center gap-1 bg-[#1E1E1E] px-1.5 py-1 rounded-lg border border-white/8 text-[11px] font-mono">
            <button
              type="button"
              aria-label="Zoom out"
              onClick={() => setZoom((z) => Math.max(70, z - 10))}
              className="p-0.5 text-white/65 hover:text-white cursor-pointer"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="px-1.5 text-white/85 w-10 text-center">{zoom}%</span>
            <button
              type="button"
              aria-label="Zoom in"
              onClick={() => setZoom((z) => Math.min(130, z + 10))}
              className="p-0.5 text-white/65 hover:text-white cursor-pointer"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>

          {/* Play Prototype */}
          <button
            type="button"
            onClick={() => {
              setPrototypeToast(true)
              setTimeout(() => setPrototypeToast(false), 2400)
            }}
            title="Preview Interactive Prototype"
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/8 hover:bg-white/15 text-xs text-white/90 transition-colors cursor-pointer"
          >
            <Play className="w-3 h-3 fill-current" />
          </button>

          {/* Primary CTA */}
          <button
            type="button"
            onClick={onBookSystem}
            className="inline-flex items-center gap-1.5 bg-[#D4FF33] hover:bg-[#dcff57] text-[#0F1115] font-mono-label text-[10px] sm:text-[10.5px] font-semibold px-3 sm:px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer"
          >
            <span>REQUEST KIT</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.3]" />
          </button>
        </div>
      </header>

      {/* Mobile Sub-Toolbar for Layers / Inspector / File Name */}
      <div className="lg:hidden bg-[#252526] border-b border-white/10 px-3 py-2 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            setMobileLayersOpen((v) => !v)
            setMobileInspectOpen(false)
          }}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
            mobileLayersOpen
              ? 'bg-[#0D99FF] text-white'
              : 'bg-white/8 text-white/80'
          }`}
        >
          <PanelLeft className="w-3.5 h-3.5" />
          <span>Layers</span>
        </button>

        <span className="font-mono text-[10.5px] text-white/75 truncate">
          {selectedBoard.name}
        </span>

        <button
          type="button"
          onClick={() => {
            setMobileInspectOpen((v) => !v)
            setMobileLayersOpen(false)
          }}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
            mobileInspectOpen
              ? 'bg-[#0D99FF] text-white'
              : 'bg-white/8 text-white/80'
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>Inspect</span>
        </button>
      </div>

      {/* Main 3-Pane Figma Workspace */}
      <div className="relative flex-1 flex overflow-hidden">
        {(mobileLayersOpen || mobileInspectOpen) && (
          <div
            aria-hidden="true"
            onClick={() => {
              setMobileLayersOpen(false)
              setMobileInspectOpen(false)
            }}
            className="lg:hidden fixed inset-0 top-[96px] z-20 bg-black/50 backdrop-blur-xs"
          />
        )}
        {/* LEFT PANEL: Layers & Assets (Desktop fixed, Mobile slide-over) */}
        <aside
          className={`${
            mobileLayersOpen
              ? 'fixed inset-y-0 left-0 top-[96px] z-30 flex w-64 shadow-2xl'
              : 'hidden'
          } lg:static lg:flex lg:w-60 xl:w-64 flex-col bg-[#2C2C2C] border-r border-white/10 shrink-0 select-none`}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setLeftTab('layers')}
                className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                  leftTab === 'layers'
                    ? 'bg-white/12 text-white'
                    : 'text-white/55 hover:text-white'
                }`}
              >
                Layers
              </button>
              <button
                type="button"
                onClick={() => setLeftTab('assets')}
                className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                  leftTab === 'assets'
                    ? 'bg-white/12 text-white'
                    : 'text-white/55 hover:text-white'
                }`}
              >
                Assets
              </button>
            </div>
            <button
              type="button"
              onClick={() => setMobileLayersOpen(false)}
              className="lg:hidden p-1 text-white/60 hover:text-white cursor-pointer"
              aria-label="Close layers"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {leftTab === 'layers' ? (
              <>
                <div className="px-2 py-1 font-mono-label text-[9.5px] text-white/40">
                  PAGE 1 • GLASSIFY SYSTEM
                </div>
                {ARTBOARDS.map((board) => {
                  const isSel = board.id === selectedId
                  return (
                    <button
                      key={board.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(board.id)
                        setMobileLayersOpen(false)
                      }}
                      className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-left text-xs transition-colors cursor-pointer ${
                        isSel
                          ? 'bg-[#0D99FF]/22 text-white border border-[#0D99FF]/60'
                          : 'text-white/75 hover:bg-white/6 border border-transparent'
                      }`}
                    >
                      <Frame
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isSel ? 'text-[#0D99FF]' : 'text-white/45'
                        }`}
                      />
                      <span className="truncate font-medium">{board.name}</span>
                    </button>
                  )
                })}

                <div className="pt-3 px-2 py-1 font-mono-label text-[9.5px] text-white/40">
                  PUBLISHED TOKENS
                </div>
                {COLOR_TOKENS.map((t) => (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => {
                      setActiveTokenHex(t.hex)
                      setSelectedId('tokens')
                    }}
                    className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md text-[11px] text-white/70 hover:bg-white/6 cursor-pointer"
                  >
                    <span className="flex items-center gap-2 truncate">
                      <span
                        className="w-3 h-3 rounded-sm border border-white/25 shrink-0"
                        style={{ background: t.hex }}
                      />
                      <span className="font-mono truncate">{t.name}</span>
                    </span>
                    <span className="font-mono text-[9.5px] text-white/40">
                      Var
                    </span>
                  </button>
                ))}
              </>
            ) : (
              <div className="p-2 space-y-2.5">
                <div className="font-mono-label text-[9.5px] text-white/45">
                  LOCAL COMPONENTS (4)
                </div>
                {[
                  { title: 'Pill CTA / Electric Lime', sub: 'Variant: Default' },
                  { title: 'Nav / Frosted Bar', sub: 'blur(22px)' },
                  { title: 'Card / 3D Tilt Glass', sub: 'Auto-layout' },
                  { title: 'Mobile / Coverflow Card', sub: '390px Grid' },
                ].map((asset) => (
                  <button
                    key={asset.title}
                    type="button"
                    onClick={() => {
                      setSelectedId('components')
                      setMobileLayersOpen(false)
                    }}
                    className="w-full text-left p-2.5 rounded-xl bg-[#1E1E1E] border border-white/8 hover:border-[#0D99FF]/60 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-medium text-white">
                      <Layers className="w-3.5 h-3.5 text-[#A78BFA]" />
                      <span>{asset.title}</span>
                    </div>
                    <div className="mt-1 font-mono text-[10px] text-white/45">
                      {asset.sub}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="p-3 border-t border-white/10 text-[10.5px] text-white/50 font-mono flex items-center justify-between">
            <span>V: Move • F: Frame</span>
            <span>C: Pin</span>
          </div>
        </aside>

        {/* CENTER INTERACTIVE FIGMA CANVAS */}
        <main
          ref={canvasRef}
          onMouseMove={handleCanvasMouseMove}
          onMouseEnter={() => setCursorInside(true)}
          onMouseLeave={() => setCursorInside(false)}
          onClick={handleCanvasClick}
          className="relative flex-1 bg-[#1E1E1E] overflow-auto md:cursor-none"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        >
          {/* Custom Figma Design Cursor (Desktop Pointer) */}
          {cursorInside && (
            <div
              aria-hidden="true"
              className="hidden md:block pointer-events-none fixed z-50"
              style={{
                left: cursorPos.x,
                top: cursorPos.y,
                transform: 'translate(-2px, -2px)',
              }}
            >
              {/* Figma Crisp Arrow SVG */}
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                className="drop-shadow-[0_3px_8px_rgba(0,0,0,0.45)]"
              >
                <path
                  d="M4.5 3.5L18.5 11.2L11.6 13.3L9.3 20.1L4.5 3.5Z"
                  fill={activeTool === 'comment' ? '#D4FF33' : '#0D99FF'}
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
              {/* Floating Figma Designer Tag */}
              <div
                className={`ml-4 -mt-1 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold shadow-lg whitespace-nowrap ${
                  activeTool === 'comment'
                    ? 'bg-[#D4FF33] text-[#0F1115]'
                    : 'bg-[#0D99FF] text-white'
                }`}
              >
                <span>{toolBadgeLabel}</span>
              </div>
            </div>
          )}

          {/* Prototype Toast */}
          <AnimatePresence>
            {prototypeToast && (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="sticky top-3 z-30 mx-auto w-fit px-4 py-2 rounded-full bg-[#0F1115]/90 backdrop-blur-xl border border-[#D4FF33]/50 text-xs font-medium text-white shadow-xl flex items-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D4FF33]" />
                <span>Interactive tokens synced — click any swatch or slider to edit live.</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Responsive Canvas Stage */}
          <div
            className="relative min-h-full p-4 sm:p-8 lg:p-10 transition-transform duration-200 origin-top-left"
            style={{
              transform: `scale(${zoom / 100})`,
            }}
          >
            {/* Ambient Multiplayer Cursor (Maya • Design Lead) */}
            <div
              aria-hidden="true"
              className="hidden xl:block pointer-events-none absolute z-20 transition-all duration-100"
              style={{ left: mayaCursor.x, top: mayaCursor.y }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4.5 3.5L18.5 11.2L11.6 13.3L9.3 20.1L4.5 3.5Z"
                  fill="#A855F7"
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="ml-3.5 -mt-1 inline-block px-2 py-0.5 rounded-full bg-[#A855F7] text-white text-[10px] font-semibold shadow-md">
                Maya • Lead
              </span>
            </div>

            {/* Pinned Comment Markers */}
            {comments.map((comment) => {
              const isOpen = openCommentId === comment.id
              return (
                <div
                  key={comment.id}
                  className="hidden md:block absolute z-30"
                  style={{ left: comment.x, top: comment.y }}
                  onClick={(e) => {
                    e.stopPropagation()
                    setOpenCommentId(isOpen ? null : comment.id)
                  }}
                >
                  <button
                    type="button"
                    aria-label={`Comment by ${comment.author}`}
                    className="w-7 h-7 rounded-full rounded-bl-none bg-[#D4FF33] text-[#0F1115] font-mono text-[10px] font-bold flex items-center justify-center shadow-lg border-2 border-[#0F1115] md:cursor-none"
                  >
                    {comment.author[0]}
                  </button>
                  {isOpen && (
                    <div className="mt-1.5 w-60 p-3 rounded-xl bg-[#2C2C2C] border border-white/15 shadow-2xl text-xs text-white">
                      <div className="font-semibold text-[#D4FF33] mb-1">
                        {comment.author}
                      </div>
                      <p className="text-white/80 leading-relaxed">{comment.text}</p>
                    </div>
                  )}
                </div>
              )
            })}

            {/* Artboard Grid: Responsive Flex/Grid so mobile stacks cleanly while desktop preserves spacious Figma layout */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 max-w-[920px] mx-auto pb-16">
              {/* FRAME 1: Surface & Color Tokens */}
              {(() => {
                const board = ARTBOARDS[0]
                const isSel = selectedId === board.id
                const rad = radiusMap[board.id]
                const blurVal = blurMap[board.id]
                return (
                  <div className="relative pt-6">
                    <div className="flex items-center justify-between mb-2 px-1">
                      <span
                        className={`font-mono text-[11px] font-medium ${
                          isSel ? 'text-[#0D99FF]' : 'text-white/50'
                        }`}
                      >
                        {board.name}
                      </span>
                      <span className="font-mono text-[10px] text-white/35">
                        {board.width} × {board.height}
                      </span>
                    </div>

                    <div
                      onClick={(e) => {
                        if (activeTool === 'comment') return
                        e.stopPropagation()
                        setSelectedId(board.id)
                      }}
                      style={{
                        borderRadius: `${rad}px`,
                        backdropFilter: `blur(${blurVal}px)`,
                      }}
                      className={`relative p-5 bg-white text-[#0F1115] transition-shadow ${
                        isSel
                          ? 'ring-2 ring-[#0D99FF] shadow-[0_0_0_1px_#0D99FF,0_25px_50px_-12px_rgba(0,0,0,0.5)]'
                          : 'ring-1 ring-white/20 hover:ring-[#0D99FF]/60'
                      }`}
                    >
                      {/* Figma Resize Handles when selected */}
                      {isSel && <SelectionHandles />}

                      <div className="flex items-center justify-between mb-4">
                        <span className="font-mono-label text-[10px] text-[#0F1115]/55">
                          W3C COLOR &amp; GLASS VARIABLES
                        </span>
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#0F1115]/6 font-semibold">
                          radius: {rad}px
                        </span>
                      </div>

                      <div className="grid grid-cols-5 gap-2 mb-4">
                        {COLOR_TOKENS.map((t) => (
                          <button
                            key={t.name}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              setSelectedId(board.id)
                              setActiveTokenHex(t.hex)
                            }}
                            title={`${t.name}: ${t.hex}`}
                            className={`group flex flex-col items-center gap-1.5 p-1.5 rounded-xl border transition-all md:cursor-none cursor-pointer ${
                              activeTokenHex === t.hex
                                ? 'border-[#0D99FF] bg-[#0D99FF]/8'
                                : 'border-[#0F1115]/10 hover:border-[#0F1115]/30'
                            }`}
                          >
                            <span
                              className="w-full h-9 rounded-lg border border-black/10 shadow-xs"
                              style={{ background: t.hex }}
                            />
                            <span className="font-mono text-[8.5px] text-[#0F1115]/75 truncate w-full text-center">
                              {t.name.split('.')[0]}
                            </span>
                          </button>
                        ))}
                      </div>

                      <div className="rounded-xl bg-[#0F1115]/[0.04] border border-[#0F1115]/8 p-3 font-mono text-[11px] flex items-center justify-between">
                        <div>
                          <div className="text-[#0F1115]/55 text-[10px]">
                            ACTIVE TOKEN
                          </div>
                          <div className="font-semibold text-[#0F1115]">
                            {activeTokenHex}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-[#0F1115]/55 text-[10px]">
                            GLASS BLUR
                          </div>
                          <div className="font-semibold text-[#0B4F9F]">
                            blur({blurVal}px)
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })()}

              {/* FRAME 2: Apple Glass Component Kit */}
              {(() => {
                const board = ARTBOARDS[1]
                const isSel = selectedId === board.id
                const rad = radiusMap[board.id]
                const blurVal = blurMap[board.id]
                return (
                  <div className="relative pt-6">
                    <div className="flex items-center justify-between mb-2 px-1">
                      <span
                        className={`font-mono text-[11px] font-medium ${
                          isSel ? 'text-[#0D99FF]' : 'text-white/50'
                        }`}
                      >
                        {board.name}
                      </span>
                      <span className="font-mono text-[10px] text-white/35">
                        {board.width} × {board.height}
                      </span>
                    </div>

                    <div
                      onClick={(e) => {
                        if (activeTool === 'comment') return
                        e.stopPropagation()
                        setSelectedId(board.id)
                      }}
                      style={{
                        borderRadius: `${rad}px`,
                        background:
                          'linear-gradient(155deg, #0B4F9F 0%, #247CD9 55%, #3898EC 100%)',
                      }}
                      className={`relative p-5 text-white transition-shadow ${
                        isSel
                          ? 'ring-2 ring-[#0D99FF] shadow-[0_0_0_1px_#0D99FF,0_25px_50px_-12px_rgba(0,0,0,0.5)]'
                          : 'ring-1 ring-white/20 hover:ring-[#0D99FF]/60'
                      }`}
                    >
                      {isSel && <SelectionHandles />}

                      <div className="flex items-center justify-between mb-4">
                        <span className="font-mono-label text-[10px] text-white/75">
                          AUTO-LAYOUT VARIANTS
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            setPillActiveState((p) => !p)
                          }}
                          className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-white/15 border border-white/30 text-white hover:bg-white/25 cursor-pointer md:cursor-none"
                        >
                          State: {pillActiveState ? 'Default' : 'Pressed'}
                        </button>
                      </div>

                      {/* Interactive Glass Pill Bar Mock */}
                      <div
                        className="rounded-full px-3.5 py-2 flex items-center justify-between border border-white/35 mb-4"
                        style={{
                          background: 'rgba(255,255,255,0.16)',
                          backdropFilter: `blur(${blurVal}px)`,
                        }}
                      >
                        <div className="flex items-center gap-2">
                          <HexMark className="w-4 h-4" variant="light" />
                          <span className="font-display text-xs font-bold">
                            HexraTech
                          </span>
                        </div>
                        <span className="font-mono text-[9.5px] text-white/80">
                          HOME • WORK
                        </span>
                      </div>

                      {/* Editable CTA Component */}
                      <div className="flex flex-wrap items-center gap-2.5">
                        <div
                          className={`inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full font-mono-label text-[10.5px] font-semibold transition-transform ${
                            pillActiveState ? 'scale-100' : 'scale-95'
                          }`}
                          style={{
                            background: activeTokenHex === 'rgba(255,255,255,0.65)' ? '#D4FF33' : activeTokenHex,
                            color:
                              activeTokenHex === '#0B4F9F' || activeTokenHex === '#0F1115'
                                ? '#FFFFFF'
                                : '#0F1115',
                          }}
                        >
                          {activeTool === 'text' ? (
                            <input
                              type="text"
                              value={editableCtaLabel}
                              onClick={(e) => e.stopPropagation()}
                              onChange={(e) => setEditableCtaLabel(e.target.value)}
                              className="bg-transparent border-b border-current outline-none w-24 text-[10.5px] uppercase"
                            />
                          ) : (
                            <span>{editableCtaLabel}</span>
                          )}
                          <span className="w-6 h-6 rounded-full bg-[#0F1115] text-white flex items-center justify-center">
                            <ArrowUpRight className="w-3 h-3" />
                          </span>
                        </div>

                        <div
                          className="px-3.5 py-2 rounded-full border border-white/35 text-[10.5px] font-mono"
                          style={{
                            background: 'rgba(255,255,255,0.14)',
                            backdropFilter: `blur(${blurVal}px)`,
                          }}
                        >
                          VIEW WORK
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })()}

              {/* FRAME 3: Typography & Spacing Redlines */}
              {(() => {
                const board = ARTBOARDS[2]
                const isSel = selectedId === board.id
                const rad = radiusMap[board.id]
                return (
                  <div className="relative pt-4">
                    <div className="flex items-center justify-between mb-2 px-1">
                      <span
                        className={`font-mono text-[11px] font-medium ${
                          isSel ? 'text-[#0D99FF]' : 'text-white/50'
                        }`}
                      >
                        {board.name}
                      </span>
                      <span className="font-mono text-[10px] text-white/35">
                        {board.width} × {board.height}
                      </span>
                    </div>

                    <div
                      onClick={(e) => {
                        if (activeTool === 'comment') return
                        e.stopPropagation()
                        setSelectedId(board.id)
                      }}
                      style={{ borderRadius: `${rad}px` }}
                      className={`relative p-5 bg-[#F8FAFC] text-[#0F1115] transition-shadow ${
                        isSel
                          ? 'ring-2 ring-[#0D99FF] shadow-[0_0_0_1px_#0D99FF,0_25px_50px_-12px_rgba(0,0,0,0.5)]'
                          : 'ring-1 ring-white/20 hover:ring-[#0D99FF]/60'
                      }`}
                    >
                      {isSel && <SelectionHandles />}

                      <div className="flex items-center justify-between mb-3">
                        <span className="font-mono-label text-[10px] text-[#0B4F9F]">
                          TYPE &amp; REDLINE SCALE
                        </span>
                        <span className="font-mono text-[10px] text-[#FF4D4D] font-semibold">
                          -0.03em tracking
                        </span>
                      </div>

                      <div className="space-y-3">
                        <div className="p-2.5 rounded-xl border border-dashed border-[#FF4D4D]/50 bg-[#FF4D4D]/[0.03]">
                          <div className="font-display font-bold text-[22px] leading-tight tracking-[-0.03em]">
                            Plus Jakarta Sans
                          </div>
                          <div className="font-mono text-[9.5px] text-[#FF4D4D] mt-0.5">
                            H1 Display • 62px / 1.05 • SemiBold
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <div className="flex-1 p-2.5 rounded-xl bg-white border border-[#0F1115]/8">
                            <div className="text-xs font-semibold">Inter UI</div>
                            <div className="font-mono text-[9.5px] text-[#0F1115]/50">
                              16px / 1.6 Body
                            </div>
                          </div>
                          <div className="flex-1 p-2.5 rounded-xl bg-white border border-[#0F1115]/8">
                            <div className="font-mono text-xs font-semibold">
                              JetBrains Mono
                            </div>
                            <div className="font-mono text-[9.5px] text-[#0F1115]/50">
                              11px Micro-Tag
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })()}

              {/* FRAME 4: Mobile 390px Responsive Frame */}
              {(() => {
                const board = ARTBOARDS[3]
                const isSel = selectedId === board.id
                const rad = radiusMap[board.id]
                return (
                  <div className="relative pt-4">
                    <div className="flex items-center justify-between mb-2 px-1">
                      <span
                        className={`font-mono text-[11px] font-medium ${
                          isSel ? 'text-[#0D99FF]' : 'text-white/50'
                        }`}
                      >
                        {board.name}
                      </span>
                      <span className="font-mono text-[10px] text-white/35">
                        390 × 844 • iOS
                      </span>
                    </div>

                    <div
                      onClick={(e) => {
                        if (activeTool === 'comment') return
                        e.stopPropagation()
                        setSelectedId(board.id)
                      }}
                      style={{ borderRadius: `${rad}px` }}
                      className={`relative p-5 bg-[#0F1115] text-white transition-shadow ${
                        isSel
                          ? 'ring-2 ring-[#0D99FF] shadow-[0_0_0_1px_#0D99FF,0_25px_50px_-12px_rgba(0,0,0,0.5)]'
                          : 'ring-1 ring-white/20 hover:ring-[#0D99FF]/60'
                      }`}
                    >
                      {isSel && <SelectionHandles />}

                      <div className="flex items-center justify-between mb-3">
                        <span className="inline-flex items-center gap-1.5 font-mono-label text-[10px] text-[#D4FF33]">
                          <Smartphone className="w-3.5 h-3.5" />
                          <span>390PX COVERFLOW</span>
                        </span>
                        <span className="font-mono text-[10px] text-white/50">
                          Touch Swipe
                        </span>
                      </div>

                      <div className="rounded-2xl p-4 bg-gradient-to-br from-[#0B4F9F] to-[#3898EC] border border-white/25 flex items-center justify-between gap-3">
                        <div className="space-y-1.5">
                          <div className="font-display text-sm font-semibold leading-tight">
                            Engineering scalable systems.
                          </div>
                          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#D4FF33] text-[#0F1115] font-mono text-[9px] font-bold">
                            BOOK A CALL ↗
                          </div>
                        </div>
                        <div className="w-16 h-20 rounded-xl bg-white/90 text-[#0F1115] p-2 shrink-0 shadow-lg flex flex-col justify-between">
                          <span className="font-mono text-[7px] text-[#0B4F9F] font-bold">
                            SLA
                          </span>
                          <span className="font-display text-xs font-bold">
                            99.98%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })()}
            </div>
          </div>
        </main>

        {/* RIGHT PANEL: Design & Inspect Sidebar */}
        <aside
          className={`${
            mobileInspectOpen
              ? 'fixed inset-y-0 right-0 top-[96px] z-30 flex w-72 shadow-2xl'
              : 'hidden'
          } lg:static lg:flex lg:w-64 xl:w-72 flex-col bg-[#2C2C2C] border-l border-white/10 shrink-0`}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setInspectorTab('design')}
                className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                  inspectorTab === 'design'
                    ? 'bg-white/12 text-white'
                    : 'text-white/55 hover:text-white'
                }`}
              >
                Design
              </button>
              <button
                type="button"
                onClick={() => setInspectorTab('inspect')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                  inspectorTab === 'inspect'
                    ? 'bg-white/12 text-white'
                    : 'text-white/55 hover:text-white'
                }`}
              >
                <Code2 className="w-3 h-3" />
                <span>Inspect</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => setMobileInspectOpen(false)}
              className="lg:hidden p-1 text-white/60 hover:text-white cursor-pointer"
              aria-label="Close inspector"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-3.5 space-y-5 text-xs">
            {/* Selected Frame Header */}
            <div>
              <div className="font-mono-label text-[9.5px] text-white/45 mb-1.5">
                SELECTED FRAME
              </div>
              <div className="px-2.5 py-2 rounded-lg bg-[#1E1E1E] border border-white/10 font-medium text-white truncate">
                {selectedBoard.name}
              </div>
            </div>

            {inspectorTab === 'design' ? (
              <>
                {/* Layout Metrics */}
                <div>
                  <div className="font-mono-label text-[9.5px] text-white/45 mb-2">
                    LAYOUT
                  </div>
                  <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
                    <div className="px-2.5 py-1.5 rounded bg-[#1E1E1E] border border-white/8 flex justify-between">
                      <span className="text-white/40">X</span>
                      <span>{selectedBoard.x}</span>
                    </div>
                    <div className="px-2.5 py-1.5 rounded bg-[#1E1E1E] border border-white/8 flex justify-between">
                      <span className="text-white/40">Y</span>
                      <span>{selectedBoard.y}</span>
                    </div>
                    <div className="px-2.5 py-1.5 rounded bg-[#1E1E1E] border border-white/8 flex justify-between">
                      <span className="text-white/40">W</span>
                      <span>{selectedBoard.width}</span>
                    </div>
                    <div className="px-2.5 py-1.5 rounded bg-[#1E1E1E] border border-white/8 flex justify-between">
                      <span className="text-white/40">H</span>
                      <span>{selectedBoard.height}</span>
                    </div>
                  </div>
                </div>

                {/* Interactive Corner Radius Slider */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono-label text-[9.5px] text-white/45">
                      CORNER RADIUS
                    </span>
                    <span className="font-mono text-[11px] text-[#D4FF33]">
                      {currentRadius}px
                    </span>
                  </div>
                  <input
                    type="range"
                    min={8}
                    max={36}
                    value={currentRadius}
                    onChange={(e) =>
                      setRadiusMap((prev) => ({
                        ...prev,
                        [selectedBoard.id]: Number(e.target.value),
                      }))
                    }
                    className="w-full accent-[#0D99FF] cursor-pointer"
                  />
                </div>

                {/* Interactive Glass Blur Slider */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono-label text-[9.5px] text-white/45">
                      GLASS BLUR
                    </span>
                    <span className="font-mono text-[11px] text-[#3898EC]">
                      {currentBlur}px
                    </span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={32}
                    value={currentBlur}
                    onChange={(e) =>
                      setBlurMap((prev) => ({
                        ...prev,
                        [selectedBoard.id]: Number(e.target.value),
                      }))
                    }
                    className="w-full accent-[#0D99FF] cursor-pointer"
                  />
                </div>

                {/* Fill Token */}
                <div>
                  <div className="font-mono-label text-[9.5px] text-white/45 mb-2">
                    ACCENT TOKEN
                  </div>
                  <div className="flex items-center justify-between px-2.5 py-2 rounded-lg bg-[#1E1E1E] border border-white/8">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-4 h-4 rounded border border-white/25"
                        style={{ background: activeTokenHex }}
                      />
                      <span className="font-mono text-[11px]">
                        {activeTokenHex}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-white/45">
                      100%
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono-label text-[9.5px] text-white/45">
                    CSS PROPERTIES
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1 text-[10.5px] font-mono text-[#D4FF33] hover:underline cursor-pointer"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="w-3 h-3" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-3 rounded-xl bg-[#1E1E1E] border border-white/10 font-mono text-[10.5px] leading-relaxed text-[#A2D2FF] overflow-x-auto">
                  {cssSnippet}
                </pre>
              </div>
            )}
          </div>

          <div className="p-3.5 border-t border-white/10">
            <button
              type="button"
              onClick={onBookSystem}
              className="w-full py-2.5 rounded-xl bg-[#0D99FF] hover:bg-[#1aa3ff] text-white font-semibold text-xs transition-colors cursor-pointer"
            >
              Build This Design System
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}

const SelectionHandles: React.FC = () => (
  <>
    <span className="pointer-events-none absolute -top-1 -left-1 w-2.5 h-2.5 bg-white border-2 border-[#0D99FF]" />
    <span className="pointer-events-none absolute -top-1 -right-1 w-2.5 h-2.5 bg-white border-2 border-[#0D99FF]" />
    <span className="pointer-events-none absolute -bottom-1 -left-1 w-2.5 h-2.5 bg-white border-2 border-[#0D99FF]" />
    <span className="pointer-events-none absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-white border-2 border-[#0D99FF]" />
  </>
)
