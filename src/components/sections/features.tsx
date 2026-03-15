import { cn } from "@/lib/utils"
import { BarChart3, Recycle, ShieldCheck, Zap } from "lucide-react"

interface FeatureProps {
  title: string
  description: string
  icon: React.ReactNode
  className?: string
}

function Feature({ title, description, icon, className }: FeatureProps) {
  return (
    <div className={cn(
      "flex flex-col gap-4 p-8 rounded-2xl transition-all duration-300",
      "bg-white/40 dark:bg-emerald-950/20 backdrop-blur-md border border-brand/10 dark:border-brand/20",
      "hover:bg-white/60 dark:hover:bg-emerald-900/40 hover:shadow-xl hover:shadow-brand/5 dark:hover:shadow-brand/10",
      className
    )}>
      <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-brand/10 text-brand">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-foreground">{title}</h3>
      <p className="text-muted-foreground leading-relaxed font-medium">
        {description}
      </p>
    </div>
  )
}

export function Features() {
  const features = [
    {
      title: "Smart Sorting AI",
      description: "Our advanced vision models identify materials instantly, significantly reducing contamination in your recycling stream.",
      icon: <Zap className="w-6 h-6" />,
    },
    {
      title: "Impact Analytics",
      description: "Track your diversion rates and carbon footprint reduction with real-time dashboards and automated reporting.",
      icon: <BarChart3 className="w-6 h-6" />,
    },
    {
      title: "Circular Logistics",
      description: "Optimize pick-up schedules and routing to reduce fuel consumption and ensure materials reach the right processors.",
      icon: <Recycle className="w-6 h-6" />,
    },
    {
      title: "Compliance Ready",
      description: "Stay ahead of environmental regulations with automated documentation and auditable chain-of-custody tracking.",
      icon: <ShieldCheck className="w-6 h-6" />,
    },
  ]

  return (
    <section className="py-24 px-4">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-16">
        <div className="flex flex-col gap-4 max-w-[600px]">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
            Built for the <span className="text-brand">Circular Economy</span>
          </h2>
          <p className="text-lg text-muted-foreground font-medium">
            Scrapdig provides the digital infrastructure needed to turn waste into a valuable resource, at scale.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Feature key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  )
}
