"use client";

import { cn } from "@/lib/utils"
import { ScanLine, Box, ArrowRightLeft, Gift } from "lucide-react"
import { motion } from "framer-motion"
import { AnimatedSection } from "@/components/ui/animated-section"

interface StepProps {
  number: number
  title: string
  description: string
  icon: React.ReactNode
  isLast: boolean
}

function ProcessStep({ number, title, description, icon, isLast }: StepProps) {
  const isEven = number % 2 === 0

  return (
    <div className="relative flex flex-col items-center">
      {/* Animated connector line */}
      {!isLast && (
        <motion.div
          className="absolute top-[60px] left-1/2 -translate-x-1/2 w-[2px] h-[calc(100%+2rem)] bg-gradient-to-b from-brand/40 via-brand/20 to-transparent origin-top"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        />
      )}

      <motion.div
        initial={{ opacity: 0, x: isEven ? 60 : -60, y: 20 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
        className="relative z-10 flex flex-col items-center text-center w-full max-w-md"
      >
        {/* Icon Circle */}
        <motion.div
          className={cn(
            "relative flex items-center justify-center w-16 h-16 rounded-full mb-6",
            "bg-white dark:bg-emerald-950 border-2 border-brand",
          )}
          whileInView={{
            scale: [0.8, 1.1, 1],
          }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          whileHover={{ scale: 1.15, rotate: 8 }}
        >
          <div className="text-brand">
            {icon}
          </div>
          <motion.div
            className="absolute -top-2 -right-2 flex items-center justify-center w-7 h-7 rounded-full bg-brand text-white text-xs font-bold"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.4, type: "spring" as const, stiffness: 500 }}
          >
            {number}
          </motion.div>
        </motion.div>

        {/* Content */}
        <h3 className="text-xl font-bold tracking-tight text-foreground mb-3">
          {title}
        </h3>
        <p className="text-muted-foreground leading-relaxed font-medium">
          {description}
        </p>
      </motion.div>

      {/* Spacer between steps */}
      {!isLast && <div className="h-12" />}
    </div>
  )
}

export function HowItWorks() {
  const steps = [
    {
      title: "Scan & Identify",
      description: "Use our AI-powered camera feature to instantly identify the type of material and its current market value.",
      icon: <ScanLine className="w-7 h-7" />,
    },
    {
      title: "Drop or Schedule",
      description: "Choose to drop off your sorted recyclables at a partner facility, or schedule a convenient pickup from your location.",
      icon: <Box className="w-7 h-7" />,
    },
    {
      title: "Track Your Impact",
      description: "Watch your environmental contribution grow in real-time on your personal dashboard with detailed analytics.",
      icon: <ArrowRightLeft className="w-7 h-7" />,
    },
    {
      title: "Earn Rewards",
      description: "Get paid instantly in Eco Coins or fiat currency. Track your total environmental impact on your dashboard.",
      icon: <Gift className="w-7 h-7" />,
    },
  ]

  return (
    <section className="relative py-24 px-4 overflow-hidden bg-brand/5 dark:bg-brand/[0.02]">
      <div className="relative z-10 max-w-[1280px] mx-auto flex flex-col gap-16 md:gap-24">
        <AnimatedSection className="flex flex-col items-center text-center gap-6 max-w-[800px] mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
            How ScrapDig <span className="text-brand">Works</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-medium">
            Follow these simple steps to start recycling and earning rewards.
          </p>
        </AnimatedSection>
        
        <div className="flex flex-col items-center gap-0 relative max-w-[600px] mx-auto">
          {steps.map((step, index) => (
            <ProcessStep 
              key={index} 
              number={index + 1}
              isLast={index === steps.length - 1}
              {...step} 
            />
          ))}
        </div>
      </div>
    </section>
  )
}
