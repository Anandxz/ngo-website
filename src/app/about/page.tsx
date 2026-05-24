import { InnerPageLayout } from "@/components/InnerPageLayout";
import { aboutSidebarItems } from "@/data/aboutSidebar";

const aboutParagraphs: string[] = [
  "Integrated Development Foundation (IDF) is a social development organisation working tirelessly to raise aspirations and improve quality of life for excluded rural populations and communities across Bihar & Jharkhand. Founded in 1993 by a band of seasoned social development professionals, IDF has travelled a long way through diverse strategies to strenuously take forward its mission in real spirit implementing various community-based projects at grass-root level. It has been pioneer in community level process and capacity enhancement.",
  "The organisation envisions to build an egalitarian society in which all community members can realize their right to a life of quality and dignity. It has Mission to ensure better health, security, and well-being for the poorest and most deprived members of rural communities. Our long-term goal is to develop project models that are sustainable and can be replicated by government agencies state-wide and IDF has created landmark by a major health education initiative on kala azar (Visceral Leishmaniasis) for the government of Bihar. It has implemented the flagship intervention of educating adolescent girls on Menstrual Health Management, facilitated Clean water and sanitation to large number of rural families, facilitated Socio-emotional resilience for girls and ensured Child-Centred community development in villages.",
  "The organisation is guided by three operating principles: building local capacity, strengthening community institutions, creating sustainable rural development through convergence and leveraging resources. IDF enjoys the privilege of getting support by UN agencies, National and International funders, Leading Corporate houses under CSR and state governments. IDF is also the lead member of several state and regional NGO networks."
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
