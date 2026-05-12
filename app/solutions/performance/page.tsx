import CommonHeroSection from "@/components/hero-section";
import WhatThisIncludes from "@/components/whats-included";
import { OurClientHave } from "@/components/v2/ourclienthave";
import BlogSection from "@/components/blog-section";
import ConsultationForm from "@/components/consultationForm";
import OurProcess from "@/app/capabilities/our-process";

const cards = [
  {
    title: "Process Mapping & Bottleneck Analysis",
    description: "Find what’s slowing you down and fix it with clarity.",
  },
  {
    title: "Lean Operations Design",
    description:
      " Build efficient systems that cut waste, boost speed, and raise quality.",
  },
  {
    title: "Performance Metrics & KPIs",
    description: "Establish real-time tracking of what matters most.",
  },
  {
    title: "Agile Team Structures & Governance",
    description: "Reorganize for faster execution and clearer ownership.",
  },
  {
    title: "Cost Optimization & Resource Planning",
    description: "Spend better, not just less.",
  },
];
function page() {
  return (
    <div>
      <CommonHeroSection
        label="Operational Excellence"
        title="Performance with Purpose"
        description="You don't scale chaos — you fix it. Operational excellence isn't about perfection. It's about continuous improvement, smarter systems, and doing more with less. We help you streamline, simplify, and succeed."
        subDescription="Lean, agile, and insight-driven — this is performance with purpose."
        buttonText="Get Started"
        image={"/assets/performance.png"}
      />
      <WhatThisIncludes
        cards={cards}
        leftBgImage="/lineBg.png"
        rightBgImage="/assets/solutions/services2.png"
      />

      <OurClientHave
        title={"Some of our clients have"}
        items={[
          {
            number: "20%",
            description: "Reduced operational costs by 20% without layoffs",
          },
          {
            number: "35%",
            description: "Cut process time by 35% in key departments",
          },
          {
            number: "100%",
            description:
              "Increased cross-team collaboration and accountability through agile governance",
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
