"use client";

import { cn } from "@/lib/utils"
import { MessageSquare, Phone } from "lucide-react"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { motion } from "framer-motion"
import { ScaleIn } from "@/components/ui/animated-section"

export function ContactCTA() {
  return (
    <section className="relative py-20 px-4">
      <div className="max-w-[1000px] mx-auto">
        <ScaleIn>
          <div className={cn(
            "relative overflow-hidden rounded-[32px] p-8 md:p-12 lg:p-16 text-center",
            "bg-white/60 dark:bg-[rgba(255,255,255,0.02)] border border-brand/10 dark:border-white/5 backdrop-blur-xl",
          )}>
            {/* Animated background mesh */}
            <motion.div
              className="absolute inset-0 pointer-events-none overflow-hidden"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <motion.div
                className="absolute -top-1/2 -left-1/2 w-[400px] h-[400px] rounded-full bg-brand/5 dark:bg-brand/3"
                animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute -bottom-1/2 -right-1/2 w-[300px] h-[300px] rounded-full bg-emerald-400/5 dark:bg-emerald-400/3"
                animate={{ x: [0, -20, 0], y: [0, 15, 0] }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
            
            <div className="relative z-10 flex flex-col items-center gap-6 max-w-[600px] mx-auto">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-3xl md:text-5xl font-bold tracking-tight text-foreground"
              >
                Still Have <span className="text-brand">Questions?</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.35 }}
                className="text-lg md:text-xl text-muted-foreground font-medium"
              >
                Can&apos;t find what you&apos;re looking for? Our support team is here to help!
              </motion.p>
              
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.5 } },
                }}
                className="flex flex-wrap justify-center gap-4 md:gap-6 mt-4 w-full"
              >
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20, scale: 0.9 },
                    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: [0.25, 0.4, 0.25, 1] } },
                  }}
                >
                  <ShimmerButton className="!rounded-full px-8 h-14 min-w-[200px]">
                    <div className="flex items-center justify-center gap-2 text-white font-bold text-lg">
                      <MessageSquare className="w-5 h-5" />
                      Contact Support
                    </div>
                  </ShimmerButton>
                </motion.div>
                
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20, scale: 0.9 },
                    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: [0.25, 0.4, 0.25, 1] } },
                  }}
                >
                  <a href="tel:+918143928266">
                    <button className={cn(
                      "group relative h-14 px-8 rounded-full min-w-[160px]",
                      "bg-white/80 dark:bg-[rgba(255,255,255,0.05)] border border-brand/10 dark:border-white/10 text-foreground",
                      "font-bold text-lg transition-all duration-300",
                      "hover:bg-white dark:hover:bg-[rgba(255,255,255,0.1)] hover:border-brand/30"
                    )}>
                      <div className="flex items-center justify-center gap-2">
                        <Phone className="w-5 h-5 text-brand" />
                        Call Us
                      </div>
                    </button>
                  </a>
                </motion.div>
              </motion.div>
              
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="text-sm text-muted-foreground mt-4 font-medium italic"
              >
                Average response time: &lt; 2 hours
              </motion.p>
            </div>
          </div>
        </ScaleIn>
      </div>
    </section>
  )
}
