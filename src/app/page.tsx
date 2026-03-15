import { HeroWithMockup } from "@/components/ui/hero-with-mockup"
import { BlurText } from "@/components/ui/blur-text"
import { Navbar } from "@/components/sections/navbar"
import { WhyChoose } from "@/components/sections/why-choose"
import { HowItWorks } from "@/components/sections/how-it-works"
import { ProgressionPath } from "@/components/sections/progression-path"
import { HelpCenter } from "@/components/sections/help-center"
import { ContactCTA } from "@/components/sections/contact-cta"
import { ContactDetails } from "@/components/sections/contact-details"
import { Footer } from "@/components/sections/footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <div id="hero">
          <HeroWithMockup
            title={(
              <>
                <BlurText text="Transform Waste into" letterDelay={0.03} />
                <BlurText 
                  text="Wealth & Impact" 
                  delay={0.6} 
                  letterDelay={0.03} 
                  textClassName="text-gradient-highlight px-[0.05em]"
                />
              </>
            )}
            description={(
              <BlurText text="Join ScrapDig and earn coins while saving the planet." delay={1.1} letterDelay={0.02} />
            )}
            primaryCta={{
              text: "Start Recycling",
              href: "#get-started",
            }}
            secondaryCta={{
              text: "View Our Impact",
              href: "#impact",
            }}
          />
        </div>

        <div id="why-choose">
          <WhyChoose />
        </div>
        
        <div id="how-it-works">
          <HowItWorks />
        </div>

        <div id="progression-path">
          <ProgressionPath />
        </div>

        <div id="help-center">
          <HelpCenter />
        </div>

        <div id="contact-cta">
          <ContactCTA />
        </div>

        <div id="contact-details">
          <ContactDetails />
        </div>
      </main>
      <Footer />
    </>
  )
}
