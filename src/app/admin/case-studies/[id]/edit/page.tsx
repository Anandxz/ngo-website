import { notFound } from "next/navigation";

import { updateCaseStudyAction } from "@/app/admin/case-studies/actions";
import { CaseStudyForm, type CaseStudyFormValues } from "@/components/admin/CaseStudyForm";
import { getCaseStudyById } from "@/lib/caseStudies";

interface EditCaseStudyPageProps {
  params: {
    id: string;
  };
}

export const dynamic = "force-dynamic";

export default async function EditCaseStudyPage({ params }: EditCaseStudyPageProps) {
  const caseStudy = await getCaseStudyById(params.id);

  if (!caseStudy) {
    notFound();
  }

  const initialValues: CaseStudyFormValues = {
    title: caseStudy.title,
    slug: caseStudy.slug,
    excerpt: caseStudy.excerpt ?? "",
    content: caseStudy.content,
    featuredImageUrl: caseStudy.featuredImageUrl ?? "",
    featuredImagePublicId: caseStudy.featuredImagePublicId ?? "",
    bannerImageUrl: caseStudy.bannerImageUrl ?? "",
    bannerImagePublicId: caseStudy.bannerImagePublicId ?? "",
    category: caseStudy.category ?? "",
    personName: caseStudy.personName ?? "",
    location: caseStudy.location ?? "",
    order: caseStudy.order,
    active: caseStudy.active
  };
  const action = updateCaseStudyAction.bind(null, caseStudy.id);

  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[18px] py-[28px]">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serifDisplay text-[30px] font-[900] text-[#24485d]">Edit Case Study</h1>
        <p className="mt-[5px] font-body text-[13px] font-[700] text-[#4d5d63]">
          TODO: Protect this admin form with authentication before production.
        </p>
        <div className="mt-[24px]">
          <CaseStudyForm action={action} initialValues={initialValues} submitLabel="Update Case Study" />
        </div>
      </div>
    </main>
  );
}
