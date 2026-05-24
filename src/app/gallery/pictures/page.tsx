import { Footer } from "@/components/Footer";
import { GalleryTopicSection } from "@/components/GalleryTopicSection";
import { HeaderNavbar } from "@/components/HeaderNavbar";
import { TopContactBar } from "@/components/TopContactBar";
import { getActiveGalleryTopicsWithImages } from "@/lib/gallery";

export const revalidate = 300;

export default async function GalleryPicturesPage() {
  const topics = await getActiveGalleryTopicsWithImages();

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fbf7ec]">
      <TopContactBar />
      <HeaderNavbar />

      <section className="bg-[#fbf7ec] px-[20px] py-[74px]">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-center font-serifDisplay text-[38px] font-[800] leading-none tracking-[-0.02em] text-[#123f3d] md:text-[52px]">
            Pictures
          </h1>

          <div className="mt-[68px]">
            {topics.length === 0 ? (
              <p className="rounded-[22px] bg-white px-[22px] py-[18px] text-center font-body text-[15px] font-[700] text-[#42575a]">
                No gallery images have been uploaded yet.
              </p>
            ) : (
              topics.map((topic) => <GalleryTopicSection key={topic.id} topic={topic} />)
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
