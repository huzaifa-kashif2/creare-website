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
          title="Healthcare"
          subtitle={["Innovation that doesn’t come at", "the cost of empathy!"]}
          paragraphs={[
            "The space is crowded with solutions that <span style='font-weight:bold;' >overpromise and underdeliver</span>: shiny dashboards, AI-driven this, automated that. But behind every workflow is a patient, a provider, and a story that deserves more than templated fixes.",
            "At <span style='color:#FFC516;' >Creare,</span>we don't show up with a slide deck. We embed ourselves in your operations, your teams, and your challenges, and we help build systems that are <span style='font-weight:bold;' >technically sharp, clinically aware, and deeply human.</span>",
            "This isn't digitization for vanity. It is a <span style='color:#FFC516;' >transformation that starts with empathy, flows through insight, and delivers results you can measure and feel.</span>",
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
        description="Our current systems and strategies reveal areas where alignment, efficiency, and empathy can grow."
        features={[
          {
            icon: "/clarity.svg",
            title: "Shiny Distractions",
            description:
              "Technology that’s flashy but functionally disconnected across teams",
          },
          {
            icon: "/market.svg",
            title: "Broken Systems",
            description: "Siloed systems and outdated processes",
          },
          {
            icon: "/excution.svg",
            title: "Efficiency Fatigue",
            description:
              "Teams burning out in pursuit of unrealistic efficiency goals",
          },
          {
            icon: "/scaleable.svg",
            title: "Growth Over Care",
            description:
              "Growth strategies that overlook real patient experience",
          },
        ]}
      />

      <ServicesGridSection
        title="What We Bring"
        subtitle="We create healthcare strategies that balance innovation with real-world impact."
        services={[
          {
            title: "Operational redesigns that align care with cost-efficiency",
            src: "/operate.svg",
          },
          {
            title:
              "Digital transformation that improves front-line decision-making",
            src: "/digital.svg",
          },
          {
            title:
              "Growth strategy that makes room for future technology and patient needs",
            src: "/growth.svg",
          },
        ]}
        gridCols={3}
      />

      <ServicesSection
        label="OUR SERVICES"
        title="What We Have Delivered"
        description="When a multi-site hospital came to us tangled in operational inefficiencies, we didn’t just optimize processes — we redesigned how care flows. The result? Lower costs. Higher patient satisfaction. Better decisions every day."
        items={[
          {
            number: "01",
            title: "Pain Mapping",
            description:
              "Mapped patient and provider pain points across multiple departments.",
          },
          {
            number: "02",
            title: "Workflow Redesign",
            description:
              "Rebuilt workflows to remove redundancies and improve communication.",
          },
          {
            number: "03",
            title: "Data Insights",
            description:
              "Implemented real-time dashboards for smarter, faster decision-making.",
          },
          {
            number: "04",
            title: "Change Strategy",
            description:
              "Introduced change management aligned with on-ground realities.",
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
