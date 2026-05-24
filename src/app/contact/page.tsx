import { Building2, Mail, Phone, Smartphone } from "lucide-react";

import { Footer } from "@/components/Footer";
import { HeaderNavbar } from "@/components/HeaderNavbar";
import { PageHero } from "@/components/PageHero";
import { TopContactBar } from "@/components/TopContactBar";

const contactDetails = [
  {
    icon: Building2,
    label: "Head Office",
    value: "17, Near Masjid, Chaudhariyana, Satrikh, Nawabganj, District - Barabanki- 225122, Uttar Pradesh"
  },
  { icon: Smartphone, label: "Mobile", value: "+91 97951 70652", href: "tel:+919795170652" },
  { icon: Phone, label: "Phone", value: "+91 895 7762 587", href: "tel:+918957762587" },
  { icon: Mail, label: "Email", value: "dshakdi138@gmail.com", href: "mailto:dshakdi138@gmail.com" }
];

export default function ContactPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fbf7ec]">
      <TopContactBar />
      <HeaderNavbar />
      <PageHero title="Contact" eyebrow="Get in touch" imageSrc="/images/contact-banner.jpg" />

      <section className="px-[20px] py-[70px]">
        <div className="mx-auto grid max-w-6xl gap-[28px] lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[34px] border border-[#e6dfce] bg-white p-[30px] shadow-[0_24px_70px_rgba(19,35,38,0.06)] md:p-[42px]">
            <p className="font-body text-[12px] font-[800] uppercase tracking-[0.24em] text-[#b59a44]">
              Contact us
            </p>
            <h1 className="mt-[10px] font-serifDisplay text-[38px] font-[800] leading-[1.08] tracking-[-0.02em] text-[#123f3d] md:text-[52px]">
              Let us build community impact together.
            </h1>
            <p className="mt-[18px] font-body text-[16px] font-[600] leading-[1.85] text-[#52645f]">
              Reach the team for partnerships, programme enquiries, reports, and institutional collaboration.
            </p>
          </div>

          <div className="rounded-[34px] border border-[#e6dfce] bg-white p-[24px] shadow-[0_24px_70px_rgba(19,35,38,0.06)] md:p-[34px]">
            <div className="space-y-[14px]">
              {contactDetails.map((item) => {
                const Icon = item.icon;
                const content = (
                  <div className="flex gap-[16px] rounded-[24px] border border-[#e2e8df] bg-[#fbf7ec] p-[18px] transition hover:border-[#b59a44]/60">
                    <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-[#123f3d] text-[#f0d991]">
                      <Icon className="h-[19px] w-[19px]" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-body text-[12px] font-[800] uppercase tracking-[0.14em] text-[#80908b]">
                        {item.label}
                      </span>
                      <span className="mt-[4px] block font-body text-[15px] font-[800] leading-[1.55] text-[#123f3d]">
                        {item.value}
                      </span>
                    </span>
                  </div>
                );

                return item.href ? (
                  <a key={item.label} href={item.href} className="block" aria-label={item.value}>
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
