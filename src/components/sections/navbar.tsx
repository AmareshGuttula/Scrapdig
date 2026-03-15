"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Leaf, Menu, X, Smartphone } from "lucide-react"
import SkyToggle from "@/components/ui/sky-toggle"
import { motion, AnimatePresence } from "framer-motion"

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const navLinks = [
    { name: "How It Works", href: "#how-it-works" },
    { name: "Levels", href: "#progression-path" },
    { name: "Help", href: "#help-center" },
    { name: "Contact", href: "#contact-details" },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4">
      <nav
        className={cn(
          "w-full max-w-[1200px] flex items-center justify-between px-6 py-3 rounded-full transition-all duration-700",
          scrolled
            ? "dark:bg-emerald-950/90 backdrop-blur-2xl border border-emerald-200/50 dark:border-emerald-500/20 shadow-[0_10px_40px_rgba(16,185,129,0.12),0_4px_12px_rgba(0,0,0,0.03)] dark:shadow-black/50 ring-1 ring-emerald-500/5 dark:ring-emerald-400/10"
            : "bg-transparent border border-transparent"
        )}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <motion.div
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-brand to-emerald-600 text-white shadow-lg shadow-emerald-500/20"
            whileHover={{ scale: 1.1, rotate: -3 }}
            transition={{ type: "spring" as const, stiffness: 300, damping: 15 }}
          >
            <Leaf className="w-6 h-6" />
          </motion.div>
          <span className="text-xl font-black tracking-tighter text-emerald-950 dark:text-emerald-50 group-hover:text-brand transition-all duration-300">
            SCRAPDIG
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <motion.a
              key={link.name}
              href={link.href}
              className="text-sm font-bold text-emerald-900/80 dark:text-emerald-100/70 hover:text-brand transition-colors relative group/link"
              whileHover={{ y: -1 }}
              transition={{ type: "spring" as const, stiffness: 300, damping: 15 }}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand transition-all duration-300 group-hover/link:w-full" />
            </motion.a>
          ))}
          <div className="flex items-center gap-4 border-l border-border pl-6">
            <SkyToggle />
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="sm"
                className="bg-brand hover:bg-brand-hover text-white rounded-full px-6 shadow-md shadow-brand/20 border border-white/10"
              >
                Get Started
              </Button>
            </motion.div>
          </div>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <SkyToggle />
          <button
            className="p-2 text-foreground"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
            className="fixed inset-0 top-20 z-40 md:hidden p-4"
          >
            <div className="bg-[#064e3b]/98 dark:bg-emerald-950/95 backdrop-blur-2xl border border-emerald-500/20 dark:border-emerald-500/20 rounded-3xl shadow-[0_20px_50px_rgba(16,185,129,0.15)] dark:shadow-black p-8 flex flex-col gap-6 ring-1 ring-emerald-500/10">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className="text-2xl font-black tracking-tight !text-white dark:text-emerald-50 transition-colors hover:text-brand"
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ x: 10 }}
                >
                  {link.name}
                </motion.a>
              ))}
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <a 
                  href="https://play.google.com/store/apps/details?id=com.scrapdigapp" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  <Button
                    size="lg"
                    className="bg-brand hover:bg-brand-hover text-white rounded-full mt-4 flex items-center justify-center gap-2 w-full shadow-lg shadow-brand/20 border border-white/10"
                  >
                    <Smartphone className="w-5 h-5" />
                    Download App
                  </Button>
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
