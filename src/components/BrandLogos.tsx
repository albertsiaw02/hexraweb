import React from 'react'

interface LogoProps {
  className?: string
}

/**
 * Cloudflare official multi-tone orange cloud + sun rays mark
 */
export const CloudflareLogo: React.FC<LogoProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-label="Cloudflare">
    {/* Warm amber horizon glow & sun */}
    <circle cx="44" cy="30" r="10.5" fill="#FAAE40" />
    {/* Main Cloudflare orange cloud */}
    <path
      d="M47.4 42.5H13.8c-4.3 0-7.8-3.4-7.8-7.6 0-3.9 3-7.1 6.9-7.5.9-5.7 5.9-10.1 11.9-10.1 5 0 9.4 3.1 11.2 7.5 1.1-.6 2.3-.9 3.6-.9 4.2 0 7.7 3.4 7.8 7.6 3.1.6 5.4 3.3 5.4 6.5 0 3.6-2.4 4.5-5.4 4.5Z"
      fill="#F38020"
    />
    {/* Crisp lighter highlight rim on lower cloud */}
    <path
      d="M46.8 42.5H14.4c-3.1 0-5.6-2.2-6-5.1 1.4 1.6 3.5 2.6 5.8 2.6h32.6c1.9 0 3.5-.7 4.4-1.8-.3 2.5-2.1 4.3-4.4 4.3Z"
      fill="#FAAE40"
    />
  </svg>
)

/**
 * Docker official blue whale + stacked shipping containers mark
 */
export const DockerLogo: React.FC<LogoProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-label="Docker">
    {/* Top row containers */}
    <rect x="26" y="13" width="6.5" height="6" rx="0.8" fill="#0DB7ED" />
    {/* Middle row containers */}
    <rect x="18" y="20.5" width="6.5" height="6" rx="0.8" fill="#1D63ED" />
    <rect x="26" y="20.5" width="6.5" height="6" rx="0.8" fill="#0DB7ED" />
    <rect x="34" y="20.5" width="6.5" height="6" rx="0.8" fill="#1D63ED" />
    {/* Bottom row containers */}
    <rect x="10" y="28" width="6.5" height="6" rx="0.8" fill="#0DB7ED" />
    <rect x="18" y="28" width="6.5" height="6" rx="0.8" fill="#1D63ED" />
    <rect x="26" y="28" width="6.5" height="6" rx="0.8" fill="#1D63ED" />
    <rect x="34" y="28" width="6.5" height="6" rx="0.8" fill="#0DB7ED" />
    <rect x="42" y="28" width="6.5" height="6" rx="0.8" fill="#1D63ED" />
    {/* Whale body */}
    <path
      d="M6.5 36.2h42.8c2.6 0 4.8-1.5 6-3.7 1.8.8 3.1 2.2 3.7 4-2.1 1.4-4.7 1.6-6.8.9-2.8 8.3-11.2 13.6-22.5 13.6-14.2 0-23.2-7.5-23.2-14.8Z"
      fill="#1D63ED"
    />
    {/* Whale eye */}
    <circle cx="43.5" cy="41.5" r="1.6" fill="#FFFFFF" />
  </svg>
)

/**
 * Redis official crimson-red stacked isometric layer + shapes mark
 */
export const RedisLogo: React.FC<LogoProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-label="Redis">
    {/* Bottom isometric slab */}
    <path
      d="M32 54L8 44.5v-6.2L32 47.8l24-9.5v6.2L32 54Z"
      fill="#A41E11"
    />
    {/* Middle isometric slab */}
    <path
      d="M32 46.2L8 36.7v-6.2L32 40l24-9.5v6.2L32 46.2Z"
      fill="#C6281D"
    />
    {/* Top face */}
    <path d="M32 10L56 19.5 32 29 8 19.5 32 10Z" fill="#FF4438" />
    {/* Top bevel sides */}
    <path d="M8 19.5v6.2L32 35.2V29L8 19.5Z" fill="#D82C20" />
    <path d="M56 19.5v6.2L32 35.2V29l24-9.5Z" fill="#B72116" />
    {/* Iconic Redis white glyphs on top face */}
    <ellipse cx="23" cy="19.5" rx="4.2" ry="2.2" fill="#FFFFFF" />
    <polygon points="32,14 34.4,17.2 38.2,17.6 35.2,19.8 36.2,23 32,21.2 27.8,23 28.8,19.8 25.8,17.6 29.6,17.2" fill="#FFFFFF" />
    <polygon points="41,17.5 46,19.5 41,21.5 36,19.5" fill="#FFFFFF" fillOpacity="0.9" />
    <polygon points="32,23.5 36.5,25.5 32,27.5 27.5,25.5" fill="#FFFFFF" />
  </svg>
)

/**
 * PostgreSQL official Slonik blue elephant mark
 */
export const PostgresLogo: React.FC<LogoProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-label="PostgreSQL">
    {/* Elephant ears & head silhouette */}
    <path
      d="M44.6 13.4c-3.5-2.1-8.2-2.1-12.6-.3-4.4-1.8-9.1-1.8-12.6.3-6.2 3.7-8.4 12.2-5.4 20.6 1.9 5.3 6.2 10.6 10.8 11.4 1.9.3 3.4-.5 4.4-1.7.8 5.2 2.4 9.5 6.8 9.5 3.6 0 5.4-2.8 5.4-6.3 0-1.6-.4-3.1-.8-4.5 4.6-1 8.8-6.1 10.6-11.2 2.9-8.1.7-14.4-6.6-17.8Z"
      fill="#336791"
    />
    {/* Crisp inner ear & face linework */}
    <path
      d="M23.5 16.5c-4.4 1.6-6.8 7.4-5.1 13.8 1.2 4.4 4.1 8 6.9 8.6"
      stroke="#FFFFFF"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M40.5 16.5c4.4 1.6 6.8 7.4 5.1 13.8-1.2 4.4-4.1 8-6.9 8.6"
      stroke="#FFFFFF"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    {/* Trunk & curved tip */}
    <path
      d="M32 23v18.2c0 4.3 1.4 7.8 4.2 7.8 1.8 0 2.9-1.4 2.9-3.4"
      stroke="#FFFFFF"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    {/* Tusks */}
    <path
      d="M27.2 37.5c-1.8 2.4-1.8 5.2 0 6.5M36.8 37.5c1.8 2.4 1.8 5.2 0 6.5"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Eyes */}
    <circle cx="27.2" cy="25.5" r="1.9" fill="#FFFFFF" />
    <circle cx="36.8" cy="25.5" r="1.9" fill="#FFFFFF" />
  </svg>
)

/**
 * Drizzle ORM official neon-lime mark
 */
export const DrizzleLogo: React.FC<LogoProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-label="Drizzle ORM">
    <rect width="48" height="48" rx="12" fill="#0F1115" />
    <path
      d="M14.5 29.5L21 18.5M23 30.5L29.5 19.5M31.5 28.5L36 21"
      stroke="#C5F74F"
      strokeWidth="4.2"
      strokeLinecap="round"
    />
  </svg>
)

/**
 * Prisma official 3D geometric prism mark
 */
export const PrismaLogo: React.FC<LogoProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-label="Prisma">
    <path
      d="M25.6 7.4c-.7-1.2-2.4-1.2-3.1 0L9.7 29.6c-.6 1-.3 2.2.7 2.8l13.2 8.2c.9.6 2.1.6 3-.1l11.2-8.4c.9-.7 1.2-1.9.6-2.9L25.6 7.4Z"
      fill="#2D3748"
    />
    <path
      d="M24.2 10.6v27.2l11.3-8.5c.4-.3.5-.9.2-1.4L24.2 10.6Z"
      fill="#5A67D8"
    />
  </svg>
)

/**
 * TypeORM official red-orange stacked entity logo
 */
export const TypeOrmLogo: React.FC<LogoProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-label="TypeORM">
    <rect width="48" height="48" rx="12" fill="#E83A28" />
    <path
      d="M14 17h20v4H26v13h-4V21h-8v-4Z"
      fill="#FFFFFF"
    />
    <circle cx="33.5" cy="31.5" r="3.5" fill="#D4FF33" />
  </svg>
)

/**
 * Node.js / TypeScript Runtime official hexagon green mark
 */
export const NodeJsLogo: React.FC<LogoProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-label="Node.js">
    <path
      d="M32 6L55 19.3V45.7L32 59L9 45.7V19.3L32 6Z"
      fill="#3C873A"
    />
    <path
      d="M32 6L55 19.3V45.7L32 59V6Z"
      fill="#68A063"
      fillOpacity="0.45"
    />
    <path
      d="M25.5 23.5h13a2.5 2.5 0 0 1 2.5 2.5v2.5h-4.5v-1h-9v5.2h10.5a2.5 2.5 0 0 1 2.5 2.5v4.3a2.5 2.5 0 0 1-2.5 2.5h-13a2.5 2.5 0 0 1-2.5-2.5v-2.2h4.5v.8h9v-5.3H25.5a2.5 2.5 0 0 1-2.5-2.5V26a2.5 2.5 0 0 1 2.5-2.5Z"
      fill="#FFFFFF"
    />
  </svg>
)

/**
 * AWS official smile arrow + dark slate mark
 */
export const AwsLogo: React.FC<LogoProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-label="AWS">
    <rect width="64" height="64" rx="16" fill="#232F3E" />
    <text
      x="32"
      y="34"
      textAnchor="middle"
      fill="#FFFFFF"
      fontSize="16"
      fontWeight="800"
      fontFamily="Plus Jakarta Sans, Inter, sans-serif"
      letterSpacing="-0.5"
    >
      aws
    </text>
    <path
      d="M15 41.5c9.8 6.4 23.6 6.8 33.8 1"
      stroke="#FF9900"
      strokeWidth="3.4"
      strokeLinecap="round"
    />
    <path
      d="M44.5 39.5l5.5 1.8-2 5.4"
      stroke="#FF9900"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

/**
 * GitHub Actions / OpenTelemetry CI/CD & Observability mark
 */
export const TelemetryLogo: React.FC<LogoProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-label="CI/CD and Telemetry">
    <rect width="64" height="64" rx="16" fill="#0F1115" />
    <circle cx="21" cy="21" r="6" fill="#4F46E5" stroke="#FFFFFF" strokeWidth="2.2" />
    <circle cx="43" cy="21" r="6" fill="#F5A800" stroke="#FFFFFF" strokeWidth="2.2" />
    <circle cx="32" cy="43" r="6.5" fill="#D4FF33" stroke="#FFFFFF" strokeWidth="2.2" />
    <path
      d="M25.5 25L29.5 37.5M38.5 25L34.5 37.5M27 21h10"
      stroke="#FFFFFF"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
)
