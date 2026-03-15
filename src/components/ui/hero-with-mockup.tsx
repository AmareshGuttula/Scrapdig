"use client";

import { cn } from "@/lib/utils"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { HeroStats } from "@/components/ui/hero-stats"
import { motion } from "framer-motion"
import { Smartphone } from "lucide-react"

interface HeroWithMockupProps {
  title: React.ReactNode
  description: React.ReactNode
  primaryCta?: {
    text: string
    href: string
  }
  secondaryCta?: {
    text: string
    href: string
    icon?: React.ReactNode
  }
  mockupImage?: {
    src: string
    alt: string
    width: number
    height: number
  }
  className?: string
}

export function HeroWithMockup({
  title,
  description,
  primaryCta,
  secondaryCta,
  mockupImage,
  className,
}: HeroWithMockupProps) {
  return (
    <section
      className={cn(
        "relative text-foreground flex flex-col items-center justify-start",
        "min-h-[75dvh] w-full px-4 pt-8 pb-10 md:pt-10 md:pb-12 lg:pt-12 lg:pb-16",
        "overflow-hidden",
        className,
      )}
    >
      {/* Animated background gradient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-brand/8 dark:bg-brand/5"
          animate={{
            x: [0, 60, -30, 0],
            y: [0, -40, 20, 0],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-1/4 -right-1/4 w-[500px] h-[500px] rounded-full bg-emerald-400/6 dark:bg-emerald-400/3"
          animate={{
            x: [0, -50, 30, 0],
            y: [0, 30, -50, 0],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-brand/4 dark:bg-brand/3"
          animate={{
            scale: [1, 1.2, 0.8, 1],
            rotate: [0, 90, 180, 360],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative w-full mx-auto max-w-[1280px] flex flex-col gap-4 lg:gap-6">
        <div className="relative z-10 flex flex-col items-center gap-4 text-center lg:gap-6">

          {/* Floating Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-brand/10 border border-brand/20 text-brand text-sm font-bold tracking-wide"
          >
            <motion.span
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              🌱
            </motion.span>
            India&apos;s #1 Recycling App
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.4, 0.25, 1] }}
            className={cn(
              "inline-block",
              "text-foreground",
              "text-4xl font-bold tracking-[-0.07em] sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl",
              "leading-[1.1] sm:leading-[1.1]",
            )}
          >
            {title}
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
            className={cn(
              "max-w-[600px]",
              "text-base sm:text-lg md:text-xl",
              "text-muted-foreground/90",
              "font-medium leading-relaxed text-center",
            )}
          >
            {description}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15, delayChildren: 0.7 } },
            }}
            className="relative z-10 flex flex-wrap justify-center gap-4 md:gap-6"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20, scale: 0.9 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.25, 0.4, 0.25, 1] } },
              }}
            >
              <ShimmerButton>
                <span className="whitespace-pre-wrap text-center text-sm font-medium leading-none tracking-tight text-white lg:text-lg">
                  Start Earning Free
                </span>
              </ShimmerButton>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20, scale: 0.9 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.25, 0.4, 0.25, 1] } },
              }}
            >
              <ShimmerButton background="var(--color-background-end)" className="text-brand !text-black dark:!text-white">
                <span className="whitespace-pre-wrap text-center text-sm font-medium leading-none tracking-tight text-black dark:text-white lg:text-lg">
                  See How It Works ↓
                </span>
              </ShimmerButton>
            </motion.div>
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20, scale: 0.9 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.25, 0.4, 0.25, 1] } },
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a 
                href="https://play.google.com/store/apps/details?id=com.scrapdigapp" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <ShimmerButton background="var(--color-brand)" className="text-white">
                  <span className="flex items-center gap-2 whitespace-pre-wrap text-center text-sm font-medium leading-none tracking-tight text-white lg:text-lg">
                    <Smartphone className="w-5 h-5 text-white" />
                    Download APK
                  </span>
                </ShimmerButton>
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1, ease: [0.25, 0.4, 0.25, 1] }}
            className="w-full max-w-[1200px] mt-8 md:mt-12 lg:mt-16 z-20 mx-auto flex justify-center"
          >
            <HeroStats alignment="center" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
