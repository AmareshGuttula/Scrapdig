import { Footer as AnimatedFooter } from "@/components/ui/modem-animated-footer";
import { Leaf, Mail, Phone, Twitter, Linkedin, Github, Instagram } from "lucide-react";

export function Footer() {
  const socialLinks = [
    {
      icon: <Twitter className="w-5 h-5" />,
      href: "https://twitter.com/scrapdig",
      label: "Twitter",
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      href: "https://linkedin.com/company/scrapdig",
      label: "LinkedIn",
    },
    {
      icon: <Instagram className="w-5 h-5" />,
      href: "https://instagram.com/scrapdig",
      label: "Instagram",
    },
    {
      icon: <Mail className="w-5 h-5" />,
      href: "mailto:scrapdigofficial@gmail.com",
      label: "Email",
    },
    {
      icon: <Phone className="w-5 h-5" />,
      href: "tel:+918143928266",
      label: "Phone",
    },
  ];

  const navLinks = [
    { label: "How It Works", href: "#how-it-works" },
    { label: "Levels & Badges", href: "#progression-path" },
    { label: "Help Center", href: "#help-center" },
    { label: "Contact", href: "#contact-details" },
    { label: "Download APK", href: "https://play.google.com/store/apps/details?id=com.scrapdigapp" },
    { label: "Privacy Policy", href: "#" },
    { label: "Refund & Cancellation", href: "#" },
    { label: "Account Deletion", href: "#" },
  ];

  return (
    <AnimatedFooter
      brandName="SCRAPDIG"
      brandDescription="Making recycling rewarding and sustainable for everyone."
      socialLinks={socialLinks}
      navLinks={navLinks}
      brandIcon={<Leaf className="w-8 sm:w-10 md:w-12 h-8 sm:h-10 md:h-12 text-white drop-shadow-md" />}
    />
  );
}
