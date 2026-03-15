"use client"

import { FAQ } from '@/components/ui/faq-tabs'

export function HelpCenter() {
  const categories = {
    "getting-started": "Getting Started",
    "recycling": "Recycling & Pickups", 
    "rewards": "Coins & Levels",
    "account": "Account & Payments",
    "campus": "Campus Complaints"
  };

  const faqData = {
    "getting-started": [
      {
        question: "What is ScrapDig?",
        answer: "ScrapDig is India's #1 digital recycling platform that makes sustainability effortless and rewarding. We provide instant quotes for your scrap, offer doorstep pickups, and reward you with Eco Coins for every successful recycle."
      },
      {
        question: "How do I create an account?",
        answer: "You can create an account by downloading the ScrapDig app or signing up on our website. Just provide your basic details, verify your phone number, and you're ready to start recycling and earning!"
      },
      {
        question: "Is ScrapDig available in my city?",
        answer: "We are rapidly expanding across India! Currently, our pickup services are active in major metropolitan areas. You can check service availability by entering your PIN code in the app."
      }
    ],
    "recycling": [
      {
        question: "What materials do you accept for recycling?",
        answer: "We accept a wide variety of materials including Plastics (PET to PP), Metals (Aluminum, Copper, Iron), Paper (Newspapers, Cardboard), E-waste (Old phones, laptops, cables), and glass. Our AI-camera feature can instantly help you identify if an item is accepted."
      },
      {
        question: "How does the doorstep pickup work?",
        answer: "Simply schedule a pickup through the app. Our verified Scrap Hero will arrive at your location, weigh the materials digitally for full transparency, and process your payment instantly before leaving."
      },
      {
        question: "How do you calculate the value of my scrap?",
        answer: "Our rates are dynamically synced with the daily real-time market prices for scrap materials. The final amount depends on the category and exact weight of your items."
      }
    ],
    "rewards": [
      {
        question: "What are Eco Coins and how do I earn them?",
        answer: "Eco Coins are ScrapDig's reward currency. You earn them by completing recycling pickups, leveling up your profile, and participating in eco-challenges. They are credited to your wallet instantly."
      },
      {
        question: "How can I spend my Eco Coins?",
        answer: "You can redeem your Eco Coins in the EcoStore for sustainable products, digital gift cards, or use them to get exclusive discounts on partner eco-friendly brands. You can also choose to donate them to plant trees."
      },
      {
        question: "How does the Level System work?",
        answer: "There are 5 tiers: Iron, Bronze, Silver, Gold, and Platinum. You progress by recycling more volume and maintaining a good track record. Higher levels unlock better scrap rates, exclusive EcoStore items, and faster support."
      }
    ],
    "account": [
      {
        question: "When do I get paid for my scrap?",
        answer: "Instantly! As soon as the Scrap Hero weighs your items and completes the transaction on their app, the money is transferred to your linked UPI, bank account, or wallet."
      },
      {
        question: "How does the Refer & Earn program work?",
        answer: "Share your unique referral code with friends. When a friend signs up and reaches the 'Silver' level, both of you earn 10 bonus Eco Coins!"
      }
    ],
    "campus": [
      {
        question: "How do I report a campus issue?",
        answer: "If you're a registered student at a partnered university, you can use the 'Campus Reports' section in the app to snap a photo and report issues like overflowing bins or maintenance needs directly to the authorities."
      },
      {
        question: "Can I track my complaint?",
        answer: "Yes, every campus complaint generates a ticket. You can track its live status from 'Pending' to 'Resolved' and even get rewarded with Eco Coins if your early reporting prevented a larger issue."
      }
    ]
  };

  return (
    <FAQ 
      id="help-center"
      title="Frequently Asked Questions"
      subtitle="Help Center"
      categories={categories}
      faqData={faqData}
      className="bg-brand/5 dark:bg-emerald-950/10"
    />
  );
}
