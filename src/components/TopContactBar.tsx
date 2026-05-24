import { CreditCard, Mail, Phone, Smartphone } from "lucide-react";

import { headerNavigation, type ContactItem } from "@/data/navigation";

const iconByContactType: Record<ContactItem["type"], React.ComponentType<{ className?: string }>> = {
  phone: Phone,
  mobile: Smartphone,
  email: Mail
};

export function TopContactBar() {
  return (
    <section className="w-full bg-[linear-gradient(90deg,#0b2425_0%,#123f3d_52%,#0b2425_100%)] text-white" aria-label="Contact information">
      <div className="mx-auto flex min-h-[44px] w-full max-w-[1480px] flex-col items-center justify-between gap-[9px] px-[18px] py-[8px] font-body text-[12px] font-[700] leading-none md:flex-row md:px-[32px] lg:px-[44px]">
        <div className="flex flex-wrap items-center justify-center gap-x-[20px] gap-y-[8px] md:justify-start">
          {headerNavigation.contactItems.map((item) => {
            const Icon = iconByContactType[item.type];

            return (
              <a
                key={item.id}
                href={item.href}
                className="group flex items-center gap-[8px] whitespace-nowrap text-white/88 transition-colors duration-200 hover:text-[#f0d991]"
                aria-label={item.label}
              >
                <Icon className="h-[15px] w-[15px] stroke-[2.5] text-[#f0d991] transition-transform duration-200 group-hover:scale-[1.12]" aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>

        <div className="flex w-full flex-wrap items-center justify-center gap-[12px] md:w-auto md:gap-[24px]">
          {headerNavigation.topBarActions.map((action) => (
            <a
              key={action.id}
              href={action.href}
              className="flex h-[28px] min-w-[96px] items-center justify-center gap-[7px] rounded-full border border-white/20 bg-[#b59a44] px-[17px] text-center text-[12px] font-[800] text-white shadow-[0_8px_18px_rgba(0,0,0,0.16)] transition duration-200 hover:-translate-y-[1px] hover:bg-[#c5aa58] sm:min-w-[142px]"
              aria-label={action.label}
            >
              <span>{action.label}</span>
              {action.icon === "donate" ? (
                <CreditCard className="h-[17px] w-[17px]" aria-hidden="true" />
              ) : null}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
