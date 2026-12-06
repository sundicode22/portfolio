"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { motion, AnimatePresence } from "framer-motion"
import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const emptySubscribe = () => () => {}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  const isDark = resolvedTheme === "dark"

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle color theme"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="relative size-9 rounded-full border border-border/60 bg-background/60 hover:bg-muted/80"
          />
        }
      >
        <AnimatePresence mode="wait" initial={false}>
          {mounted ? (
            isDark ? (
              <motion.span
                key="moon"
                initial={{ rotate: -60, scale: 0.5, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 60, scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="flex items-center justify-center"
              >
                <Moon className="size-4" />
              </motion.span>
            ) : (
              <motion.span
                key="sun"
                initial={{ rotate: 60, scale: 0.5, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: -60, scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="flex items-center justify-center"
              >
                <Sun className="size-4" />
              </motion.span>
            )
          ) : (
            <span className="size-4" />
          )}
        </AnimatePresence>
      </TooltipTrigger>
      <TooltipContent side="bottom">
        {mounted ? (isDark ? "Switch to light mode" : "Switch to dark mode") : "Toggle theme"}
      </TooltipContent>
    </Tooltip>
  )
}
