import { notFound } from "next/navigation";

import { updateHomepageHeroSlideAction } from "@/app/admin/homepage/actions";
import { HomepageHeroSlideForm, type HomepageHeroSlideFormValues } from "@/components/admin/HomepageHeroSlideForm";
import { getHomepageHeroSlideById, homepageHeroSlots } from "@/lib/homepageMedia";

interface EditHomepageHeroSlidePageProps {
  params: {
    id: string;
  };
}

export const dynamic = "force-dynamic";

export default async function EditHomepageHeroSlidePage({ params }: EditHomepageHeroSlidePageProps) {
  const slide = await getHomepageHeroSlideById(params.id);

  if (!slide) {
    notFound();
  }

  const slotConfig = homepageHeroSlots.find((slot) => slot.slot === slide.slot);
  const fallbackSlide = slotConfig?.fallbackSlide;
  const initialValues: HomepageHeroSlideFormValues = {
    title: slide.title,
    altText: slide.altText,
    imageUrl: slide.imageUrl ?? fallbackSlide?.imageSrc ?? "",
    hasUploadedImage: Boolean(slide.imageUrl)
  };

  const action = updateHomepageHeroSlideAction.bind(null, slide.id);

  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[18px] py-[28px]">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serifDisplay text-[30px] font-[900] text-[#24485d]">Edit Homepage Hero Slide</h1>
        <p className="mt-[4px] font-body text-[13px] font-[700] text-[#4d5d63]">Slot: {slotConfig?.slot ?? slide.slot}</p>
        <p className="mt-[5px] font-body text-[13px] font-[700] text-[#4d5d63]">
          TODO: Protect this admin form with authentication before production.
        </p>
        <div className="mt-[24px]">
          <HomepageHeroSlideForm action={action} initialValues={initialValues} submitLabel="Update Hero Slide" />
        </div>
      </div>
    </main>
  );
}
