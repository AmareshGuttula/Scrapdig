"use client"

import { cn } from "@/lib/utils"
import { Trophy, Star } from "lucide-react"
import RadialOrbitalTimeline from "@/components/ui/radial-orbital-timeline"

export function LevelSystem() {
  const timelineData = [
    {
      id: 1,
      title: "Bronze",
      range: "0-100 GP",
      rewards: "+10 Coins",
      icon: Trophy,
      borderColor: "rgba(180, 110, 30, 0.5)",
    },
    {
      id: 2,
      title: "Silver",
      range: "100-225 GP",
      rewards: "+15 Coins",
      icon: Trophy,
      borderColor: "rgba(148, 163, 184, 0.5)",
    },
    {
      id: 3,
      title: "Gold",
      range: "225-375 GP",
      rewards: "+20 Coins",
      icon: Trophy,
      borderColor: "rgba(234, 179, 8, 0.5)",
    },
    {
      id: 4,
      title: "Platinum",
      range: "375-550 GP",
      rewards: "+25 Coins",
      icon: Trophy,
      borderColor: "rgba(203, 213, 225, 0.5)",
    },
    {
      id: 5,
      title: "Diamond",
      range: "550-750 GP",
      rewards: "+30 Coins",
      icon: Trophy,
      borderColor: "rgba(94, 234, 212, 0.5)",
    },
  ];

  return (
    <section className="relative py-24 px-4 overflow-hidden bg-[#0A1A14]">
      
      <div className="relative z-10 max-w-[1000px] mx-auto flex flex-col gap-12">
        <div className="flex flex-col items-center text-center gap-4 max-w-[800px] mx-auto mb-4">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white">
            Level <span className="text-brand">Progression Path</span>
          </h2>
          <div className="flex items-center gap-4 text-sm font-semibold text-muted-foreground mt-2">
            <span className="flex items-center gap-2">
              <Trophy size={16} /> Level Badges
            </span>
            <span className="text-muted-foreground/30">|</span>
            <span className="flex items-center gap-2">
              <Star size={16} /> Achievement Badges
            </span>
          </div>
        </div>
        
        <RadialOrbitalTimeline timelineData={timelineData} />
      </div>
    </section>
  )
}
