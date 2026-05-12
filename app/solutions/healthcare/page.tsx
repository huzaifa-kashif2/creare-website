import CommonHeroSection from "@/components/hero-section";
import WhatThisIncludes from "@/components/whats-included";
import { OurClientHave } from "@/components/v2/ourclienthave";
import BlogSection from "@/components/blog-section";
import OurProcess from "@/app/capabilities/our-process";
import ConsultationForm from "@/components/consultationForm";
const cards = [
  {
    title: "Care Pathway Redesign & Workflow Optimization",
    description:
      "Identify inefficiencies, remove bottlenecks, and streamline clinical workflows.",
  },
  {
    title: "Clinical Performance Metrics & Quality Indicators",
    description:
      " Track what matters most — from patient outcomes to provider productivity.",
  },
  {
    title: "Integrated Care Models",
    description: "Break silos with coordinated, cross-functional care systems.",
  },
  {
    title: "Digital Health & EHR Optimization",
    description:
      "Leverage technology to reduce clinician burden and improve patient experience.",
  },
  {
    title: "Cost Efficiency & Resource Allocation",
    description: "Do more with less — without compromising care quality.",
  },
];

function page() {
  return (
    <div>
      <CommonHeroSection
        label="Healthcare Transformation"
        title="You Don't Heal Systems by Patching Symptoms"
        description="Healthcare transformation isn't about big leaps overnight. It's about continuous care improvement, smarter systems, and delivering more value with fewer resources. We help you modernize, humanize, and optimize care delivery.
          "
        subDescription="Patient-centered, data-informed, and impact-driven — this is care with intention."
        buttonText="Get Started"
        image={"/assets/healthcare.png"}
      />
      <WhatThisIncludes
        cards={cards}
        leftBgImage="/lineBg.png"
        rightBgImage="/assets/solutions/services5.png" 
      />
      <OurClientHave
        title={"Some of our clients have"}
        items={[
          {
            number: "40%",
            description:
              "Reduced patient wait times by 40% through optimized scheduling",
          },
          {
            number: "Quality",
            description:
              "Improved quality scores and compliance via real-time clinical dashboards",
          },
          {
            number: "Integrated",
            description:
              "Increased coordination between departments with integrated care planning",
          },
        ]}
      />
      <BlogSection />
      <OurProcess />
      <ConsultationForm />
    </div>
  );
}

export default page;
