import { Footer } from "@/components/Footer";
import { HeaderNavbar } from "@/components/HeaderNavbar";
import { NetworkPartnershipBanner } from "@/components/NetworkPartnershipBanner";
import { NetworkPartnershipContent } from "@/components/NetworkPartnershipContent";
import { TopContactBar } from "@/components/TopContactBar";

export default function NetworkAndPartnershipPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fbf7ec]">
      <TopContactBar />
      <HeaderNavbar />
      <NetworkPartnershipBanner />
      <NetworkPartnershipContent />
      <Footer />
    </main>
  );
}
