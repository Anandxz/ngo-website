import { StakeholdersSidebar } from "@/components/StakeholdersSidebar";

const networkParagraphs: string[] = [
  "IDF believes to work in collaboration and has developed and lead networks to broaden the scale and amplify the effects of thematic interventions. Organisation has been instrumental in formalizing different Networks at State and National levels. It participates in networks with other organizations which have alignment with our mission to ensure better health, security, and well-being for the poorest and most deprived members of rural communities.",
  "IDF is a members of National level network of Voluntary Development organisation, Voluntary Action Network India (VANI). VANI was set up with the mission to promote voluntarism, create space for the sector by fostering value based voluntary action. VANI's interventions are focused to strengthen the external and internal enabling environment. It works with the government, private sector, bilateral, multilaterals and other stakeholders. IDF has been on its Executive Committee for two terms and has been part of promoting accountability, transparency and building resilience.",
  "IDF is a core member of the Grant Aid Committee for the Government of Bihar, formed under the chairmanship of Development Commissioner Bihar Gov. and Sector heads are members of the core committee.",
  "The Reproductive Health Leadership Network is a group of leaders from different parts of the state who have made a significant contribution in the field of reproductive and child health. They were selected by the Leadership Development for Mobilizing Reproductive Health (LDM) program of the Institute of International Education for intensive training programs throughout the world to increase their understanding of the sociopolitical and cultural contexts in which they operate, enhance their leadership capabilities, and increase their capacity to address issues relating to population and reproductive health. The goal of LDM is to build a cadre of leaders who can improve the health and lives of women and families in India. Its 165 fellows, the majority of them based in Bihar and Jharkhand, hail from a wide range of organizations and sectors. The Reproductive Health Leadership Network boasts an active e-network, as well as thematic working groups in which fellows actively promote reproductive health issues specific to their regions.",
  "The Bihar Voluntary Health Association (BVHA) is a network of organizations working to achieve good health for all members of society. Among its various activities, BVHA collects baseline data; organizes trainings, workshops and seminars; and liaises with government officials. BVHA comprises more than 100 member organizations throughout Bihar and an additional 275 affiliated organizations. IDF is an active member of this network and contributes to its collective health and development initiatives."
];

export function NetworkPartnershipContent() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-[30px] px-[20px] py-[56px] lg:flex-row">
      <StakeholdersSidebar activeItemLabel="Network and Partnership" />
      <div className="flex-1 rounded-[34px] border border-[#e6dfce] bg-white px-[22px] pb-[70px] pt-[42px] shadow-[0_24px_70px_rgba(19,35,38,0.06)] lg:px-[44px]">
        <article className="max-w-[980px]">
          <p className="font-body text-[12px] font-[800] uppercase tracking-[0.24em] text-[#b59a44]">
            Stakeholder networks
          </p>
          <h2 className="mt-[10px] font-serifDisplay text-[36px] font-[800] leading-[1.05] tracking-[-0.02em] text-[#123f3d] md:text-[48px]">
            Network and Partnership
          </h2>
          <div className="mt-[24px] space-y-[20px] text-justify font-body text-[16px] font-[600] leading-[1.85] text-[#263936]">
            {networkParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
