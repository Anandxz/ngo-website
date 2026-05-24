import { Footer } from "@/components/Footer";
import { HeaderNavbar } from "@/components/HeaderNavbar";
import { PageHero } from "@/components/PageHero";
import { TopContactBar } from "@/components/TopContactBar";

export default function GalleryVideosPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fbf7ec]">
      <TopContactBar />
      <HeaderNavbar />
      <PageHero title="Videos" eyebrow="Gallery" imageSrc="/images/gallery-videos-banner.jpg" />

      <section className="px-[20px] py-[70px]">
        <div className="mx-auto max-w-6xl rounded-[34px] border border-[#e6dfce] bg-white px-[22px] py-[48px] text-center shadow-[0_24px_70px_rgba(19,35,38,0.06)] md:px-[48px]">
          <p className="font-body text-[12px] font-[800] uppercase tracking-[0.24em] text-[#b59a44]">
            Gallery
          </p>
          <h1 className="mt-[10px] font-serifDisplay text-[38px] font-[800] leading-[1.05] tracking-[-0.02em] text-[#123f3d] md:text-[52px]">
            Videos
          </h1>
          <p className="mx-auto mt-[18px] max-w-2xl font-body text-[16px] font-[600] leading-[1.8] text-[#52645f]">
            Video stories and programme films will appear here once they are added to the website.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
