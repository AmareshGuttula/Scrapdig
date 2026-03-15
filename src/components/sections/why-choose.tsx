"use client";

import { cn } from "@/lib/utils"
import { Recycle, BookOpen, MessageSquareWarning, Coins, Trophy, Users, BarChart3, ShoppingBag } from "lucide-react"
import { motion } from "framer-motion"
import { AnimatedSection, StaggerGrid, StaggerItem, HoverCard } from "@/components/ui/animated-section"

interface ReasonProps {
  title: string
  description: string
  icon: React.ReactNode
}

function ReasonCard({ title, description, icon }: ReasonProps) {
  return (
    <StaggerItem className="h-full">
      <HoverCard className="h-full">
        <div
          className={cn(
            "group relative flex flex-col p-6 rounded-[16px] h-full",
            "bg-white/60 dark:bg-[rgba(255,255,255,0.03)] border border-brand/10 dark:border-white/5 backdrop-blur-md",
            "transition-all duration-300 ease-out",
            "hover:bg-white/80 dark:hover:bg-[rgba(255,255,255,0.08)] hover:border-brand/30",
          )}
        >
          <motion.div
            className={cn(
              "w-11 h-11 flex items-center justify-center rounded-lg shrink-0 mb-4",
              "bg-gradient-to-br from-emerald-500/20 to-emerald-400/10",
              "text-brand",
            )}
            whileHover={{ scale: 1.15, rotate: -6 }}
            transition={{ type: "spring" as const, stiffness: 300, damping: 15 }}
          >
            {icon}
          </motion.div>
          <h3 className="text-base font-bold tracking-tight text-foreground leading-snug mb-1.5">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground/80 leading-relaxed">
            {description}
          </p>

          {/* Hover gradient border glow */}
          <div className="absolute inset-0 rounded-[16px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{ background: "linear-gradient(135deg, rgba(34,197,94,0.08), transparent 60%)" }}
          />
        </div>
      </HoverCard>
    </StaggerItem>
  )
}

export function WhyChoose() {
  const reasons = [
    {
      title: "Scrap Recycling",
      description: "Recycle Metal, Plastic, Paper & E-waste with instant quotes",
      icon: <Recycle className="w-7 h-7" />,
    },
    {
      title: "Educational Content",
      description: "Discovery and Recycle info features will educate on waste management and sustainability",
      icon: <BookOpen className="w-7 h-7" />,
    },
    {
      title: "Campus Complaints",
      description: "Report campus issues quickly and track resolutions seamlessly for a better student experience",
      icon: <MessageSquareWarning className="w-7 h-7" />,
    },
    {
      title: "Rewards & Coins",
      description: "Earn coins and shop eco-friendly products",
      icon: <Coins className="w-7 h-7" />,
    },
    {
      title: "Gamified Levels",
      description: "Progress through 5 levels & compete on leaderboards",
      icon: <Trophy className="w-7 h-7" />,
    },
    {
      title: "Refer & Earn",
      description: "Earn 10 coins when friends reach Silver level",
      icon: <Users className="w-7 h-7" />,
    },
    {
      title: "Impact Tracking",
      description: "Track CO2 saved, trees planted & your contribution",
      icon: <BarChart3 className="w-7 h-7" />,
    },
    {
      title: "EcoStore",
      description: "Shop eco-friendly products with earned coins",
      icon: <ShoppingBag className="w-7 h-7" />,
    },
  ]

  return (
    <section className="relative py-24 px-4 overflow-hidden">
      <div className="relative z-10 max-w-[1280px] mx-auto flex flex-col gap-16">
        <AnimatedSection className="flex flex-col items-center text-center gap-6 max-w-[800px] mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center rounded-full px-4 py-1.5 text-sm font-semibold bg-brand/10 text-brand border border-brand/20"
          >
             Why Choose ScrapDig?
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
            Everything you need for <span className="text-gradient-highlight">sustainable recycling</span>
          </h2>
        </AnimatedSection>
        
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-4">
          {reasons.map((reason, index) => (
            <ReasonCard key={index} {...reason} />
          ))}
        </StaggerGrid>
      </div>
    </section>
  )
}
