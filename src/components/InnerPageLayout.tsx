import type { ReactNode } from "react";

import { Footer } from "@/components/Footer";
import { HeaderNavbar } from "@/components/HeaderNavbar";
import { TopContactBar } from "@/components/TopContactBar";
import { AboutSidebar, type SidebarItem } from "@/components/AboutSidebar";

interface InnerPageLayoutProps {
  bannerTitle: string;
  sidebarItems: SidebarItem[];
  activeSidebarItem: string;
  children: ReactNode;
}

export function InnerPageLayout({
  bannerTitle,
  sidebarItems,
  activeSidebarItem,
  children
}: InnerPageLayoutProps) {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fbf7ec]">
      <TopContactBar />
      <HeaderNavbar />

      <section className="relative overflow-hidden bg-[#123f3d] px-[20px] py-[54px]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_40%,rgba(217,237,242,0.2),transparent_30%),radial-gradient(circle_at_84%_30%,rgba(181,154,68,0.22),transparent_32%)]" />
        <h1 className="relative z-10 mx-auto max-w-5xl text-center font-serifDisplay text-[32px] font-[800] leading-[1.15] tracking-[-0.02em] text-white md:text-[50px]">
          {bannerTitle}
        </h1>
      </section>

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-[30px] px-[20px] py-[54px] lg:min-h-[538px] lg:flex-row">
        <AboutSidebar items={sidebarItems} activeItemLabel={activeSidebarItem} />
        <div className="flex-1 rounded-[34px] border border-[#e6dfce] bg-white px-[22px] py-[30px] shadow-[0_24px_70px_rgba(19,35,38,0.06)] lg:px-[42px] lg:py-[42px]">
          {children}
        </div>
      </section>

      <Footer />
    </main>
  );
}
