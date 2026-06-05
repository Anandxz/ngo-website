import { InnerPageLayout } from "@/components/InnerPageLayout";
import { aboutSidebarItems } from "@/data/aboutSidebar";

const aboutParagraphs: string[] = [
  "Empowise Development Trust is a non-profit organization working to create sustainable opportunities for rural communities. We believe that lasting development begins when people have access to knowledge, skills, resources, and equal opportunities.Our work focuses on strengthening livelihoods, supporting agriculture and rural development, promoting education and skill-building, improving health and well-being, and encouraging environmental sustainability. Through community-led initiatives, we aim to empower individuals, families, and local institutions to build a better future.We work with farmers, women, youth, and underserved communities to help them become more self-reliant and resilient. By combining local knowledge with practical solutions, we strive to create meaningful and long-term impact.At Empowise Development Trust, we are committed to inclusion, dignity, transparency, and community participation. Our efforts are guided by the belief that every person deserves the opportunity to grow, contribute, and thrive.",
  "Our Vision:",
  "To build empowered, inclusive, and sustainable communities where every individual has the opportunity to live with dignity, security, and purpose",
  "Our Mission:",
  "   1. Promote sustainable livelihoods and rural development.",
  "   2. Strengthen agriculture and allied sectors through knowledge and innovation",
  "   3. Support education, skill development, and capacity building.",
  "   4. Improve access to health, nutrition, and community well-being.",
  "   5. Encourage environmental conservation and climate-resilient practices.",
  "   6. Empower women, youth, and marginalized communities through collective action",
  "Our Values",
  "   1. Community First - We believe that communities are at the center of sustainable change.",
  "   2. Integrity - We work with honesty, accountability, and transparency in all our actions.",
  "   3. Inclusion - We respect and serve people without discrimination of caste, religion, gender, or background.",
  "   4. Empowerment - We focus on building people's capacities so they can create opportunities for themselves and their families.Sustainability.",

];

export default function AboutPage() {
  return (
    <InnerPageLayout
      bannerTitle="Empowering Communities, Transforming Lives"
      sidebarItems={aboutSidebarItems}
      activeSidebarItem="About Us"
    >
      <article className="max-w-[850px]">
        <p className="font-body text-[12px] font-[800] uppercase tracking-[0.24em] text-[#b59a44]">
          About the organisation
        </p>
        <h2 className="mt-[10px] font-serifDisplay text-[38px] font-[800] leading-[1.05] tracking-[-0.02em] text-[#123f3d] md:text-[52px]">
          About IDF
        </h2>
        <div className="mt-[24px] space-y-[22px] text-justify font-body text-[16px] font-[600] leading-[1.9] text-[#263936]">
          {aboutParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </InnerPageLayout>
  );
}
