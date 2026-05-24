import Image from "next/image";
import Link from "next/link";
import { Building2, Mail, Phone, Smartphone } from "lucide-react";

interface AccreditationLogo {
  id: string;
  label: string;
  imageSrc: string;
  className: string;
}

interface FooterLink {
  id: string;
  label: string;
  href: string;
}

interface ContactRow {
  id: string;
  text: string;
  href?: string;
  icon: "address" | "mobile" | "phone" | "email";
}

interface SocialLink {
  id: string;
  label: string;
  href: string;
  className: string;
  shortLabel: string;
}

type AccreditationLogoKey = "guidestar" | "credibility" | "darpan";

const accreditationLogos: AccreditationLogo[] = [
  { id: "guidestar", label: "GuideStar India", imageSrc: "", className: "h-[48px] w-[178px]" },
  { id: "credibility", label: "Credibility Alliance", imageSrc: "", className: "h-[56px] w-[190px]" },
  { id: "darpan", label: "NGO Darpan", imageSrc: "", className: "h-[48px] w-[180px]" }
];

const footerLinks: FooterLink[] = [
  { id: "about", label: "About Us", href: "/about" },
  { id: "statutory", label: "Statutory Status", href: "/about/statutory-status" },
  { id: "board", label: "Board of Directors", href: "/about/board-of-directors" },
  { id: "projects", label: "Projects", href: "/projects" },
  { id: "partners", label: "Our Partners", href: "/stakeholders/partners" },
  { id: "reports", label: "Annual Reports", href: "/reports/annual-reports" },
  { id: "gallery", label: "Gallery", href: "/gallery/pictures" }
];

const contactRows: ContactRow[] = [
  { id: "address-line-1", icon: "address", text: "17, Near Masjid," },
  { id: "address-line-2", icon: "address", text: "Chaudhariyana, Satrikh, Nawabganj," },
  { id: "address-line-3", icon: "address", text: "District - Barabanki- 225122, Uttar Pradesh" },
  { id: "mobile", icon: "mobile", text: "+91 97951 70652", href: "tel:+919795170652" },
  { id: "phone", icon: "phone", text: "+91 895 7762 587", href: "tel:+918957762587" },
  { id: "email", icon: "email", text: "dshakdi138@gmail.com", href: "mailto:dshakdi138@gmail.com" }
];

const policyLinks: FooterLink[] = [
  { id: "privacy", label: "Privacy Policy", href: "#" },
  { id: "payment", label: "Payment Terms & Condition", href: "#" },
  { id: "refund", label: "Refund Policy", href: "#" }
];

const socialLinks: SocialLink[] = [
  { id: "facebook", label: "Facebook", href: "#", className: "bg-[#f5f7ff] text-[#4267b2]", shortLabel: "f" },
  { id: "twitter", label: "Twitter", href: "#", className: "bg-[#1da1f2] text-white", shortLabel: "t" },
  { id: "linkedin", label: "LinkedIn", href: "#", className: "bg-[#0a66c2] text-white", shortLabel: "in" },
  { id: "youtube", label: "YouTube", href: "#", className: "bg-[#ff0000] text-white", shortLabel: "yt" }
];

const iconByContactType = {
  address: Building2,
  mobile: Smartphone,
  phone: Phone,
  email: Mail
};

interface FooterProps {
  accreditationLogoSrcs?: Partial<Record<AccreditationLogoKey, string>>;
}

function AccreditationLogoItem({ logo }: { logo: AccreditationLogo }) {
  if (logo.imageSrc) {
    return (
      <Image
        src={logo.imageSrc}
        alt={`${logo.label} accreditation logo`}
        width={210}
        height={70}
        className={`${logo.className} object-contain object-left`}
        loading="lazy"
      />
    );
  }

  return (
    <div className={`${logo.className} flex items-center justify-start font-body text-[20px] font-[800] text-[#d9edf2]`}>
      {logo.label}
    </div>
  );
}

export function Footer({ accreditationLogoSrcs = {} }: FooterProps) {
  const logos = accreditationLogos.map((logo) => ({
    ...logo,
    imageSrc: accreditationLogoSrcs[logo.id as AccreditationLogoKey] ?? logo.imageSrc
  }));

  return (
    <footer className="relative overflow-hidden bg-[#0b2425] px-[20px] pb-[26px] pt-[84px] text-[#d9edf2]">
      <div className="absolute inset-x-0 top-0 h-[1px] bg-[#b59a44]" />
      <div className="absolute left-[-180px] top-[-140px] h-[380px] w-[380px] rounded-full bg-[#2f706d]/30 blur-3xl" />
      <div className="absolute bottom-[-180px] right-[-160px] h-[420px] w-[420px] rounded-full bg-[#b59a44]/10 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="mb-[46px] max-w-2xl">
          <p className="font-body text-[12px] font-[800] uppercase tracking-[0.24em] text-[#b59a44]">Get in touch</p>
          <h2 className="mt-[12px] font-serifDisplay text-[34px] font-[800] leading-[1.12] text-white md:text-[46px]">
            Partner with community-led development.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-[34px] rounded-[34px] border border-white/10 bg-white/[0.04] p-[26px] shadow-[0_24px_70px_rgba(0,0,0,0.22)] backdrop-blur-sm md:grid-cols-[1fr_1fr_1.35fr] md:gap-[44px]">
          <section aria-labelledby="accredited-by-heading">
            <h2 id="accredited-by-heading" className="font-body text-[12px] font-[800] uppercase tracking-[0.18em] text-[#f0d991]">
              Accredited By
            </h2>
            <div className="mt-[22px] flex flex-col gap-[15px]">
              {logos.map((logo) => (
                <AccreditationLogoItem key={logo.id} logo={logo} />
              ))}
            </div>
          </section>

          <section aria-labelledby="important-links-heading">
            <h2 id="important-links-heading" className="font-body text-[12px] font-[800] uppercase tracking-[0.18em] text-[#f0d991]">
              Important Links
            </h2>
            <ul className="mt-[22px] space-y-[10px] font-body text-[14px] font-[700] text-white/74">
              {footerLinks.map((link) => (
                <li key={link.id}>
                  <Link href={link.href} className="transition hover:text-[#f0d991]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="contact-us-heading">
            <h2 id="contact-us-heading" className="font-body text-[12px] font-[800] uppercase tracking-[0.18em] text-[#f0d991]">
              Contact Us
            </h2>
            <div className="mt-[22px] font-body text-[14px] font-[600] leading-[1.6] text-white/76">
              {contactRows.map((row, index) => {
                const Icon = iconByContactType[row.icon];
                const showIcon = index === 1 || row.icon !== "address";
                const content = (
                  <span className="flex min-h-[34px] items-center gap-[12px] border-b border-white/10 py-[6px]">
                    <span className="flex w-[18px] shrink-0 justify-center">
                      {showIcon ? <Icon className="h-[17px] w-[17px] text-[#f0d991]" aria-hidden="true" /> : null}
                    </span>
                    <span>{row.text}</span>
                  </span>
                );

                return row.href ? (
                  <a key={row.id} href={row.href} className="block transition hover:text-[#f0d991]" aria-label={row.text}>
                    {content}
                  </a>
                ) : (
                  <div key={row.id}>{content}</div>
                );
              })}
            </div>
          </section>
        </div>

        <div className="mt-[26px] flex flex-col items-center justify-between gap-[18px] border-t border-white/10 pt-[20px] font-body text-[12px] font-[700] text-white/68 md:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-[14px] gap-y-[8px]">
            <span>© EDT - 2026</span>
            {policyLinks.map((link) => (
              <Link key={link.id} href={link.href} className="border-l border-white/20 pl-[14px] transition hover:text-[#f0d991]">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-[11px]">
            {socialLinks.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                aria-label={link.label}
                className={`flex h-[24px] min-w-[24px] items-center justify-center rounded-full px-[5px] font-body text-[11px] font-[900] leading-none transition hover:-translate-y-[2px] ${link.className}`}
              >
                {link.shortLabel}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
