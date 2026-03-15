"use client"

import React, { useEffect, useState, useRef } from "react"
import { cn } from "@/lib/utils"
import { Layers, Leaf, Infinity as InfinityIcon, Award } from "lucide-react"

// --- Custom Hook for Count Up Animation ---
function useCountUp(end: number, duration: number = 1000, startAnimating: boolean = true) {
  const [count, setCount] = useState(0)
  const countRef = useRef(0)
  const startTimeRef = useRef<number | null>(null)
  
  useEffect(() => {
    if (!startAnimating || end === 0) return;
    
    let animationFrameId: number;
    
    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const progress = timestamp - startTimeRef.current;
      const percentage = Math.min(progress / duration, 1);
      
      const easeOut = 1 - Math.pow(1 - percentage, 3);
      const currentCount = Math.floor(easeOut * end);
      
      if (currentCount !== countRef.current) {
         countRef.current = currentCount;
         setCount(currentCount);
      }
      
      if (percentage < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };
    
    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [end, duration, startAnimating]);

  return count;
}

const STATS_DATA = [
  { id: 'level', value: 5, prefix: '', suffix: '', label: 'Level System', icon: Layers, ariaLabel: "5 level system" },
  { id: 'eco', value: 100, prefix: '', suffix: '%', label: 'Eco-Friendly', icon: Leaf, ariaLabel: "100 percent eco-friendly" },
  { id: 'rewards', value: null, prefix: '', suffix: '∞', label: 'Rewards', icon: InfinityIcon, ariaLabel: "infinite rewards" },
  { id: 'achievements', value: 12, prefix: '', suffix: '+', label: 'Achievements', icon: Award, ariaLabel: "12 plus achievements" },
]

export interface HeroStatsProps {
  alignment?: 'left' | 'right' | 'center'
  className?: string
  animate?: boolean
}

export function HeroStats({ alignment = 'center', className, animate = true }: HeroStatsProps) {
  const [hasEnteredViewport, setHasEnteredViewport] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!animate) {
      // eslint-disable-next-line
      setHasEnteredViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasEnteredViewport(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [animate]);

  const alignmentClasses = {
    left: 'lg:justify-start justify-items-center',
    center: 'lg:justify-center justify-items-center',
    right: 'lg:justify-end justify-items-center'
  }

  return (
    <div 
      ref={containerRef}
      className={cn(
        "w-full grid grid-cols-2 lg:flex lg:flex-row gap-4 md:gap-6 lg:gap-8",
        alignmentClasses[alignment],
        className
      )}
    >
      {STATS_DATA.map((stat, index) => {
        return (
          <StatCard 
            key={stat.id} 
            stat={stat} 
            index={index} 
            startAnimating={hasEnteredViewport} 
          />
        )
      })}
    </div>
  )
}

interface StatCardProps {
  stat: typeof STATS_DATA[0]
  index: number
  startAnimating: boolean
}

function StatCard({ stat, index, startAnimating }: StatCardProps) {
  const Icon = stat.icon;
  const displayValue = useCountUp(stat.value ?? 0, 1000, startAnimating);
  
  const entranceStyle = {
    opacity: startAnimating ? 1 : 0,
    transform: startAnimating ? 'translateY(0)' : 'translateY(12px)',
    transition: `opacity 420ms cubic-bezier(0.22, 1, 0.36, 1) ${index * 75}ms, transform 420ms cubic-bezier(0.22, 1, 0.36, 1) ${index * 75}ms`
  }

  return (
    <div
      role="status"
      style={entranceStyle}
      aria-label={stat.ariaLabel}
      className={cn(
        "group relative flex flex-col items-center justify-center text-center",
        "w-full max-w-[160px] h-36 md:w-40 md:h-40 lg:w-44 lg:h-44 rounded-[20px] p-4 lg:p-6",
        // Glassmorphism baseline - minimalist shadow in light mode
        "bg-white/90 dark:bg-[rgba(255,255,255,0.03)] border border-emerald-500/10 dark:border-white/5 backdrop-blur-xl",
        "shadow-none !shadow-none dark:shadow-[0_8px_24px_rgba(0,0,0,0.35)]",
        "transform-gpu transition-all duration-300 ease-out",
        
        // Hover effects - minimalist glow in light mode
        "hover:-translate-y-2 hover:shadow-none hover:border-brand/40"
      )}
    >
       <div 
          className={cn(
            "flex-shrink-0 w-12 h-12 lg:w-14 lg:h-14 rounded-full flex items-center justify-center mb-3 lg:mb-4 relative overflow-hidden",
            "bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-none dark:shadow-md",
            "transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-6"
          )}
        >
          <Icon className="w-6 h-6 lg:w-7 lg:h-7 text-white filter drop-shadow-sm" strokeWidth={2.5} />
       </div>

       <div className="flex flex-col items-center justify-center">
          <div className="flex items-baseline justify-center space-x-[2px] w-full">
            {stat.prefix && <span className="text-black !text-black dark:!text-white font-black text-lg lg:text-xl leading-none">{stat.prefix}</span>}
            <span 
              className="text-black !text-black dark:!text-white text-[28px] md:text-[32px] lg:text-[36px] font-black leading-none tracking-tight font-sans"
              aria-live={stat.value !== null ? "polite" : "off"}
            >
              {stat.value !== null ? displayValue : ''}
              <span className="text-black !text-black dark:!text-white">{stat.suffix}</span>
            </span>
          </div>
          <span className="text-black !text-black dark:!text-[#d7efe0]/70 text-[13px] md:text-[14px] lg:text-[15px] font-black leading-tight mt-1 lg:mt-2 truncate max-w-full">
            {stat.label}
          </span>
       </div>
    </div>
  )
}
