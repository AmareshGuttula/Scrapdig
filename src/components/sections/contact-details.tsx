'use client'

import { Mail, Phone, MapPin } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"
import { AnimatedSection } from "@/components/ui/animated-section"

export function ContactDetails() {
  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      label: "Email",
      value: "scrapdigofficial@gmail.com",
      href: "mailto:scrapdigofficial@gmail.com",
    },
    {
      icon: <Phone className="w-6 h-6" />,
      label: "Phone",
      value: "+91 81439 28266",
      href: "tel:+918143928266",
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      label: "Location",
      value: "India",
      href: undefined,
    },
  ]

  return (
    <section className="relative py-24 px-4">
      <div className="max-w-[900px] mx-auto flex flex-col gap-12">
        <AnimatedSection className="flex flex-col items-center text-center gap-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
            Get In <span className="text-brand">Touch</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-medium max-w-[600px]">
            Have questions or feedback? Reach out to us directly.
          </p>
        </AnimatedSection>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
          }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          {contactInfo.map((item, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 40, scale: 0.95 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.25, 0.4, 0.25, 1] } },
              }}
              whileHover={{ y: -8, scale: 1.03, transition: { type: "spring" as const, stiffness: 300, damping: 20 } }}
              className={cn(
                "flex flex-col items-center gap-4 p-8 rounded-2xl text-center cursor-pointer",
                "bg-white/60 dark:bg-[rgba(255,255,255,0.03)]",
                "border border-brand/10 dark:border-white/5",
                "backdrop-blur-md transition-colors duration-300",
                "hover:bg-white/80 dark:hover:bg-[rgba(255,255,255,0.06)] hover:border-brand/30"
              )}
            >
              <motion.div
                className="w-14 h-14 flex items-center justify-center rounded-full bg-brand/10 text-brand"
                whileInView={{ rotate: [0, 360] }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15 + 0.3 }}
              >
                {item.icon}
              </motion.div>
              <div>
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider block mb-1">
                  {item.label}
                </span>
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-lg font-bold text-foreground hover:text-brand transition-colors break-all"
                  >
                    {item.value}
                  </a>
                ) : (
                  <span className="text-lg font-bold text-foreground">
                    {item.value}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
