import { Footer } from "@/components/Footer";
import { HeaderNavbar } from "@/components/HeaderNavbar";
import { NewsClipsPageContent } from "@/components/NewsClipsPageContent";
import { TopContactBar } from "@/components/TopContactBar";
import { getActiveNewsClips } from "@/lib/newsClips";

export const revalidate = 300;

export default async function NewsClipsPage() {
  const newsClips = await getActiveNewsClips();

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fbf7ec]">
      <TopContactBar />
      <HeaderNavbar />
      <NewsClipsPageContent newsClips={newsClips} />
      <Footer />
    </main>
  );
}
