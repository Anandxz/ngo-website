import { notFound } from "next/navigation";

import { updatePartnerAction } from "@/app/admin/partners/actions";
import { PartnerForm, type PartnerFormValues } from "@/components/admin/PartnerForm";
import { getPartnerById } from "@/lib/partners";

interface EditPartnerPageProps {
  params: {
    id: string;
  };
}

export const dynamic = "force-dynamic";

export default async function EditPartnerPage({ params }: EditPartnerPageProps) {
  const partner = await getPartnerById(params.id);

  if (!partner) {
    notFound();
  }

  const initialValues: PartnerFormValues = {
    name: partner.name,
    slug: partner.slug,
    category: partner.category,
    logoUrl: partner.logoUrl ?? "",
    logoPublicId: partner.logoPublicId ?? "",
    websiteUrl: partner.websiteUrl ?? "",
    order: partner.order,
    active: partner.active
  };

  const action = updatePartnerAction.bind(null, partner.id);

  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[18px] py-[28px]">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serifDisplay text-[30px] font-[900] text-[#24485d]">Edit Partner</h1>
        <p className="mt-[5px] font-body text-[13px] font-[700] text-[#4d5d63]">
          TODO: Protect this admin form with authentication before production.
        </p>
        <div className="mt-[24px]">
          <PartnerForm action={action} initialValues={initialValues} submitLabel="Update Partner" />
        </div>
      </div>
    </main>
  );
}
