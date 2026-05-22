"use client"

import React from "react"
import CommonHeroSection from "@/components/hero-section"
import WhatThisIncludes from "@/components/whats-included"
import { OurClientHave } from "@/components/v2/ourclienthave"
import BlogSection from "@/components/blog-section"
import OurProcess from "@/app/capabilities/our-process"
import ConsultationForm from "@/components/consultationForm"

interface MetricItem {
  number: string
  description: string
}

interface StrategyCard {
  title: string
  description: string
}

export default function EcommerceStrategyPage() {
  const cards: StrategyCard[] = [
    {
      title: "Platform & Tech Strategy",
      description: "Choose, configure, and scale the right e-commerce platform for your goals."
    },
    {
      title: "Funnel Optimization & A/B Testing",
      description: "Diagnose drop-offs and improve every step of the buying journey."
    },
    {
      title: "UX/UI Design for Conversions",
      description: "Craft seamless, persuasive digital storefronts that convert browsers into buyers."
    },
    {
      title: "Omni-channel Sales Strategy",
      description: "Integrate sales across marketplaces, DTC platforms, and physical retail with coherence."
    },
    {
      title: "Retention Strategy & CRM",
      description: "Build loyalty and LTV through targeted, value-driven retention plans."
    }
  ]

  const clientMetrics: MetricItem[] = [
    {
      number: "50%",
      description: "Increased conversion rates by 50% through UX and funnel fixes"
    },
    {
      number: "30%",
      description: "Decreased cart abandonment by 30% with re-engagement workflows"
    },
    {
      number: "3x",
      description: "Achieved 3x ROI on paid performance campaigns"
    }
  ]

  return (
    <div className="w-full bg-[#041424]">
      <CommonHeroSection
        label="E-COMMERCE STRATEGY & OPTIMIZATION"
        title="Conversion-Obsessed E-Commerce"
        description="Clicks don't equal conversions. And not all growth is profitable. At Creare, we go beyond surface-level metrics to help you build high-performing e-commerce engines that deliver real ROI. From platform strategy to funnel fixes, we optimize the full customer journey."
        subDescription="Data-backed, conversion-obsessed, and designed for scale."
        buttonText="Get Started"
        image="/assets/EcommerceHeroIllustration.png"
      />
      
      <WhatThisIncludes
        cards={cards}
        leftBgImage="/lineBg.png"
        rightBgImage="/assets/solutions/services3.png"
      />
      
      <OurClientHave
        title="Some of our clients have"
        items={clientMetrics}
      />
      
      <BlogSection />
      
      <OurProcess />
      
      <ConsultationForm />
    </div>
  )
}