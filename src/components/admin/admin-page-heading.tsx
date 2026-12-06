"use client"

import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle2 } from "lucide-react"

interface AdminPageHeadingProps {
  eyebrow?: string
  title: string
  description: string
  action?: React.ReactNode
}

export function AdminPageHeading({
  eyebrow,
  title,
  description,
  action,
}: AdminPageHeadingProps) {
  return (
    <div className="flex flex-col justify-between gap-4 border-b border-border/60 pb-5 sm:flex-row sm:items-end">
      <div className="space-y-1">
        {eyebrow && (
          <p className="text-[11px] font-medium tracking-wider text-[#6495ED] uppercase">
            {eyebrow}
          </p>
        )}
        <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
          {title}
        </h1>
        <p className="text-xs text-muted-foreground sm:text-sm">
          {description}
        </p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}

export function AdminToast({ message }: { message: string | null }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          className="fixed right-6 bottom-6 z-50 flex items-center gap-2 rounded-full border border-[#6495ED]/35 bg-background/95 px-4 py-2.5 text-xs font-medium shadow-lg backdrop-blur-md"
        >
          <CheckCircle2 className="size-4 text-[#6495ED]" />
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
