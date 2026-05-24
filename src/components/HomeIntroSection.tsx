import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const principles = [
  "Community institutions",
  "Women-led empowerment",
  "Government convergence"
];

export function HomeIntroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#fbf7ec] px-[20px] py-[86px]">
      <div className="absolute left-[-120px] top-[-90px] h-[300px] w-[300px] rounded-full bg-[#dce9de] blur-3xl" />
      <div className="absolute bottom-[-160px] right-[-120px] h-[360px] w-[360px] rounded-full bg-[#d9edf2] blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 gap-[42px] lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="rounded-[34px] border border-[#e3dfcf] bg-white/72 p-[28px] shadow-[0_24px_70px_rgba(19,35,38,0.08)] backdrop-blur-sm">
          <p className="font-body text-[12px] font-[800] uppercase tracking-[0.24em] text-[#b59a44]">Who we are</p>
          <h2 className="mt-[14px] font-serifDisplay text-[38px] font-[800] leading-[1.08] tracking-[-0.03em] text-[#123f3d] md:text-[52px]">
            Empowering Communities, Transforming Lives
          </h2>
          <p className="mt-[18px] font-body text-[16px] font-[600] leading-[1.85] text-[#42575a]">
            A community-first development organization working with marginalized groups to build dignity, resilience,
            and opportunity.
          </p>
        </div>

        <div className="font-body text-[#132326]">
          <h3 className="font-serifDisplay text-[25px] font-[800] leading-[1.25] text-[#2f706d] md:text-[31px]">
            Integrated Development Foundation
          </h3>

          <div className="mt-[22px] space-y-[18px] text-[16px] font-[500] leading-[1.85] md:text-[17px]">
            <p>
              Founded in 1993 by a group of young development professionals, Integrated Development Foundation (IDF) is
              advocating for social change impetus to transform and empower marginalized social groups. It has been
              working for nearly 27 years to raise aspirations and improve everyday life for the most underprivileged and
              excluded section of the society.
            </p>
            <p>
              The organization aims to create sustainable rural development which is guided by three operating
              principles: strengthening community institutions by fostering community-based leadership; capacity building
              and collaboration with the government functionaries; and leveraging women&apos;s empowerment on social,
              political and economic indicators
            </p>
          </div>

          <div className="mt-[26px] grid grid-cols-1 gap-[12px] sm:grid-cols-3">
            {principles.map((principle) => (
              <div key={principle} className="flex items-center gap-[9px] rounded-[18px] bg-white px-[14px] py-[12px] shadow-[0_14px_34px_rgba(19,35,38,0.06)]">
                <CheckCircle2 className="h-[18px] w-[18px] shrink-0 text-[#b59a44]" aria-hidden="true" />
                <span className="text-[12px] font-[800] leading-[1.25] text-[#123f3d]">{principle}</span>
              </div>
            ))}
          </div>

          <Link
            href="/about"
            className="mt-[30px] inline-flex items-center gap-[10px] rounded-full bg-[#123f3d] px-[24px] py-[13px] font-body text-[14px] font-[800] text-white shadow-[0_16px_34px_rgba(18,63,61,0.18)] transition hover:-translate-y-[2px] hover:bg-[#2f706d]"
          >
            Read More
            <ArrowRight className="h-[17px] w-[17px]" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
