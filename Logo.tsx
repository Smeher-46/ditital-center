import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  size?: number
}

/**
 * Circular "E" logomark — blue-to-gold gradient badge, echoing the
 * brand's navy + gold accent identity. Pure vector, no external assets.
 */
export default function Logo({ className, size = 36 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('shrink-0', className)}
      role="img"
      aria-label="Dire Print & Digital Center logo"
    >
      <defs>
        <linearGradient id="logo-ring" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2563eb" />
          <stop offset="1" stopColor="#0b1730" />
        </linearGradient>
        <linearGradient id="logo-swoosh" x1="10" y1="30" x2="32" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f6c453" />
          <stop offset="1" stopColor="#e8a93c" />
        </linearGradient>
      </defs>

      <circle cx="20" cy="20" r="19" fill="url(#logo-ring)" />
      <circle cx="20" cy="20" r="19" stroke="#f6c453" strokeOpacity="0.35" strokeWidth="1" />

      {/* Stylized "E" built from three bars */}
      <path
        d="M13 12.5C13 11.67 13.67 11 14.5 11H27C27.83 11 28.5 11.67 28.5 12.5C28.5 13.33 27.83 14 27 14H16V18.5H25C25.83 18.5 26.5 19.17 26.5 20C26.5 20.83 25.83 21.5 25 21.5H16V26H27C27.83 26 28.5 26.67 28.5 27.5C28.5 28.33 27.83 29 27 29H14.5C13.67 29 13 28.33 13 27.5V12.5Z"
        fill="white"
      />

      {/* Gold swoosh accent underlining the mark */}
      <path
        d="M11 30.5C15 33.5 25 33.5 30 27.5"
        stroke="url(#logo-swoosh)"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}
