export type ServiceCategory = 'all' | 'engineering' | 'infrastructure' | 'design'

export interface ServiceItem {
  id: string
  index: string
  title: string
  category: Exclude<ServiceCategory, 'all'>
  categoryLabel: string
  description: string
  deliverables: string[]
  metric: string
  accent: 'sapphire' | 'lime' | 'obsidian'
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'custom-websites',
    index: '01',
    title: 'Custom Websites',
    category: 'engineering',
    categoryLabel: 'FRONTEND',
    description:
      'High-speed marketing sites, interactive 3D web experiences, and conversion-focused frontends engineered for sub-second load times.',
    deliverables: ['React & Next.js', 'WebGL / 3D Motion', 'Core Web Vitals 99+'],
    metric: '0.4s FCP',
    accent: 'sapphire',
  },
  {
    id: 'saas-platforms',
    index: '02',
    title: 'SaaS Platforms',
    category: 'engineering',
    categoryLabel: 'FULL-STACK',
    description:
      'Multi-tenant web applications, subscription billing, role-based access control, and real-time operational dashboards.',
    deliverables: ['Multi-Tenant Auth', 'Stripe Billing', 'Real-Time Telemetry'],
    metric: '99.98% SLA',
    accent: 'obsidian',
  },
  {
    id: 'mobile-apps',
    index: '03',
    title: 'Mobile Apps',
    category: 'engineering',
    categoryLabel: 'IOS & ANDROID',
    description:
      'Cross-platform iOS and Android applications built with native performance, offline sync, and fluid 120Hz gestures.',
    deliverables: ['React Native / Expo', 'Biometric Auth', 'Offline-First Sync'],
    metric: '60 FPS Native',
    accent: 'sapphire',
  },
  {
    id: 'database-systems',
    index: '04',
    title: 'Database Systems',
    category: 'infrastructure',
    categoryLabel: 'DATA LAYER',
    description:
      'High-availability relational and distributed schemas, query optimization, zero-downtime migrations, and resilient data pipelines.',
    deliverables: ['PostgreSQL Tuning', 'Read Replicas', 'Zero-Downtime Migrations'],
    metric: '10ms P95',
    accent: 'lime',
  },
  {
    id: 'ui-ux-design',
    index: '05',
    title: 'UI/UX Design',
    category: 'design',
    categoryLabel: 'PRODUCT UX',
    description:
      'Structured user research, architectural wireframing, interactive prototyping, and frictionless multi-step product flows.',
    deliverables: ['Product Architecture', 'Interactive Flows', 'Usability Audits'],
    metric: '3.2x Conversion',
    accent: 'sapphire',
  },
  {
    id: 'figma-design-systems',
    index: '06',
    title: 'Figma Design Systems',
    category: 'design',
    categoryLabel: 'DESIGN OPS',
    description:
      'Scalable multi-brand token libraries, strict auto-layout component kits, and developer-ready documentation synced to code.',
    deliverables: ['W3C Design Tokens', 'Auto-Layout Kits', 'Storybook Parity'],
    metric: '100% Token Sync',
    accent: 'obsidian',
  },
  {
    id: 'brand-graphics',
    index: '07',
    title: 'Brand & Graphics',
    category: 'design',
    categoryLabel: 'VISUAL SYSTEM',
    description:
      'Distinctive visual identity systems, custom 3D iconography, product launch assets, and cohesive marketing collateral.',
    deliverables: ['Identity Systems', '3D Iconography', 'Launch Kits'],
    metric: 'Print & Digital',
    accent: 'lime',
  },
]

export interface CaseStudy {
  id: string
  client: string
  sector: string
  title: string
  summary: string
  stack: string[]
  metrics: { label: string; value: string }[]
  surface: 'sapphire' | 'obsidian' | 'light'
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'kestrel-treasury',
    client: 'Kestrel Financial',
    sector: 'FINTECH SAAS',
    title: 'Multi-tenant treasury ledger & real-time liquidity dashboard',
    summary:
      'Architected a partitioned PostgreSQL ledger and React control plane handling 4.2M daily settlement events with strict RBAC and sub-15ms query latency.',
    stack: ['TypeScript', 'React', 'PostgreSQL', 'AWS'],
    metrics: [
      { label: 'Query Latency', value: '9.4ms' },
      { label: 'Uptime SLA', value: '99.99%' },
    ],
    surface: 'sapphire',
  },
  {
    id: 'verve-field',
    client: 'Verve Grid Ops',
    sector: 'MOBILE & TELEMETRY',
    title: 'Offline-capable iOS & Android field diagnostics platform',
    summary:
      'Designed and built an Expo native client with background SQLite conflict resolution, hardware BLE pairing, and a unified Figma component library.',
    stack: ['Expo', 'React Native', 'Figma', 'Docker'],
    metrics: [
      { label: 'Sync Reliability', value: '99.9%' },
      { label: 'UI Frame Rate', value: '120Hz' },
    ],
    surface: 'obsidian',
  },
  {
    id: 'northstar-cloud',
    client: 'Northstar Compute',
    sector: 'DESIGN SYSTEM & WEB',
    title: 'Multi-brand Figma token system & interactive product site',
    summary:
      'Consolidated 140+ legacy UI components into a single token-driven Figma library paired with a high-conversion marketing site and live pricing engine.',
    stack: ['Figma Tokens', 'React', 'Tailwind', 'Docker'],
    metrics: [
      { label: 'Release Velocity', value: '2.8x' },
      { label: 'Lighthouse Score', value: '100' },
    ],
    surface: 'light',
  },
]
