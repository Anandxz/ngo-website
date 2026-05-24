import { notFound } from "next/navigation";

import { updateHomepageMediaAction } from "@/app/admin/homepage/actions";
import { HomepageMediaForm, type HomepageMediaFormValues } from "@/components/admin/HomepageMediaForm";
import { getHomepageMediaById } from "@/lib/homepageMedia";

interface EditHomepageMediaPageProps {
  params: {
    id: string;
  };
}

export const dynamic = "force-dynamic";

export default async function EditHomepageMediaPage({ params }: EditHomepageMediaPageProps) {
  const media = await getHomepageMediaById(params.id);

  if (!media) {
    notFound();
  }

  const initialValues: HomepageMediaFormValues = {
    label: media.label,
    slot: media.slot,
    imageUrl: media.imageUrl ?? "",
    altText: media.altText ?? "",
    active: media.active
  };

  const action = updateHomepageMediaAction.bind(null, media.id);

  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[18px] py-[28px]">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serifDisplay text-[30px] font-[900] text-[#24485d]">Edit Homepage Image</h1>
        <p className="mt-[5px] font-body text-[13px] font-[700] text-[#4d5d63]">
          TODO: Protect this admin form with authentication before production.
        </p>
        <div className="mt-[24px]">
          <HomepageMediaForm action={action} initialValues={initialValues} />
        </div>
      </div>
    </main>
  );
}
