import React from "react";
import BlogDetailClientView from "./BlogDetailClientView";

// 1. Maintain your identical structure interface
interface BlogPost {
  image: string;
  date: string;
  title: string;
  excerpt: string;
  slug: string;
  category: string;
  description: string;
  description2 :string;
}

// 2. Embed your absolute blog source array (Used directly at Build Time)
  const blogPosts: BlogPost[] = [
  {
    image: "/assets/blog-featured.jpg",
    date: "23 May 2026",
    title: "Altibbi Almost Died 3 Times: The Journey to Becoming MENA's Largest Digital Health Platform",
    excerpt: "The incredible evolution of how a digital health startup faced collapse multiple times before scaling across the Middle East and North Africa.",
    slug: "altibbi-journey-mena-digital-health",
    category: "case-study",
    description: "This comprehensive case study breaks down the historical evolution of Altibbi. It details how the founders managed to successfully cross operational chasms, secure vital investment backing, and adapt under regional pressures to transform from a struggling digital portal into the largest health platform in the Middle East and North Africa.",
    description2: "Operating in the MENA landscape presented severe challenges including fragmented regional regulations and varying infrastructural constraints. By remaining resilient through three near-extinction points, the executive team restructured their core scaling model to transition from an informational digital health encyclopedia into an integrated, end-to-end healthcare platform serving millions."
  },
  {
    image: "/assets/log-main.jpg",
    date: "23 May 2026",
    title: "Mistake Analysis: Why Chasing Features Instead of Focus Almost Shuts Down Growth",
    excerpt: "Amassing 250,000 daily users means nothing without a clear monetization structure. Discover why growth without a business model fails.",
    slug: "growth-without-revenue-business-model-mistakes",
    category: "case-study",
    description: "An in-depth analysis analyzing a critical phase in Altibbi's growth cycle: amassing a large audience of a quarter-million daily active users without an established revenue configuration. We explore the dangerous pitfalls of building features over strategic focus and how to fix a broken business model before cash reserves deplete.",
    description2: "Chasing endless features created severe engineering overhead and blurred the company's identity in the market[cite: 9]. The operational reality proved that traffic alone does not guarantee a sustainable enterprise; without aligning product development directly to an explicit monetization loop [cite: 8], the platform incurred massive hosting liabilities that nearly forced total liquidation[cite: 10]."
  },
  {
    image: "/assets/blog-featured.jpg",
    date: "23 May 2026",
    title: "What Actually Worked: Designing Systems for Trust, Telehealth, and Anonymity",
    excerpt: "How tailoring content built deep market trust and introducing seamless anonymous telehealth monetization drove rapid regional adoption.",
    slug: "telehealth-anonymity-content-strategy-conversion",
    category: "case-study",
    description: "A breakdown of the strategic turnarounds that saved Altibbi. Learn how the company established a content matrix to build foundational trust, introduced premium telehealth monetization, and engineered deep privacy and user anonymity frameworks to overcome local cultural barriers and skyrocket conversion rates.",
    description2: "Rather than attempting to aggressively force a shift in consumer behavior, the team optimized system defaults around total client privacy[cite: 16]. Providing authenticated, anonymous access points unlocked a wave of adoption from users who previously avoided virtual consultations due to social stigma, transforming telehealth into a reliable, recurring engine of corporate profit[cite: 15]."
  },
  {
    image: "/assets/log-main.jpg",
    date: "23 May 2026",
    title: "The Strategic Advantage of Sequencing: Focus, Trust, and Scale",
    excerpt: "Most startups fail because they try to skip foundational steps. Learn why mapping your progression via structural sequencing matters.",
    slug: "startup-sequencing-focus-trust-scale",
    category: "case-study",
    description: "Examining the architectural frameworks that drive modern business scaling. This article unpacks the core mechanics of systematic progression—moving cleanly from hyper-focus to market trust, and finally to regional scale—highlighting why skipping critical strategic foundations causes failure in modern setups.",
    description2: "Rushing immediately toward market expansion without verifying foundational user trust introduces fatal structural friction[cite: 20]. True strategic scaling requires an uncompromised commitment to sequencing: first executing extreme hyper-focus on a single problem, using that proof-of-concept to build trusted consumer loops, and then deploying growth capital into scalable adjacent channels[cite: 19]."
  },
];

// 3. This runs on the server at build-time to inform Next.js of every allowable dynamic link index route
export async function generateStaticParams() {
  return blogPosts.map((_, index) => ({
    id: index.toString(),
  }));
}

// 4. Main default layout exporter passing the data array to the client sub-view safely
export default function BlogDetailPage() {
  return <BlogDetailClientView posts={blogPosts} />;
}