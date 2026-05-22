"use client";

import ConsultationForm from "@/components/consultationForm";
import { HealthcareSection } from "@/components/expertise/healthcare-section";
import { FeatureListSection } from "@/components/expertise/opportunities-section";
import { ServicesGridSection } from "@/components/expertise/what-we-bring-section";
import ServicesSection from "@/components/expertise/what-we-delivered-section";
import Header from "@/components/header";
import Image from "next/image";
import React from "react";

// Strongly-typed data interface structure for production safety
interface ServiceItem {
  title: string;
  src: string;
}

const services: ServiceItem[] = [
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

const FashionRetailPage = () => {
  // Safe HTML rendering mapping for the paragraph blocks to prevent compilation failures
  const rawParagraphs = [
    "The startup world moves fast, but speed without strategy burns more than just money. <span class='font-bold'>From MVP to scale-up,</span> what you need is clarity: a roadmap that adapts, systems that grow with you, and a story that investors believe in.",
    "At <span class='text-[#FFC516]'>Creare,</span> we don’t just advise from the sidelines, we co-pilot. We roll up our sleeves, challenge assumptions, and turn your ambition into a game plan that actually converts. Whether it’s <span class='font-bold'>your first pitch or your Series B, we’re right there, with frameworks, feedback, and firepower.</span>",
    "This isn’t mentorship by default slides. <span class='text-[#FFC516]'>It’s strategy built in your context, backed by numbers, and designed for momentum.</span>",
  ];

  return (
    <div className="bg-[#041424] min-h-screen text-white selection:bg-[#FFC516]/20">
      <Header />
      
      {/* Intro Context Stage Layout Section */}
      <div className="py-20 pb-0">
        <HealthcareSection
          title="Fashion & Retail"
          subtitle={["Style meets strategy. Growth", "meets good taste!"]}
          paragraphs={rawParagraphs}
        />
      </div>

      {/* Grid Features Highlights Matrix Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sidePadding py-12">
        {services.map((service, index) => (
          <div
            key={`service-card-${index}`}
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

      {/* Performance Opportunities Metrics Tracker block */}
      <FeatureListSection
        sectionLabel="OUR SERVICES"
        sectionTitle="Opportunities For Improvement"
        description="Key challenges are limiting sustainable growth and brand consistency."
        features={[
          {
            icon: "/clarity.svg",
            title: "Customer-centric",
            description: "Poor alignment between brand identity and revenue targets",
          },
          {
            icon: "/market.svg",
            title: "Omnichannel",
            description: "Ineffective market entry strategies for new regions",
          },
          {
            icon: "/excution.svg",
            title: "Proactive",
            description: "Seasonal peaks without long-term retention plans",
          },
          {
            icon: "/scaleable.svg",
            title: "Personalized",
            description: "Inconsistent online-to-offline customer journeys",
          },
        ]}
      />

      {/* Value Proposition Strategy Blueprint Matrix Node */}
      <ServicesGridSection
        title="What We Bring"
        subtitle="We bridge strategy and creativity to help brands grow intelligently and sustainably."
        services={[
          {
            title: "Sales strategies that pair data with design thinking",
            src: "/operate.svg",
          },
          {
            title: "Regional and international market entry blueprints",
            src: "/digital.svg",
          },
          {
            title: "Digital content systems that support e-commerce and in-store",
            src: "/growth.svg",
          },
          {
            title: "Insights on buyer behavior, product-market fit, and demand drivers",
            src: "/scaleable.svg",
          },
        ]}
        gridCols={4}
      />

      {/* Historical Operations Engagement Summary Node */}
      <ServicesSection
        label="OUR SERVICES"
        title="What We Have Delivered"
        description="When a luxury fashion label wanted to break into the GCC market, we didn’t just localize campaigns — we localized ambition. The result? 20% MoM revenue growth in Q1 and a customer base that keeps coming back."
        items={[
          {
            number: "01",
            title: "Market Research",
            description: "Conducted consumer research in GCC cities",
          },
          {
            number: "02",
            title: "Launch Roadmap",
            description: "Designed a tiered launch roadmap (pop-up → DTC → flagship)",
          },
          {
            number: "03",
            title: "Brand Alignment",
            description: "Revamped digital and physical touchpoints to align with luxury positioning",
          },
          {
            number: "04",
            title: "Pricing Optimization",
            description: "Optimized pricing and promotions without diluting brand equity",
          },
        ]}
        bgColor="#041424"
      />

      {/* Interactive Consultation Form Footer Workspace Anchor */}
      <ConsultationForm />
    </div>
  );
};

export default FashionRetailPage;