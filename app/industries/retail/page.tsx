import ConsultationForm from "@/components/consultationForm";
import { HealthcareSection } from "@/components/expertise/healthcare-section";
import { FeatureListSection } from "@/components/expertise/opportunities-section";
import { ServicesGridSection } from "@/components/expertise/what-we-bring-section";
import ServicesSection from "@/components/expertise/what-we-delivered-section";
import ServicesDeliveredSection from "@/components/expertise/what-we-delivered-section";
import Header from "@/components/header";
import { TestimonialsSection } from "@/components/v2/testimonials-section";
import Image from "next/image";
import React from "react";

const services = [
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

const page = () => {
  return (
    <div>
      <Header />
      <div style={{ paddingBottom: "0px" }} className="py-20">
        <HealthcareSection
          title="Agritech & Tourism"
                  subtitle={["Rooted in real problems. Designed", "for scale!"]}
          paragraphs={[
            "Agri-tech and tourism face vastly different challenges, but both <span style='font-weight:bold;'>depend on timing,</span> trust, and traction. Whether you’re enabling smallholder farmers or launching a digital travel platform, growth demands more than a product, it demands insight, infrastructure, and impact.",
            "At <span style='color:#FFC516;'>Creare,</span> we blend strategy with systems thinking, turning complex field realities into clear paths for scale. <span style='font-weight:bold;'>From data-driven GTM plans to revenue architecture,</span> we don’t just help you grow, we help you sustain.",
            " <span style='color:#FFC516;' >No buzzwords. Just better business.</span>",
          ]}
        />
      </div>

      <div className="grid md:grid-cols-4 gap-8 sidePadding">
        {services.map((service, index) => (
          <div
            key={index}
            style={{
              boxShadow: `
            0px 0.5px 0px 0px #FFFFFF80 inset,
            0px -2px 40px 0px #BB9BFF26,
            0px -2px 10px 0px #E9DFFF4D
          `,
            }}
            className="bg-[#041424] border p-4 rounded-[10px] flex justify-center  flex-col transition-colors"
          >
            <div className="mb-4">
              <Image
                src={service.src}
                alt={service.title}
                width={32}
                height={32}
                className="w-8 h-8"
              />
            </div>

            <h3 className="text-[#FFFFFF]  text-lg font-medium leading-tight">
              {service.title}
            </h3>
          </div>
        ))}
      </div>

      <FeatureListSection
        sectionLabel="OUR SERVICES"
        sectionTitle="Opportunities For Improvement"
        description="Current growth barriers reveal untapped potential and operational inefficiencies."
              features={[
          {
            icon: "/excution.svg",
            title: "Sustainable",
            description:
              "Product-market gaps in rural or niche markets",
          },
          {
            icon: "/clarity.svg",
            title: "Tech-enabled",
            description:
              "Ineffective GTM plans that don’t capture early adopters",
          },
          {
            icon: "/market.svg",
            title: "Culturally-aware",
            description: "Scaling challenges due to fragmented operations",
          },
          {
            icon: "/excution.svg",
            title: "Resilient",
            description:
              "Seasonal revenue spikes without off-season strategy",
          },
        
        ]}
      />

      <ServicesGridSection
        title="What We Bring"
        subtitle="We combine strategy, design, and execution to help brands scale with precision and purpose."
        services={[
          {
            title: "Region-specific GTM strategies that drive adoption",
            src: "/operate.svg",
          },
          {
            title:
              "Growth models tuned for your operational context",
            src: "/digital.svg",
          },
          {
            title:
              "Stakeholder and partner mapping to unlock new revenue",
            src: "/growth.svg",
            },
             {
            title:
              "Structured onboarding journeys for farmers, vendors, or travelers",
            src: "/growth.svg",
          },
        ]}
        gridCols={4}
      />

      <ServicesSection
        label="OUR SERVICES"
        title="What We Have Delivered"
        description="An agri-tech startup approached us with promising tech but unclear traction. In under a year, our GTM strategy helped secure $1.5M in revenue and a loyal customer base."
        items={[
          {
            number: "01",
            title: "Behavior Insights",
            description:
              "Mapped buying behavior and adoption drivers",
          },
          {
            number: "02",
            title: "Engagement Toolkits",
            description:
              "Built multilingual onboarding and partner engagement toolkits",
          },
          {
            number: "03",
            title: "Performance Metrics",
            description:
              "Implemented KPIs for adoption, retention, and partner success",
          },
          {
            number: "04",
            title: "Talent Expansion",
            description:
              "Scaled operations through a targeted talent plan",
          },
        ]}
        bgColor="#041424"
      />

      {/* <div className="bg-[#041424] py-20 sidePadding">
        <TestimonialsSection />
      </div> */}
      <ConsultationForm />
    </div>
  );
};

export default page;
