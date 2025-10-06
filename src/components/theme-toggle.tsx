"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])
  if (!mounted) return null

  const toggleTheme = () => {
    if (!document.startViewTransition) {
      // Fallback if API not supported
      setTheme(theme === "light" ? "dark" : "light")
      return
    }

    document.startViewTransition(() => {
      setTheme(theme === "light" ? "dark" : "light")
    })
  }

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      className="rounded-full border-0 bg-transparent"
    >
      {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
    </Button>
  )
}
