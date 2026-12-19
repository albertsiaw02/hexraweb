import { useRef, useState, type PointerEvent } from 'react'
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  CalendarDays,
  Check,
  ChevronDown,
  CircleDollarSign,
  Clock3,
  Download,
  Ellipsis,
  Filter,
  Headphones,
  LayoutDashboard,
  LockKeyhole,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Users,
} from 'lucide-react'
import { HexMark } from './HexMark'
import { GlassNav, type GlassNavTarget } from './GlassNav'

interface SaasPageProps {
  onBack: () => void
  onStartProject: () => void
  onOpenInfra: () => void
  onOpenBrandGraphics: () => void
  onNavigate: (target: GlassNavTarget) => void
}

type WorkflowKey = 'reservations' | 'settlements' | 'support'

const workflows: { id: WorkflowKey; number: string; label: string }[] = [
  { id: 'reservations', number: '01', label: 'Reservations' },
  { id: 'settlements', number: '02', label: 'Escrow & settlements' },
  { id: 'support', number: '03', label: 'Roles & support ops' },
]

const reservations = [
  { time: '09:00', guest: 'Avery Morgan', room: 'Suite 04', state: 'CHECKED IN', tone: 'green' },
  { time: '10:30', guest: 'Jordan Lee', room: 'Suite 08', state: 'HELD · 08:42', tone: 'amber' },
  { time: '12:00', guest: 'Riley Chen', room: 'Suite 02', state: 'CONFIRMED', tone: 'blue' },
  { time: '14:15', guest: 'Taylor Brooks', room: 'Suite 11', state: 'PAYMENT DUE', tone: 'red' },
]

const pillars = [
  {
    number: '01',
    icon: LockKeyhole,
    title: 'Tenant & data isolation',
    description:
      'Organization scoping, RBAC permissions, and relational consistency across every booking and balance.',
    meta: 'ORG SCOPE / RBAC / ACID',
  },
  {
    number: '02',
    icon: CircleDollarSign,
    title: 'Payment reconciliation',
    description:
      'Idempotent callbacks, retry queues, explicit refund states, and double-entry balance checks.',
    meta: 'WEBHOOKS / LEDGER / RETRIES',
  },
  {
    number: '03',
    icon: Bell,
    title: 'Notifications & reminders',
    description:
      'Background workers coordinate confirmations, check-in alerts, payout notices, and expiring holds.',
    meta: 'QUEUES / EMAIL / SCHEDULING',
  },
  {
    number: '04',
    icon: Download,
    title: 'Reporting & exports',
    description:
      'Filterable revenue, occupancy, and dispute tables ready for CSV and accounting handoff.',
    meta: 'ANALYTICS / CSV / AUDIT',
  },
]

const stages = [
  { number: '01', title: 'Schema & ledger design', detail: 'Domain model · money flows · access rules' },
  { number: '02', title: 'Booking & auth core', detail: 'Inventory · holds · operator accounts' },
  { number: '03', title: 'Escrow & webhooks', detail: 'Payment events · reconciliation · payouts' },
  { number: '04', title: 'Hardening & launch', detail: 'Load checks · runbooks · production release' },
]

export function SaasPage({
  onBack,
  onStartProject,
  onOpenInfra,
  onOpenBrandGraphics,
  onNavigate,
}: SaasPageProps) {
  const [activeWorkflow, setActiveWorkflow] = useState<WorkflowKey>('reservations')
  const previewRef = useRef<HTMLDivElement>(null)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 140, damping: 22 })
  const smoothY = useSpring(pointerY, { stiffness: 140, damping: 22 })
  const tiltX = useTransform(smoothY, [-0.5, 0.5], [4, -4])
  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-5, 5])
  const { scrollYProgress } = useScroll()
  const pageProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 24 })

  const handlePreviewMove = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5)
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5)
  }

  const resetPreviewTilt = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <div className="saas-page min-h-screen overflow-hidden text-[#101B2A]">
      <motion.div
        className="saas-reading-progress"
        style={{ scaleX: pageProgress }}
      />

      <GlassNav
        onNavigate={onNavigate}
        onStartProject={onStartProject}
        startLabel="START A BUILD"
        tone="light"
      />

      <main>
        <section className="saas-hero saas-container">
          <div className="saas-hero-copy">
            <button type="button" className="saas-back-link" onClick={onBack}>
              <ArrowLeft size={14} /> HEXRATECH / DIGITAL PRODUCTS
            </button>
            <div className="saas-eyebrow"><span /> SAAS PLATFORMS // BOOKING &amp; ESCROW</div>
            <h1>Multi-tenant platforms for bookings, payouts, and operations.</h1>
            <p className="saas-hero-subcopy">
              We engineer reservation engines, held-funds settlement flows, role-based dashboards,
              and support workflows that stay auditable at scale.
            </p>
            <div className="saas-hero-actions">
              <button type="button" className="saas-button-lime" onClick={onStartProject}>
                SCOPE YOUR PLATFORM <ArrowUpRight size={16} />
              </button>
              <a className="saas-button-glass" href="#workflows">
                EXPLORE FLOWS <ArrowDown size={15} />
              </a>
            </div>
            <div className="saas-hero-proof">
              <div className="saas-proof-avatars" aria-hidden="true">
                <span>HT</span><span>OP</span><span>FN</span>
              </div>
              <span>BUILT FOR OPERATORS, FINANCE &amp; SUPPORT TEAMS</span>
            </div>
          </div>

          <div
            className="saas-preview-scene"
            ref={previewRef}
            onPointerMove={handlePreviewMove}
            onPointerLeave={resetPreviewTilt}
          >
            <div className="saas-orbit saas-orbit-one" />
            <div className="saas-orbit saas-orbit-two" />
            <motion.div
              className="saas-dashboard"
              style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }}
            >
              <div className="saas-dashboard-topbar">
                <div className="saas-dashboard-brand">
                  <span className="saas-dashboard-mark"><HexMark className="h-5 w-5" variant="dark" /></span>
                  <span>stayflow<span className="saas-brand-dot">.</span></span>
                </div>
                <div className="saas-dashboard-top-actions">
                  <span className="saas-live"><i /> LIVE</span>
                  <button type="button" aria-label="Search"><Search size={15} /></button>
                  <button type="button" aria-label="Notifications"><Bell size={15} /></button>
                  <span className="saas-user-avatar">AM</span>
                </div>
              </div>
              <div className="saas-dashboard-body">
                <aside className="saas-dashboard-sidebar">
                  <span className="saas-sidebar-label">WORKSPACE</span>
                  <span className="saas-sidebar-active"><LayoutDashboard size={14} /> Overview</span>
                  <span><CalendarDays size={14} /> Reservations</span>
                  <span><CircleDollarSign size={14} /> Payouts</span>
                  <span><Headphones size={14} /> Support</span>
                  <div className="saas-sidebar-bottom">
                    <span><Users size={14} /> Team settings</span>
                    <span className="saas-tenant-badge"><i /> NORTHSTAR STAYS</span>
                  </div>
                </aside>
                <div className="saas-dashboard-main">
                  <div className="saas-dashboard-heading">
                    <div>
                      <span className="saas-dashboard-kicker">TUESDAY, 18 JUNE 2025</span>
                      <h3>Good morning, Alex <span>✦</span></h3>
                    </div>
                    <button type="button" className="saas-date-filter"><CalendarDays size={13} /> This week <ChevronDown size={12} /></button>
                  </div>
                  <div className="saas-stat-grid">
                    <div className="saas-stat-card"><span>ACTIVE BOOKINGS</span><strong>248</strong><small className="positive">↗ 12.8% <i>vs last week</i></small></div>
                    <div className="saas-stat-card"><span>HELD IN ESCROW</span><strong>$42,680</strong><small>18 <i>pending release</i></small></div>
                    <div className="saas-stat-card"><span>UPCOMING PAYOUT</span><strong>$8,240</strong><small>Jun 20 <i>· 4 operators</i></small></div>
                  </div>
                  <div className="saas-reservations">
                    <div className="saas-reservation-head">
                      <div><h4>{activeWorkflow === 'reservations' ? "Today's reservations" : activeWorkflow === 'settlements' ? 'Settlement activity' : 'Support queue'}</h4><span>Operational overview <b>·</b> Updated just now</span></div>
                      <button type="button" aria-label="Filter dashboard"><SlidersHorizontal size={14} /></button>
                    </div>
                    {activeWorkflow === 'reservations' ? (
                      <div className="saas-reservation-list">
                        {reservations.map((item) => (
                          <div className="saas-reservation-row" key={item.guest}>
                            <span className="saas-res-time">{item.time}</span>
                            <span className="saas-res-avatar">{item.guest.split(' ').map((part) => part[0]).join('')}</span>
                            <span className="saas-res-guest"><b>{item.guest}</b><i>{item.room}</i></span>
                            <span className={`saas-state saas-state-${item.tone}`}>{item.state}</span>
                            <Ellipsis size={15} />
                          </div>
                        ))}
                      </div>
                    ) : activeWorkflow === 'settlements' ? (
                      <div className="saas-activity-list">
                        <div><span className="saas-activity-icon green"><Check size={14} /></span><span><b>Release completed</b><i>Northstar Stays · Booking #BK-2048</i></span><strong>+$1,240</strong></div>
                        <div><span className="saas-activity-icon amber"><Clock3 size={14} /></span><span><b>Funds held in escrow</b><i>Juniper House · Booking #BK-2051</i></span><strong>$860.00</strong></div>
                        <div><span className="saas-activity-icon blue"><ArrowRight size={14} /></span><span><b>Operator payout queued</b><i>Harbor Collective · Jun 20</i></span><strong>$2,180</strong></div>
                      </div>
                    ) : (
                      <div className="saas-activity-list">
                        <div><span className="saas-activity-icon red"><Headphones size={14} /></span><span><b>Refund status question</b><i>#SUP-1842 · 2 min left on SLA</i></span><strong className="saas-priority">HIGH</strong></div>
                        <div><span className="saas-activity-icon amber"><Users size={14} /></span><span><b>Change guest details</b><i>#SUP-1841 · Operator: Northstar</i></span><strong>12m</strong></div>
                        <div><span className="saas-activity-icon green"><Check size={14} /></span><span><b>Payment confirmed</b><i>#SUP-1839 · Resolved by Finance</i></span><strong>DONE</strong></div>
                      </div>
                    )}
                  </div>
                  <div className="saas-dashboard-foot"><span><ShieldCheck size={12} /> ALL SYSTEMS OPERATIONAL</span><span>SYNCED 8 SEC AGO</span></div>
                </div>
              </div>
            </motion.div>
            <motion.div
              className="saas-float-chip saas-chip-left"
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="saas-chip-icon"><CircleDollarSign size={16} /></span>
              <span><b>Funds secured</b><i>$42,680.00 in escrow</i></span>
              <Check size={15} className="saas-chip-check" />
            </motion.div>
            <motion.div
              className="saas-float-chip saas-chip-right"
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="saas-chip-pulse" /><span><b>Webhook reconciled</b><i>Ledger balanced · 0.2s</i></span>
            </motion.div>
            <div className="saas-preview-caption"><span>01 / OPERATOR WORKSPACE</span><span>PRODUCTION PREVIEW <i /></span></div>
          </div>
        </section>

        <div className="saas-trust-strip saas-container">
          <span>ONE OPERATIONAL SOURCE OF TRUTH</span>
          <i />
          <span>BOOKINGS</span><span>PAYMENTS</span><span>OPERATIONS</span>
          <span className="saas-trust-status"><ShieldCheck size={14} /> AUDIT READY BY DESIGN</span>
        </div>

        <section className="saas-workflows saas-container" id="workflows">
          <div className="saas-section-heading">
            <div>
              <span className="saas-eyebrow"><span /> PLATFORM, IN MOTION</span>
              <h2>One platform.<br /><em>Three connected workflows.</em></h2>
            </div>
            <p>Every operational handoff is visible, permissioned, and traceable—from the first inventory hold to the final settlement.</p>
          </div>
          <div className="saas-workflow-stage">
            <div className="saas-workflow-tabs" role="tablist" aria-label="Platform workflows">
              {workflows.map((workflow) => (
                <button
                  type="button"
                  key={workflow.id}
                  role="tab"
                  aria-selected={activeWorkflow === workflow.id}
                  className={activeWorkflow === workflow.id ? 'active' : ''}
                  onClick={() => setActiveWorkflow(workflow.id)}
                >
                  <span>{workflow.number}</span>{workflow.label}<ArrowUpRight size={14} />
                </button>
              ))}
            </div>
            <div className="saas-workflow-content" role="tabpanel">
              <div className="saas-workflow-copy">
                <span className="saas-workflow-index">
                  {activeWorkflow === 'reservations' ? 'INVENTORY & RESERVATIONS' : activeWorkflow === 'settlements' ? 'ESCROW & SETTLEMENTS' : 'ROLES & SUPPORT OPS'}
                </span>
                <h3>
                  {activeWorkflow === 'reservations'
                    ? <>Make availability<br /><em>reliable, in real time.</em></>
                    : activeWorkflow === 'settlements'
                      ? <>Make every dollar<br /><em>accountable end to end.</em></>
                      : <>Give each team<br /><em>the right view and tools.</em></>}
                </h3>
                <p>
                  {activeWorkflow === 'reservations'
                    ? 'Coordinate multi-property inventory or bookable slots with conflict-free holds, clear unit selection, and instant status updates.'
                    : activeWorkflow === 'settlements'
                      ? 'Hold funds at booking, apply transparent split rules, and release operator payouts on schedule with a ledger trail.'
                      : 'Separate operator, finance, and support permissions with SLA timers, threaded tickets, and immutable audit trails.'}
                </p>
                <ul>
                  {(activeWorkflow === 'reservations'
                    ? ['Inventory calendars & availability rules', 'Time-limited holds prevent double bookings', 'Live status changes across all roles']
                    : activeWorkflow === 'settlements'
                      ? ['Configurable fees and split settlement', 'Payout schedules with refund handling', 'Exportable, balanced transaction ledger']
                      : ['Scoped access by organization and role', 'Ticket threads with visible SLA timers', 'Timestamped, immutable activity history']
                  ).map((item) => <li key={item}><Check size={14} />{item}</li>)}
                </ul>
                <button type="button" className="saas-text-link" onClick={onStartProject}>DISCUSS THIS WORKFLOW <ArrowUpRight size={15} /></button>
              </div>
              <div className={`saas-workflow-visual saas-workflow-visual-${activeWorkflow}`}>
                {activeWorkflow === 'reservations' ? (
                  <div className="saas-calendar-card">
                    <div className="saas-calendar-top"><div><span>PROPERTY / NORTHSTAR</span><b>Jun 16 — Jun 22, 2025 <ChevronDown size={13} /></b></div><button type="button" aria-label="Calendar options"><Ellipsis size={16} /></button></div>
                    <div className="saas-calendar-grid">
                      <span className="saas-calendar-label">ROOM</span>
                      {['MON 16', 'TUE 17', 'WED 18', 'THU 19', 'FRI 20'].map((day) => <span className="saas-calendar-day" key={day}>{day}</span>)}
                      {['SUITE 04', 'SUITE 08', 'SUITE 11', 'SUITE 14'].map((room, row) => (
                        <div className="saas-calendar-row" key={room}>
                          <span>{room}</span>
                          {Array.from({ length: 5 }, (_, day) => (
                            <div className="saas-calendar-cell" key={`${room}-${day}`}>
                              {((row + day) % 4 !== 2) && (
                                <span className={`saas-calendar-booking booking-${(row + day) % 3}`}>
                                  {((row + day) % 3 === 0) ? 'Morgan · confirmed' : (row + day) % 3 === 1 ? 'Lee · held' : 'Open'}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                    <div className="saas-calendar-legend"><span><i className="legend-confirmed" /> Confirmed</span><span><i className="legend-hold" /> Temporary hold</span><span><i className="legend-open" /> Available</span></div>
                    <div className="saas-calendar-toast"><Check size={14} /> Slot held for 10 minutes <span>UNDO</span></div>
                  </div>
                ) : activeWorkflow === 'settlements' ? (
                  <div className="saas-ledger-card">
                    <div className="saas-ledger-header"><span>SETTLEMENT LEDGER</span><button type="button"><Download size={13} /> EXPORT CSV</button></div>
                    <div className="saas-ledger-balance"><div><span>HELD FUNDS · ALL TENANTS</span><strong>$126,840.00</strong><small><i /> RECONCILED · 16:42:08 UTC</small></div><div className="saas-ledger-donut"><span>$<b>126k</b><i>HELD</i></span></div></div>
                    <div className="saas-ledger-rule"><span>BOOKING PAYMENT</span><b>$1,250.00</b></div>
                    <div className="saas-ledger-rule"><span>PLATFORM FEE <i>4.5%</i></span><b>−$56.25</b></div>
                    <div className="saas-ledger-rule"><span>OPERATOR SHARE <i>RELEASE: JUN 20</i></span><b>$1,193.75</b></div>
                    <div className="saas-ledger-total"><span>DOUBLE-ENTRY CHECK <Check size={13} /></span><b>DEBIT = CREDIT</b></div>
                  </div>
                ) : (
                  <div className="saas-support-card">
                    <div className="saas-support-top"><span><Headphones size={14} /> SUPPORT QUEUE</span><button type="button"><Filter size={13} /> FILTER</button></div>
                    <div className="saas-support-ticket"><span className="ticket-avatar ticket-violet">JM</span><span className="ticket-copy"><b>Refund hasn’t arrived yet</b><i>Jordan M. · Booking #BK-1842</i></span><span className="ticket-sla urgent"><Clock3 size={12} /> 02:14</span></div>
                    <div className="saas-support-thread"><i /> <span><b>Finance / Alex R.</b><small>Checked gateway status. Refund is pending confirmation.</small><em>VISIBLE TO FINANCE · 4 MIN AGO</em></span></div>
                    <div className="saas-support-ticket"><span className="ticket-avatar ticket-blue">SL</span><span className="ticket-copy"><b>Update arrival time</b><i>Sam L. · Booking #BK-1839</i></span><span className="ticket-sla"><Clock3 size={12} /> 18:46</span></div>
                    <div className="saas-support-permissions"><span><LockKeyhole size={12} /> ROLE-BASED VISIBILITY</span><span>OPERATOR · FINANCE · SUPPORT</span></div>
                  </div>
                )}
                <div className="saas-visual-index">{activeWorkflow === 'reservations' ? 'A / 03' : activeWorkflow === 'settlements' ? 'B / 03' : 'C / 03'} <span>LIVE SYSTEM VIEW</span></div>
              </div>
            </div>
            <div className="saas-stage-footer"><span>OPERATIONAL SURFACES / 01—03</span><span>SELECT A WORKFLOW TO EXPLORE <ArrowRight size={13} /></span></div>
          </div>
        </section>

        <section className="saas-architecture">
          <div className="saas-container saas-architecture-inner">
            <div className="saas-section-heading">
              <div>
                <span className="saas-eyebrow"><span /> CORE ARCHITECTURE</span>
                <h2>Trust is a system<br /><em>you can inspect.</em></h2>
              </div>
              <p>Operational clarity starts below the interface. We design the data boundaries, money movement, and background work to be observable from day one.</p>
            </div>
            <div className="saas-pillar-grid">
              {pillars.map(({ number, icon: Icon, title, description, meta }) => (
                <article className="saas-pillar-card" key={number}>
                  <div className="saas-pillar-top"><span>{number} / 04</span><Icon size={20} strokeWidth={1.6} /></div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <div className="saas-pillar-meta">{meta}<ArrowUpRight size={13} /></div>
                </article>
              ))}
            </div>
            <div className="saas-architecture-foot"><span>FOUNDATION / MULTI-TENANT BY DEFAULT</span><span><i /> ISOLATION VERIFIED AT EVERY REQUEST</span></div>
          </div>
        </section>

        <section className="saas-rollout saas-container">
          <div className="saas-rollout-intro">
            <span className="saas-eyebrow"><span /> DELIVERY CADENCE</span>
            <h2>Small, verified<br /><em>steps to launch.</em></h2>
            <p>Build the critical path first. Each stage ends with a reviewable milestone, a clear handoff, and no mystery dependencies.</p>
            <button type="button" className="saas-button-glass saas-rollout-link" onClick={onOpenInfra}>EXPLORE INFRASTRUCTURE <ArrowUpRight size={15} /></button>
          </div>
          <div className="saas-rollout-list">
            {stages.map((stage, index) => (
              <div className="saas-rollout-stage" key={stage.number}>
                <span className="saas-stage-number">{stage.number}</span>
                <div><h3>{stage.title}</h3><p>{stage.detail}</p></div>
                {index === 0 ? <span className="saas-stage-status">START HERE <ArrowDown size={12} /></span> : <ArrowUpRight className="saas-stage-arrow" size={17} />}
              </div>
            ))}
          </div>
        </section>

        <section className="saas-closing saas-container">
          <div className="saas-closing-card">
            <div className="saas-closing-grid" aria-hidden="true" />
            <div className="saas-closing-copy">
              <span className="saas-eyebrow"><span /> YOUR PLATFORM, ENGINEERED WITH INTENT</span>
              <h2>Make the complex<br /><em>feel under control.</em></h2>
              <p>Bring your workflow, edge cases, and growth plans. We’ll map the system, identify the hard parts, and leave you with a practical build path.</p>
              <button type="button" className="saas-button-lime" onClick={onStartProject}>BOOK A TECHNICAL REVIEW <ArrowUpRight size={16} /></button>
            </div>
            <div className="saas-closing-stamp"><HexMark className="h-12 w-12" variant="lime" /><span>HEXRATECH<br />SYSTEMS STUDIO</span><i>DESIGN / BUILD / OPERATE</i></div>
            <span className="saas-closing-coordinate">37°46'49.0"N&nbsp; 122°25'09.0"W</span>
          </div>
        </section>
      </main>

      <footer className="saas-footer saas-container">
        <button type="button" onClick={onBack} className="saas-footer-brand"><HexMark className="h-6 w-6" variant="dark" /> HEXRATECH</button>
        <span>ENGINEERED FOR THE REAL WORK.</span>
        <button type="button" onClick={onOpenBrandGraphics}>BRAND &amp; GRAPHICS <ArrowUpRight size={13} /></button>
        <span>© HEXRATECH 2025</span>
      </footer>
    </div>
  )
}
