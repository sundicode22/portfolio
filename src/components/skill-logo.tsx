import * as React from "react"
import {
  Blocks,
  CreditCard,
  Globe,
  KeyRound,
  Layers,
  RefreshCw,
  Server,
  ShieldCheck,
  Terminal,
  Workflow,
} from "lucide-react"

interface SkillLogoProps {
  name: string
  className?: string
}

export function SkillLogo({ name, className = "size-3.5 shrink-0" }: SkillLogoProps) {
  const key = name.toLowerCase()

  // Next.js
  if (key.includes("next.js") || key.includes("nextjs")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="10" className="fill-foreground" />
        <path
          d="M9 16V8l7.8 9.6M15 8v4.5"
          className="stroke-background"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    )
  }

  // React / React Native
  if (key.includes("react")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="2" fill="#61DAFB" />
        <g stroke="#61DAFB" strokeWidth="1.4" fill="none">
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
          />
        </g>
      </svg>
    )
  }

  // Vue / Vuex
  if (key.includes("vue")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path d="M2 4h4l6 10.4L18 4h4L12 21 2 4Z" fill="#41B883" />
        <path d="M6.2 4h3.6L12 7.8 14.2 4h3.6L12 14 6.2 4Z" fill="#35495E" />
      </svg>
    )
  }

  // Redux
  if (key.includes("redux")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="#764ABC" strokeWidth="1.8" fill="none" strokeDasharray="16 8" />
        <circle cx="9.5" cy="14" r="1.7" fill="#764ABC" />
        <circle cx="15" cy="13.5" r="1.7" fill="#764ABC" />
        <circle cx="12" cy="8.5" r="1.7" fill="#764ABC" />
      </svg>
    )
  }

  // TailwindCSS
  if (key.includes("tailwind")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C13.4 10.85 14.55 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.6 7.15 14.45 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.4 16.85 9.55 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.6 13.15 9.45 12 7 12Z"
          fill="#38BDF8"
        />
      </svg>
    )
  }

  // Bootstrap
  if (key.includes("bootstrap")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="2" y="3" width="20" height="18" rx="4.5" fill="#7952B3" />
        <text
          x="12"
          y="16.2"
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fill="#ffffff"
          fontFamily="sans-serif"
        >
          B
        </text>
      </svg>
    )
  }

  // Svelte
  if (key.includes("svelte")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          d="M17.5 4.2c-1.7-1.4-4.2-1.4-6-.1L7.3 7.1c-1.4 1-2.1 2.7-1.8 4.4.2.8.6 1.5 1.2 2-.5.7-.7 1.6-.5 2.5.4 1.9 1.8 3.4 3.6 3.9 1.3.3 2.7 0 3.8-.8l4.2-3c1.4-1 2.1-2.7 1.8-4.4-.2-.8-.6-1.5-1.2-2 .5-.7.7-1.6.5-2.5-.2-1.2-.8-2.2-1.4-3Z"
          fill="#FF3E00"
        />
        <path
          d="M11.6 16.4c-1 0-1.9-.6-2.2-1.6-.1-.5 0-1.1.3-1.5l3.6-2.6c.4-.3.9-.3 1.3 0 .4.3.5.9.2 1.3l-2.3 1.7 1.8-.3c1.1-.2 2.1.5 2.3 1.6.2.9-.3 1.8-1.1 2.2l-2.7 1.9c-.4.2-.8.3-1.2.3Z"
          fill="#ffffff"
        />
      </svg>
    )
  }

  // TanStack
  if (key.includes("tanstack")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="#F59E0B" opacity="0.2" />
        <circle cx="12" cy="12" r="6.5" stroke="#EF4444" strokeWidth="2" fill="none" />
        <circle cx="12" cy="12" r="2.5" fill="#10B981" />
      </svg>
    )
  }

  // Flutter
  if (key.includes("flutter")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path d="M14 2 4 12l3.1 3.1L20.2 2H14Z" fill="#54C5F8" />
        <path d="M14 11.4 8.7 16.7 14 22h6.2l-5.3-5.3 5.3-5.3H14Z" fill="#01579B" />
        <path d="m8.7 16.7 3.1 3.1 3.1-3.1-3.1-3.1-3.1 3.1Z" fill="#29B6F6" />
      </svg>
    )
  }

  // NestJS
  if (key.includes("nest")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          d="M12 2.5C7 2.5 3.5 6.4 3.5 11.4c0 3.7 2.2 6.8 5.4 8.2-.4-1.3-.3-2.9.5-4.3 1-1.7 2.9-2.7 4.7-2.4-1.3-1.3-1.5-3.4-.4-4.9 1.1-1.5 3.2-1.8 4.7-.7 1.3 1 1.9 2.7 1.5 4.3.9-1.5 1.1-3.5.3-5.2C18.8 4 15.6 2.5 12 2.5Z"
          fill="#E0234E"
        />
      </svg>
    )
  }

  // Node.js
  if (key.includes("node")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          d="M12 2 3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2Z"
          fill="#5FA04E"
        />
        <path
          d="M12 6.5v11"
          stroke="#ffffff"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  // Go
  if (key === "go" || key.startsWith("go ")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="2" y="6" width="20" height="12" rx="6" fill="#00ADD8" />
        <text
          x="12"
          y="14.5"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="800"
          fill="#ffffff"
          fontFamily="sans-serif"
        >
          GO
        </text>
      </svg>
    )
  }

  // TypeScript
  if (key.includes("typescript")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#3178C6" />
        <text
          x="13"
          y="17"
          textAnchor="middle"
          fontSize="10"
          fontWeight="800"
          fill="#ffffff"
          fontFamily="sans-serif"
        >
          TS
        </text>
      </svg>
    )
  }

  // JavaScript
  if (key.includes("javascript")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E" />
        <text
          x="13"
          y="17"
          textAnchor="middle"
          fontSize="10"
          fontWeight="800"
          fill="#111827"
          fontFamily="sans-serif"
        >
          JS
        </text>
      </svg>
    )
  }

  // Python
  if (key.includes("python")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          d="M12 3c-3.2 0-3 1.4-3 1.4V7h6v1H6.5S4 7.7 4 11.5s2.2 3.7 2.2 3.7H8v-2s-.1-2 2-2h4.2s1.8 0 1.8-1.8V5.2S16.3 3 12 3Z"
          fill="#3776AB"
        />
        <path
          d="M12 21c3.2 0 3-1.4 3-1.4V17H9v-1h8.5s2.5.3 2.5-3.5-2.2-3.7-2.2-3.7H16v2s.1 2-2 2H9.8S8 12.8 8 14.6v4.2S7.7 21 12 21Z"
          fill="#FFD43B"
        />
      </svg>
    )
  }

  // PHP
  if (key === "php") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <ellipse cx="12" cy="12" rx="10" ry="6.5" fill="#777BB4" />
        <text
          x="12"
          y="14.5"
          textAnchor="middle"
          fontSize="7.5"
          fontWeight="800"
          fill="#ffffff"
          fontFamily="sans-serif"
        >
          PHP
        </text>
      </svg>
    )
  }

  // Java
  if (key === "java") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          d="M7 14c0 2.5 2.2 4 5 4s5-1.5 5-4H7Zm10.5 0h1a2 2 0 0 1 0 4h-1.2"
          stroke="#EA580C"
          strokeWidth="1.7"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M10 10.5c-.8-1.3.7-2.3.2-3.8M13.5 10.5c-.8-1.3.7-2.3.2-3.8"
          stroke="#3B82F6"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M6 20h12" stroke="#EA580C" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    )
  }

  // Dart
  if (key === "dart") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path d="M5 7 13 3l8 8v7l-5 3-11-11V7Z" fill="#0175C2" />
        <path d="M5 7h8l8 8v3l-4 2-12-13Z" fill="#13B9FD" opacity="0.85" />
      </svg>
    )
  }

  // PostgreSQL
  if (key.includes("postgres")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <ellipse cx="12" cy="7" rx="7" ry="3.2" fill="#336791" />
        <path
          d="M5 7v10c0 1.8 3.1 3.2 7 3.2s7-1.4 7-3.2V7"
          stroke="#336791"
          strokeWidth="2"
          fill="rgba(51, 103, 145, 0.2)"
        />
      </svg>
    )
  }

  // MySQL
  if (key.includes("mysql")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <ellipse cx="12" cy="7" rx="7" ry="3.2" fill="#00758F" />
        <path
          d="M5 7v10c0 1.8 3.1 3.2 7 3.2s7-1.4 7-3.2V7"
          stroke="#F29111"
          strokeWidth="2"
          fill="rgba(0, 117, 143, 0.18)"
        />
      </svg>
    )
  }

  // MongoDB
  if (key.includes("mongo")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          d="M12 2.5c2.8 3.4 4.5 6.8 4.5 10.2 0 3.3-1.9 5.8-4.5 7.3-2.6-1.5-4.5-4-4.5-7.3 0-3.4 1.7-6.8 4.5-10.2Z"
          fill="#47A248"
        />
        <path d="M12 12v9.5" stroke="#85D262" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    )
  }

  // Firebase
  if (key.includes("firebase")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path d="M5.5 18 8 4.5l3.7 6.8L5.5 18Z" fill="#FFA000" />
        <path d="m5.5 18 11.2-10.4L18.5 18 12 21.5 5.5 18Z" fill="#FFCA28" />
        <path d="m5.5 18 6.2-6.7 2.8 4.2L5.5 18Z" fill="#F57C00" />
      </svg>
    )
  }

  // Supabase
  if (key.includes("supabase")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          d="M13.5 21c-.5.6-1.5.2-1.5-.6V13h7.3c1 0 1.6 1.1.9 1.9L13.5 21Z"
          fill="#3ECF8E"
        />
        <path
          d="M10.5 3c.5-.6 1.5-.2 1.5.6V11H4.7c-1 0-1.6-1.1-.9-1.9L10.5 3Z"
          fill="#249361"
        />
      </svg>
    )
  }

  // Docker
  if (key.includes("docker")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          d="M3 13h16c0 4-3.2 7-8 7s-8-3-8-7Z"
          fill="#2496ED"
        />
        <rect x="6" y="9" width="3" height="3" rx="0.5" fill="#2496ED" />
        <rect x="10" y="9" width="3" height="3" rx="0.5" fill="#2496ED" />
        <rect x="14" y="9" width="3" height="3" rx="0.5" fill="#2496ED" />
        <rect x="10" y="5.5" width="3" height="3" rx="0.5" fill="#2496ED" />
      </svg>
    )
  }

  // GitHub Actions / Git
  if (key.includes("github")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="#2088FF" opacity="0.18" />
        <circle cx="12" cy="12" r="4.5" fill="#2088FF" />
        <path d="M12 3v4.5M12 16.5V21M3 12h4.5M16.5 12H21" stroke="#2088FF" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    )
  }

  if (key.includes("git")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          d="m21.2 10.6-7.8-7.8a2 2 0 0 0-2.8 0L2.8 10.6a2 2 0 0 0 0 2.8l7.8 7.8a2 2 0 0 0 2.8 0l7.8-7.8a2 2 0 0 0 0-2.8Z"
          fill="#F05032"
        />
        <circle cx="12" cy="9" r="1.5" fill="#fff" />
        <circle cx="12" cy="15" r="1.5" fill="#fff" />
        <circle cx="15.5" cy="12" r="1.5" fill="#fff" />
        <path d="M12 9v6M12 10.5 15.5 12" stroke="#fff" strokeWidth="1.4" />
      </svg>
    )
  }

  // AWS
  if (key.includes("aws")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          d="M6 12c0-2.8 2.2-5 5-5 2.1 0 3.9 1.3 4.6 3.1a3.5 3.5 0 0 1 3.4 3.4c0 1.9-1.6 3.5-3.5 3.5H8.5A3.5 3.5 0 0 1 6 12Z"
          fill="#FF9900"
          opacity="0.9"
        />
        <path
          d="M5 18.5c4.5 2.2 9.5 2.2 14 0"
          stroke="#FF9900"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    )
  }

  // Mobile Money: MTN MoMo & Orange Money
  if (key.includes("mtn")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="#FFCC00" />
        <text
          x="12"
          y="14.5"
          textAnchor="middle"
          fontSize="6.5"
          fontWeight="800"
          fill="#003D5B"
          fontFamily="sans-serif"
        >
          MTN
        </text>
      </svg>
    )
  }

  if (key.includes("orange")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#FF7900" />
        <circle cx="12" cy="12" r="4" fill="#ffffff" />
      </svg>
    )
  }

  // Concept / Architecture icons
  if (key.includes("auth") || key.includes("sso")) {
    return <KeyRound className={`${className} text-[#6495ED]`} />
  }
  if (key.includes("kyc")) {
    return <ShieldCheck className={`${className} text-emerald-500`} />
  }
  if (key.includes("invoice") || key.includes("payment")) {
    return <CreditCard className={`${className} text-[#6495ED]`} />
  }
  if (key.includes("offline") || key.includes("sync")) {
    return <RefreshCw className={`${className} text-[#6495ED]`} />
  }
  if (key.includes("i18n")) {
    return <Globe className={`${className} text-[#6495ED]`} />
  }
  if (key.includes("microservice")) {
    return <Blocks className={`${className} text-[#6495ED]`} />
  }
  if (key.includes("rest") || key.includes("api")) {
    return <Server className={`${className} text-[#6495ED]`} />
  }
  if (key.includes("agile")) {
    return <Workflow className={`${className} text-[#6495ED]`} />
  }
  if (key.includes("rbac") || key.includes("dashboard")) {
    return <Layers className={`${className} text-[#6495ED]`} />
  }

  return <Terminal className={`${className} text-[#6495ED]`} />
}
