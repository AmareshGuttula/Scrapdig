"use client";
import React from "react";
interface TimelineItem {
  id: number;
  title: string;
  range: string;
  rewards: string;
  icon: React.ElementType;
  borderColor: string;
}

interface RadialOrbitalTimelineProps {
  timelineData: TimelineItem[];
}

export default function RadialOrbitalTimeline({
  timelineData,
}: RadialOrbitalTimelineProps) {
  return (
    <div className="w-full flex flex-col items-center justify-center gap-4 py-8">
      {timelineData.map((item) => {
        const Icon = item.icon;
        
        return (
          <div
            key={item.id}
            className="w-full max-w-4xl relative group flex items-center justify-between p-6 sm:px-10 rounded-[16px] overflow-hidden"
            style={{ 
              backgroundColor: "rgba(255, 255, 255, 0.02)",
              border: `1px solid rgba(255, 255, 255, 0.05)`,
            }}
          >
            {/* Background */}            {/* Left Side: Icon & Title */}
            <div className="flex items-center gap-6 relative z-10 w-1/3">
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center relative shadow-lg transition-transform duration-300 group-hover:scale-110"
                style={{ 
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  border: `2px solid ${item.borderColor}`,
                }}
              >
                {/* @ts-expect-error - Icon component typing */}
                <Icon size={20} className="text-white relative z-10" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white transition-colors duration-300">
                  {item.title}
                </span>
                <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest mt-0.5">
                  LEVEL BADGE
                </span>
              </div>
            </div>

            {/* Middle: GP Range */}
            <div className="flex flex-col items-center justify-center relative z-10 w-1/3">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest mb-1 relative left-3">
                GP RANGE
              </span>
              <div className="flex items-center gap-1.5 text-white">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
                <span className="text-lg font-bold">
                  {item.range}
                </span>
              </div>
            </div>

            {/* Right Side: Rewards Button */}
            <div className="flex flex-col items-end justify-center relative z-10 w-1/3">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest mb-2 mr-1">
                REWARDS
              </span>
              <div className="px-5 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold flex items-center gap-2 group-hover:bg-emerald-500/20 transition-colors cursor-pointer">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v20"></path>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                </svg>
                {item.rewards}
              </div>
            </div>

          </div>
        );
      })}
    </div>
  );
}
