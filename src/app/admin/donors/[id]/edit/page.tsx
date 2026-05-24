import { notFound } from "next/navigation";

import { updateDonorAction } from "@/app/admin/donors/actions";
import { DonorForm, type DonorFormValues } from "@/components/admin/DonorForm";
import { getDonorById } from "@/lib/donors";

interface EditDonorPageProps {
  params: {
    id: string;
  };
}

export const dynamic = "force-dynamic";

export default async function EditDonorPage({ params }: EditDonorPageProps) {
  const donor = await getDonorById(params.id);

  if (!donor) {
    notFound();
  }

  const initialValues: DonorFormValues = {
    name: donor.name,
    slug: donor.slug,
    category: donor.category,
    order: donor.order,
    active: donor.active
  };

  const action = updateDonorAction.bind(null, donor.id);

  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[18px] py-[28px]">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serifDisplay text-[30px] font-[900] text-[#24485d]">Edit Donor</h1>
        <p className="mt-[5px] font-body text-[13px] font-[700] text-[#4d5d63]">
          TODO: Protect this admin form with authentication before production.
        </p>
        <div className="mt-[24px]">
          <DonorForm action={action} initialValues={initialValues} submitLabel="Update Donor" />
        </div>
      </div>
    </main>
  );
}
