import { DonorsBanner } from "@/components/DonorsBanner";
import { DonorsPageContent } from "@/components/DonorsPageContent";
import { Footer } from "@/components/Footer";
import { HeaderNavbar } from "@/components/HeaderNavbar";
import { TopContactBar } from "@/components/TopContactBar";
import { getActiveDonors } from "@/lib/donors";

export const revalidate = 300;

export default async function DonorsPage() {
  const donors = await getActiveDonors();

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fbf7ec]">
      <TopContactBar />
      <HeaderNavbar />
      <DonorsBanner />
      <DonorsPageContent donors={donors} />
      <Footer />
    </main>
  );
}
