import Image from "next/image";
import { notFound } from "next/navigation";

import {
  createGalleryImageAction,
  deleteGalleryImageAction,
  updateGalleryImageAction,
  updateGalleryTopicAction
} from "@/app/admin/gallery/actions";
import { AdminDeleteButton } from "@/components/admin/AdminDeleteButton";
import { AdminStatusToast } from "@/components/admin/AdminStatusToast";
import { GalleryImageForm, type GalleryImageFormValues } from "@/components/admin/GalleryImageForm";
import { GalleryTopicForm, type GalleryTopicFormValues } from "@/components/admin/GalleryTopicForm";
import { getAllGalleryTopics, getGalleryTopicById } from "@/lib/gallery";

interface EditGalleryTopicPageProps {
  params: {
    id: string;
  };
  searchParams?: {
    status?: string;
  };
}

export const dynamic = "force-dynamic";

export default async function EditGalleryTopicPage({ params, searchParams }: EditGalleryTopicPageProps) {
  const [topic, allTopics] = await Promise.all([getGalleryTopicById(params.id), getAllGalleryTopics()]);

  if (!topic) {
    notFound();
  }

  const topicValues: GalleryTopicFormValues = {
    title: topic.title,
    slug: topic.slug,
    order: topic.order,
    active: topic.active
  };
  const topicAction = updateGalleryTopicAction.bind(null, topic.id);
  const topicOptions = allTopics.map(({ images, ...topicOption }) => topicOption);

  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[18px] py-[28px]">
      <AdminStatusToast status={searchParams?.status} />
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serifDisplay text-[30px] font-[900] text-[#24485d]">Edit Gallery Topic</h1>
        <p className="mt-[5px] font-body text-[13px] font-[700] text-[#4d5d63]">
          TODO: Protect this admin form with authentication before production.
        </p>

        <div className="mt-[24px]">
          <GalleryTopicForm action={topicAction} initialValues={topicValues} submitLabel="Update Topic" />
        </div>

        <section className="mt-[34px]">
          <h2 className="font-serifDisplay text-[24px] font-[900] text-[#24485d]">Add Image</h2>
          <div className="mt-[14px]">
            <GalleryImageForm
              action={createGalleryImageAction}
              topics={topicOptions}
              initialValues={{
                topicId: topic.id,
                imageUrl: "",
                imagePublicId: "",
                altText: "",
                caption: "",
                order: topic.images.length + 1,
                active: true
              }}
              submitLabel="Add Image"
            />
          </div>
        </section>

        <section className="mt-[34px]">
          <h2 className="font-serifDisplay text-[24px] font-[900] text-[#24485d]">Manage Images</h2>
          <div className="mt-[14px] grid grid-cols-1 gap-[18px]">
            {topic.images.map((image) => {
              const values: GalleryImageFormValues = {
                topicId: image.topicId,
                imageUrl: image.imageUrl,
                imagePublicId: image.imagePublicId ?? "",
                altText: image.altText ?? "",
                caption: image.caption ?? "",
                order: image.order,
                active: image.active
              };
              const imageAction = updateGalleryImageAction.bind(null, image.id);

              return (
                <div key={image.id} className="grid grid-cols-1 gap-[16px] rounded-[6px] border border-[#d9d9d9] bg-white p-[16px] lg:grid-cols-[180px_1fr]">
                  <div>
                    <div className="relative h-[130px] w-[170px] overflow-hidden rounded-[6px] border border-[#d9d9d9] bg-[#edf3f3]">
                      <Image src={image.imageUrl} alt={image.altText || topic.title} fill sizes="170px" className="object-cover" />
                    </div>
                    <form action={deleteGalleryImageAction} className="mt-[10px]">
                      <input type="hidden" name="id" value={image.id} />
                      <input type="hidden" name="topicId" value={topic.id} />
                      <AdminDeleteButton label="Delete Image" />
                    </form>
                  </div>
                  <GalleryImageForm action={imageAction} topics={topicOptions} initialValues={values} submitLabel="Update Image" />
                </div>
              );
            })}
            {topic.images.length === 0 ? (
              <p className="rounded-[6px] bg-white p-[18px] font-body text-[14px] font-[700] text-black">
                No images in this topic yet.
              </p>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  );
}
