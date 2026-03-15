"use client"

import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"

interface ThemeToggleProps {
  className?: string
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    // eslint-disable-next-line
    setMounted(true)
  }, [])

  if (!mounted) {
    // Return a placeholder with the same dimensions to avoid layout shift
    return <div className={cn("w-16 h-8 p-1 rounded-full bg-transparent", className)} />
  }

  const isDark = resolvedTheme === "dark"

  return (
    <div
      className={cn(
        "flex w-16 h-8 p-1 rounded-full cursor-pointer transition-all duration-300",
        isDark 
          ? "bg-zinc-950 border border-zinc-800" 
          : "bg-white border border-zinc-200",
        className
      )}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      role="button"
      tabIndex={0}
    >
      <div className="flex justify-between items-center w-full relative">
        <div
          className={cn(
            "absolute left-0 top-0 flex justify-center items-center w-6 h-6 rounded-full transition-transform duration-300 z-10",
            isDark 
              ? "transform translate-x-0 bg-zinc-800" 
              : "transform translate-x-[1.75rem] bg-gray-200"
          )}
        >
          {isDark ? (
            <Moon 
              className="w-4 h-4 text-white" 
              strokeWidth={1.5}
            />
          ) : (
             <Sun 
              className="w-4 h-4 text-gray-700" 
              strokeWidth={1.5}
            />
          )}
        </div>
        
        {/* Background icons so we see the opposite icon when slider moves */}
        <div className="flex justify-between w-full px-1 z-0 relative pointer-events-none">
           <Moon 
              className={cn("w-4 h-4 transition-opacity duration-300", isDark ? "opacity-0" : "opacity-100 text-gray-400")} 
              strokeWidth={1.5}
            />
            <Sun 
              className={cn("w-4 h-4 transition-opacity duration-300", isDark ? "opacity-100 text-gray-500" : "opacity-0")} 
              strokeWidth={1.5}
            />
        </div>
      </div>
    </div>
  )
}
