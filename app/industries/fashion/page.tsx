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
          title="Fashion & Retail"
          subtitle={["Style meets strategy. Growth", "meets good taste!"]}
          paragraphs={[
            "The startup world moves fast, but speed without strategy burns more than just money. <span style='font-weight:bold;'>From MVP to scale-up,</span> what you need is clarity: a roadmap that adapts, systems that grow with you, and a story that investors believe in.",
            "At <span style='color:#FFC516;'>Creare,</span> we don’t just advise from the sidelines, we co-pilot. We roll up our sleeves, challenge assumptions, and turn your ambition into a game plan that actually converts. Whether it’s <span style='font-weight:bold;'>your first pitch or your Series B, we’re right there, with frameworks, feedback, and firepower.</span>",
            "This isn’t mentorship by default slides. <span style='color:#FFC516;' >It’s strategy built in your context, backed by numbers, and designed for momentum.</span>",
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
        description="Key challenges are limiting sustainable growth and brand consistency.."
        features={[
          {
            icon: "/clarity.svg",
            title: "Customer-centric",
            description:
              "Poor alignment between brand identity and revenue targets",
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
            title:
              "Digital content systems that support e-commerce and in-store",
            src: "/growth.svg",
          },
          {
            title:
              "Insights on buyer behavior, product-market fit, and demand drivers",
            src: "/scaleable.svg",
          },
        ]}
        gridCols={4}
      />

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
            description:
              "Designed a tiered launch roadmap (pop-up → DTC → flagship)",
          },
          {
            number: "03",
            title: "Brand Alignment",
            description:
              "Revamped digital and physical touchpoints to align with luxury positioning",
          },
          {
            number: "04",
            title: "Pricing Optimization",
            description:
              "Optimized pricing and promotions without diluting brand equity",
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
