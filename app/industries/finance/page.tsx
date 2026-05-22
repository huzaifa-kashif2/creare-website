"use client";

import ConsultationForm from "@/components/consultationForm";
import { HealthcareSection } from "@/components/expertise/healthcare-section";
import { FeatureListSection } from "@/components/expertise/opportunities-section";
import { ServicesGridSection } from "@/components/expertise/what-we-bring-section";
import ServicesSection from "@/components/expertise/what-we-delivered-section";
import Header from "@/components/header";
import Image from "next/image";
import React from "react";

// Production type definitions for static services mapping
interface TechServiceItem {
  title: string;
  src: string;
}

const services: TechServiceItem[] = [
  {
    title: "Patient-Centered",
    src: "/patientCenter.svg",
  },
  {
    title: "Data-Driven",
    src: "/dataDriven.svg",
  },
  {
    title: "Secure & Compliant",
    src: "/secure.svg",
  },
  {
    title: "Empathy First",
    src: "/emptyFirst.svg",
  },
];

const TechStartupsPage = () => {
  // Safe HTML string values processed cleanly by subcomponent layer engines
  const structuralParagraphs = [
    "The startup world moves fast, but speed without strategy burns more than just money. <span class='font-bold'>From MVP to scale-up,</span> what you need is clarity: a roadmap that adapts, systems that grow with you, and a story that investors believe in.",
    "At <span class='text-[#FFC516]'>Creare,</span> we don’t just advise from the sidelines, we co-pilot. We roll up our sleeves, challenge assumptions, and turn your ambition into a game plan that actually converts. Whether it’s <span class='font-bold'>your first pitch or your Series B, we’re right there, with frameworks, feedback, and firepower.</span>",
    "This isn’t mentorship by default slides. <span class='text-[#FFC516]'>It’s strategy built in your context, backed by numbers, and designed for momentum.</span>",
  ];

  return (
    <div className="bg-[#041424] min-h-screen text-white selection:bg-[#FFC516]/20">
      <Header />
      
      {/* Structural Hero Platform */}
      <div className="py-20 pb-0">
        <HealthcareSection
          title="Technology & Startups"
          subtitle={["Vision without traction is just a ", "dream!"]}
          paragraphs={structuralParagraphs}
        />
      </div>

      {/* Metric Service Matrix Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sidePadding py-12">
        {services.map((service, index) => (
          <div
            key={`tech-service-${index}`}
            style={{
              boxShadow: `
                0px 0.5px 0px 0px rgba(255, 255, 255, 0.5) inset,
                0px -2px 40px 0px rgba(187, 155, 255, 0.15),
                0px -2px 10px 0px rgba(233, 223, 255, 0.3)
              `,
            }}
            className="bg-[#041424] border border-white/10 p-6 rounded-[10px] flex flex-col justify-center transition-all duration-300 hover:border-[#FFC516]/40 group"
          >
            <div className="mb-4 relative w-8 h-8">
              <Image
                src={service.src}
                alt={service.title}
                width={32}
                height={32}
                priority={index < 2}
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </div>

            <h3 className="text-white text-lg font-medium leading-tight tracking-tight">
              {service.title}
            </h3>
          </div>
        ))}
      </div>

      {/* Strategic Improvement Target Nodes */}
      <FeatureListSection
        sectionLabel="OUR SERVICES"
        sectionTitle="Opportunities For Improvement"
        description="Even strong strategies can fall short without clarity, connection, and execution."
        features={[
          {
            icon: "/clarity.svg",
            title: "Disruptive",
            description: "Pitch decks fail without clear story, focus, and investor alignment.",
          },
          {
            icon: "/market.svg",
            title: "Lean",
            description: "GTM plans flop when messaging doesn’t match real market needs.",
          },
          {
            icon: "/excution.svg",
            title: "Agile",
            description: "Great ideas collapse if teams lack structure, alignment, and execution.",
          },
          {
            icon: "/scaleable.svg",
            title: "Visionary",
            description: "Growth breaks down without scalable systems, processes, and strong foundation.",
          },
        ]}
      />

      {/* Operational Core Deliverables Array */}
      <ServicesGridSection
        title="What We Bring"
        subtitle="We help founders move from vision to traction with strategies that balance clarity and execution."
        services={[
          {
            title: "GTM strategies that speak to investors and customers",
            src: "/gtm.svg",
          },
          {
            title: "Fundraising support grounded in insight, not fluff",
            src: "/fundraising.svg",
          },
          {
            title: "Scalable systems for content, growth, and hiring",
            src: "/scaleablesystems.svg",
          },
          {
            title: "Mentorship that’s brutally honest — and incredibly helpful",
            src: "/Mentorship.svg",
          },
        ]}
        gridCols={4}
      />

      {/* Historic Launch Architecture Narrative */}
      <ServicesSection
        label="OUR SERVICES"
        title="What We Have Delivered"
        description="When a FinTech startup reached out struggling to land investors, we didn’t just fix the pitch — we overhauled the business narrative. We helped them close $1.5M in funding, and launched a GTM plan that tripled active users in under 6 months."
        items={[
          {
            number: "01",
            title: "Pitch Optimization",
            description: "Refined their investor pitch and financial model",
          },
          {
            number: "02",
            title: "Targeted Strategy",
            description: "Built a GTM strategy that targeted the right early adopters",
          },
          {
            number: "03",
            title: "Workflow Implementation",
            description: "Helped implement sales workflows and customer journeys",
          },
          {
            number: "04",
            title: "Advisory Support",
            description: "Provided monthly advisory for product-market alignment",
          },
        ]}
        bgColor="#041424"
      />

      {/* Conversion Interaction Terminal Block */}
      <ConsultationForm />
    </div>
  );
};

export default TechStartupsPage;