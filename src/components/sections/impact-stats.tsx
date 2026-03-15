import { cn } from "@/lib/utils"

interface StatProps {
  label: string
  value: string
  description: string
}

function Stat({ label, value, description }: StatProps) {
  return (
    <div className="flex flex-col gap-2 items-center text-center p-6">
      <div className="text-4xl md:text-6xl font-black text-brand tracking-tighter">
        {value}
      </div>
      <div className="text-xl font-bold text-foreground">
        {label}
      </div>
      <div className="text-sm text-muted-foreground font-medium max-w-[200px]">
        {description}
      </div>
    </div>
  )
}

export function ImpactStats() {
  const stats = [
    {
      label: "Tons Diverted",
      value: "142k+",
      description: "Waste materials successfully diverted from landfills globally.",
    },
    {
      label: "CO2 Reduction",
      value: "840k",
      description: "Metric tons of CO2 equivalent emissions prevented.",
    },
    {
      label: "Eco-Partners",
      value: "1.2k",
      description: "Certified recycling processors and collection partners.",
    },
    {
      label: "Energy Saved",
      value: "310m",
      description: "kWh of energy saved through circular material usage.",
    },
  ]

  return (
    <section className="py-24 px-4 bg-brand/5 dark:bg-brand/10">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <Stat key={index} {...stat} />
          ))}
        </div>
      </div>
    </section>
  )
}
