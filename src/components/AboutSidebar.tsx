import Link from "next/link";
import { ChevronDown } from "lucide-react";

export interface SidebarItem {
  id: string;
  label: string;
  href: string;
  hasDropdown?: boolean;
}

interface AboutSidebarProps {
  items: SidebarItem[];
  activeItemLabel: string;
}

export function AboutSidebar({ items, activeItemLabel }: AboutSidebarProps) {
  return (
    <aside className="w-full lg:w-[272px] lg:shrink-0">
      <div className="sticky top-[96px] rounded-[28px] border border-[#dce7df] bg-white p-[10px] shadow-[0_22px_60px_rgba(19,35,38,0.08)]">
      <nav aria-label="About section navigation">
        <ul className="flex flex-col gap-[4px]">
          {items.map((item) => {
            const isActive = item.label === activeItemLabel;

            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className={`flex min-h-[44px] items-center justify-between rounded-[18px] px-[16px] font-body text-[14px] font-[800] leading-none transition ${
                    isActive ? "bg-[#123f3d] text-white shadow-[0_12px_26px_rgba(18,63,61,0.22)]" : "text-[#365054] hover:bg-[#f1f6f1] hover:text-[#2f706d]"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.hasDropdown ? <ChevronDown className="h-[13px] w-[13px] stroke-[3]" aria-hidden="true" /> : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      </div>
    </aside>
  );
}
