import { InnerPageLayout } from "@/components/InnerPageLayout";
import { aboutSidebarItems } from "@/data/aboutSidebar";

interface StatutoryRow {
  label: string;
  value?: string;
}

const statutoryRows: StatutoryRow[] = [
  { label: "Society Registration No", value: "536" },
  { label: "", value: "(under society Reg Act)." },
  { label: "FCRA Registration No", value: "031170122" },
  { label: "(renewed in 2021)" },
  { label: "12A  (new)", value: "AAATI1253KE20142" },
  { label: "80G  (new)", value: "AAATI1253KF19977" },
  { label: "TAN No", value: "PTNI00415C" },
  { label: "PAN No", value: "AAATI1253K" },
  { label: "MCA (CSR-1 Reg.)", value: "00000268" },
  { label: "EPF No", value: "BR/PAT/10329" },
  { label: "Professional Tax No", value: "10PTNI00415C" },
  { label: "Accredited with Credibility Alliance", value: "CA/52/2015" },
  { label: "under Desirable Norms" },
  { label: "Accredited with Guide Star", value: "No. 377" },
  { label: "Registered with NITI Aayog,", value: "BR/2017/0168138" },
  { label: "Govt. of India DARPAN Portal" },
  { label: "European Union PAROD no.", value: "IN-2011-BYO-1401849567" }
];

export default function StatutoryStatusPage() {
  return (
    <InnerPageLayout
      bannerTitle="Empowering Communities, Transforming Lives"
      sidebarItems={aboutSidebarItems}
      activeSidebarItem="Statutory Status"
    >
      <article className="max-w-[850px]">
        <p className="font-body text-[12px] font-[800] uppercase tracking-[0.24em] text-[#b59a44]">
          Legal status
        </p>
        <h2 className="mt-[10px] font-serifDisplay text-[36px] font-[800] uppercase leading-[1.08] tracking-[-0.02em] text-[#123f3d] md:text-[48px]">
          STATUTORY STATUS
        </h2>

        <dl className="mt-[30px] grid max-w-[760px] grid-cols-1 overflow-hidden rounded-[24px] border border-[#e2e8df] bg-[#fbf7ec] font-body text-[14px] font-[700] leading-[1.35] text-[#263936] sm:grid-cols-[390px_1fr]">
          {statutoryRows.map((row, index) => (
            <div key={`${row.label}-${index}`} className="contents">
              <dt className="border-b border-[#d7dfd5] px-[20px] py-[10px]">{row.label}</dt>
              <dd className="border-b border-[#d7dfd5] px-[20px] py-[10px] font-[900] text-[#0066c7]">{row.value ?? ""}</dd>
            </div>
          ))}
        </dl>
      </article>
    </InnerPageLayout>
  );
}
