"use client";

import React from "react";
import CommonHeroSection from "@/components/hero-section";
import WhatThisIncludes from "@/components/whats-included";
import { OurClientHave } from "@/components/v2/ourclienthave";
import BlogSection from "@/components/blog-section";
import OurProcess from "@/app/capabilities/our-process";
import ConsultationForm from "@/components/consultationForm";

interface TransformationCard {
  title: string;
  description: string;
}

interface ClientMetric {
  number: string;
  description: string;
}

export default function DigitalTransformationPage() {
  const cards: TransformationCard[] = [
    {
      title: "Workflow Automation & Optimization",
      description: "Identify bottlenecks and design automated systems that improve efficiency without complexity.",
    },
    {
      title: "Tech Stack Advisory & Integration",
      description: "Choose and implement tools that fit your needs today and scale with you tomorrow.",
    },
    {
      title: "Digital Customer Experience (CX) Design",
      description: "Craft online journeys that convert, retain, and delight users across channels.",
    },
    {
      title: "Change Management & Training",
      description: "Equip teams to adopt and adapt to new systems through customized onboarding and internal alignment.",
    },
    {
      title: "Digital Strategy & Performance Dashboards",
      description: "Track what matters with real-time metrics tailored to your business objectives.",
    },
  ];

  const clientMetrics: ClientMetric[] = [
    {
      number: "40%",
      description: "Reduced operational delays by 40% with automated workflows",
    },
    {
      number: "25%",
      description: "Improved customer satisfaction scores by 25% through revamped CX",
    },
    {
      number: "6+",
      description: "Integrated 6+ legacy systems into a single, intuitive dashboard",
    },
  ];

  return (
    <div className="w-full bg-[#041424]">
      <CommonHeroSection
        label="DIGITAL TRANSFORMATION CONSULTING"
        title="Transformation That Actually Works"
        description="Not all digital transformation is created equal. We’ve seen too many businesses slap on new tools, only to see old problems persist. At Creare, we do things differently. We map your workflows, listen to your teams, and align every digital upgrade with real operational needs — not trends."
        subDescription="Because transformation shouldn't just be seamless. It should be meaningful."
        buttonText="Get Started"
        image="/assets/digitalTransformation.png"
      />
      
      <WhatThisIncludes
        cards={cards}
        leftBgImage="/lineBg.png" 
        rightBgImage="/assets/solutions/services1.png" 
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