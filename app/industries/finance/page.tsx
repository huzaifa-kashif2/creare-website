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
          title="Technology & Startups"
          subtitle={["Vision without traction is just a ", "dream!"]}
          paragraphs={[
            "The startup world moves fast, but speed without strategy burns more than just money. <span style='font-weight:bold;' >From MVP to scale-up,</span> what you need is clarity: a roadmap that adapts, systems that grow with you, and a story that investors believe in.",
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
        description="Even strong strategies can fall short without clarity, connection, and execution."
        features={[
          {
            icon: "/clarity.svg",
            title: "Disruptive",
            description:
              "Pitch decks fail without clear story, focus, and investor alignment.",
          },
          {
            icon: "/market.svg",
            title: "Lean",
            description:
              "GTM plans flop when messaging doesn’t match real market needs.",
          },
          {
            icon: "/excution.svg",
            title: "Agile",
            description:
              "Great ideas collapse if teams lack structure, alignment, and execution.",
          },
          {
            icon: "/scaleable.svg",
            title: "Visionary",
            description:
              "Growth breaks down without scalable systems, processes, and strong foundation.",
          },
        ]}
      />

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
            description:
              "Built a GTM strategy that targeted the right early adopters",
          },
          {
            number: "03",
            title: "Workflow Implementation",
            description:
              "Helped implement sales workflows and customer journeys",
          },
          {
            number: "04",
            title: "Advisory Support",
            description:
              "Provided monthly advisory for product-market alignment",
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
