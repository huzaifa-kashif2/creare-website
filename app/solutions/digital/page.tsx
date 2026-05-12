import ConsultationForm from "@/components/consultationForm";
import React from "react";
import OurProcess from "@/app/capabilities/our-process";
import BlogSection from "@/components/blog-section";
import { OurClientHave } from "@/components/v2/ourclienthave";
import CommonHeroSection from "@/components/hero-section";
import WhatThisIncludes from "@/components/whats-included";

const cards = [
  {
    title: "Market Landscape Analysis & Competitive Positioning",
    description:
      "Identify white space, strengths, and disruptors in your ecosystem.",
  },
  {
    title: "Business Model Architecture",
    description: "Structure for profit, scalability, and resilience.",
  },
  {
    title: "Go-To-Market Strategy & Roadmap",
    description: "Launch and expand with direction, speed, and purpose.",
  },
  {
    title: "Revenue Planning & Monetization Strategies",
    description:
      "Move beyond 'more sales' to sustainable, predictable income streams.",
  },
  {
    title: "Founder & C-Suite Advisory",
    description:
      "Thought partners who challenge, sharpen, and accelerate your vision.",
  },
];
const page = () => {
  return (
    <div>
      <CommonHeroSection
        label="STRATEGY & BUSINESS CONSULTING"
        title="Strategy Built for Impact"
        description="We help you ask sharper questions, connect the dots others miss, and build strategies that aren’t just smart on paper—they move the needle. Whether you're redefining your value proposition, planning market entry, or realigning your revenue model, we design strategies with precision, speed, and context."
        subDescription="No fluff. No generic frameworks. Just clarity and conviction built to scale"
        buttonText="Get Started"
        image={"/assets/Container.png"}
      />
      <WhatThisIncludes
        cards={cards}
        rightBgImage="/assets/solutions/services6.png" 
        leftBgImage="/lineBg.png"
      />
      <OurClientHave
        title={"Some of our clients have"}
        items={[
          {
            number: "2x",
            description: "Doubled revenue through revamped monetization models",
          },
          {
            number: "06",
            description: "Entered new markets with a 6-month head start",
          },
          {
            number: "100%",
            description:
              "Restructured for scale with leaner ops and stronger value props",
          },
        ]}
      />

      <BlogSection />
      <OurProcess />
      <ConsultationForm />
    </div>
  );
};

export default page;
