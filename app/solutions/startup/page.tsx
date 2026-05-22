"use client";

import React from "react";
import CommonHeroSection from "@/components/hero-section";
import WhatThisIncludes from "@/components/whats-included";
import { OurClientHave } from "@/components/v2/ourclienthave";
import BlogSection from "@/components/blog-section";
import OurProcess from "@/app/capabilities/our-process";
import ConsultationForm from "@/components/consultationForm";

interface StartupCard {
  title: string;
  description: string;
}

interface ClientMetric {
  number: string;
  description: string;
}

export default function StartupSupportPage() {
  const cards: StartupCard[] = [
    {
      title: "Business Model Validation",
      description: "Stress-test your idea against the market and data.",
    },
    {
      title: "Pitch Deck & Fundraising Strategy",
      description: "Tell a compelling story that wins trust and capital.",
    },
    {
      title: "Customer Discovery & MVP Design",
      description: "Focus on what really matters in your first build.",
    },
    {
      title: "Go-to-Market Launch Planning",
      description: "Plan and execute your first market push with focus and impact.",
    },
    {
      title: "Mentorship & Founding Team Structuring",
      description: "Surround yourself with the right skills and support.",
    },
  ];

  const clientMetrics: ClientMetric[] = [
    {
      number: "3 months",
      description: "Secured pre-seed funding within 3 months of engagement",
    },
    {
      number: "Faster",
      description: "Pivoted based on MVP data to reach product-market fit faster",
    },
    {
      number: "Converted",
      description: "Built pitch decks that converted interest into signed term sheets",
    },
  ];

  return (
    <div className="w-full bg-[#041424]">
      <CommonHeroSection
        label="Startup Incubation & Support"
        title="Bold Ideas Need More Than Hype"
        description="Bold ideas need more than hype — they need structure. We help founders validate assumptions, map out their business case, and build the right foundations from day one. Whether you're pitching investors or hiring your first team, we turn potential into traction."
        subDescription="Because the next big thing deserves to be built right."
        buttonText="Get Started"
        image="/assets/startup.png"
      />
      
      <WhatThisIncludes
        cards={cards}
        leftBgImage="/lineBg.png"
        rightBgImage="/assets/solutions/services4.png"
      />
      
      <OurClientHave
        title="Some of our clients have"
        items={clientMetrics}
      />
      
      <BlogSection />
      
      <OurProcess />
      
      <ConsultationForm />
    </div>
  );
}