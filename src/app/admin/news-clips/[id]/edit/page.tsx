import { notFound } from "next/navigation";

import { updateNewsClipAction } from "@/app/admin/news-clips/actions";
import { NewsClipForm, type NewsClipFormValues } from "@/components/admin/NewsClipForm";
import { getNewsClipById } from "@/lib/newsClips";

interface EditNewsClipPageProps {
  params: {
    id: string;
  };
}

export const dynamic = "force-dynamic";

function toDateInputValue(date: Date | null) {
  if (!date) {
    return "";
  }
  return date.toISOString().slice(0, 10);
}

export default async function EditNewsClipPage({ params }: EditNewsClipPageProps) {
  const newsClip = await getNewsClipById(params.id);

  if (!newsClip) {
    notFound();
  }

  const initialValues: NewsClipFormValues = {
    title: newsClip.title ?? "",
    slug: newsClip.slug,
    imageUrl: newsClip.imageUrl,
    imagePublicId: newsClip.imagePublicId ?? "",
    caption: newsClip.caption ?? "",
    newspaperName: newsClip.newspaperName ?? "",
    publishedDate: toDateInputValue(newsClip.publishedDate),
    order: newsClip.order,
    active: newsClip.active
  };
  const action = updateNewsClipAction.bind(null, newsClip.id);

  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[18px] py-[28px]">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serifDisplay text-[30px] font-[900] text-[#24485d]">Edit News Clip</h1>
        <p className="mt-[5px] font-body text-[13px] font-[700] text-[#4d5d63]">
          TODO: Protect this admin form with authentication before production.
        </p>
        <div className="mt-[24px]">
          <NewsClipForm action={action} initialValues={initialValues} submitLabel="Update News Clip" />
        </div>
      </div>
    </main>
  );
}
