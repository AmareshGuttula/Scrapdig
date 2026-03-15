"use client";

import { cn } from "@/lib/utils"
import { Trophy, Coins, Star } from "lucide-react"
import { motion } from "framer-motion"
import { AnimatedSection } from "@/components/ui/animated-section"

interface TierProps {
  name: string
  gpRange: string
  rewards: string
  color: string
  index: number
}

function ProgressionRow({ name, gpRange, rewards, color, index }: TierProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -60, scale: 0.95 }}
      whileInView={{ opacity: 1, x: 0, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.4, 0.25, 1] }}
      whileHover={{ x: 8, scale: 1.02, transition: { type: "spring" as const, stiffness: 300, damping: 20 } }}
      className={cn(
        "group grid grid-cols-1 md:grid-cols-3 items-center gap-4 p-6 md:p-8 rounded-2xl cursor-pointer",
        "bg-white/60 dark:bg-[rgba(255,255,255,0.02)] border border-brand/10 dark:border-white/5 backdrop-blur-sm",
        "transition-colors duration-300 hover:bg-white/80 dark:hover:bg-[rgba(255,255,255,0.05)] hover:border-brand/20",
      )}
    >
      <div className="flex items-center gap-4">
        <motion.div 
          className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ background: `linear-gradient(135deg, ${color}, transparent)`, border: `1px solid ${color}40` }}
          whileInView={{ rotate: [0, 360] }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
        >
          <Trophy className="w-5 h-5 text-white" />
        </motion.div>
        <div>
          <h4 className="text-xl font-bold text-foreground">{name}</h4>
          <span className="text-xs font-semibold uppercase tracking-wider opacity-60" style={{ color }}>Level Badge</span>
        </div>
      </div>
      
      <div className="flex flex-col md:items-center">
        <span className="text-xs font-bold text-muted-foreground uppercase mb-1">GP Range</span>
        <div className="flex items-center gap-2">
          <Star className="w-4 h-4 text-emerald-500" />
          <span className="text-lg font-bold text-foreground">{gpRange} GP</span>
        </div>
      </div>

      <div className="flex flex-col md:items-end">
        <span className="text-xs font-bold text-muted-foreground uppercase mb-1">Rewards</span>
        <motion.div
          className="flex items-center gap-2 px-4 py-1.5 bg-brand/10 border border-brand/20 rounded-full"
          whileHover={{ scale: 1.08 }}
          transition={{ type: "spring" as const, stiffness: 400, damping: 15 }}
        >
          <Coins className="w-4 h-4 text-brand" />
          <span className="text-lg font-bold text-brand">{rewards}</span>
        </motion.div>
      </div>
    </motion.div>
  )
}

export function ProgressionPath() {
  const tiers = [
    { name: "Bronze", gpRange: "0-100", rewards: "+10 Coins", color: "#cd7f32" },
    { name: "Silver", gpRange: "100-225", rewards: "+15 Coins", color: "#c0c0c0" },
    { name: "Gold", gpRange: "225-375", rewards: "+20 Coins", color: "#ffd700" },
    { name: "Platinum", gpRange: "375-550", rewards: "+25 Coins", color: "#e5e4e2" },
    { name: "Diamond", gpRange: "550-750", rewards: "+30 Coins", color: "#b9f2ff" },
  ]

  return (
    <section className="relative py-24 px-4">
      <div className="max-w-[900px] mx-auto flex flex-col gap-12">
        <AnimatedSection className="flex flex-col items-center text-center gap-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
            Level <span className="text-brand">Progression Path</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-4 text-muted-foreground font-medium">
            <span className="flex items-center gap-2"><Trophy className="w-4 h-4" /> Level Badges</span>
            <span className="hidden sm:block opacity-20">|</span>
            <span className="flex items-center gap-2"><Star className="w-4 h-4" /> Achievement Badges</span>
          </div>
        </AnimatedSection>

        <div className="flex flex-col gap-4">
          {tiers.map((tier, index) => (
            <ProgressionRow key={index} index={index} {...tier} />
          ))}
        </div>
      </div>
    </section>
  )
}
