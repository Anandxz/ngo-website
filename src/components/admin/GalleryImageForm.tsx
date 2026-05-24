import type { GalleryTopic } from "@prisma/client";
import Image from "next/image";

import { AdminSubmitButton } from "@/components/admin/AdminSubmitButton";

export interface GalleryImageFormValues {
  topicId: string;
  imageUrl: string;
  imagePublicId: string;
  altText: string;
  caption: string;
  order: number;
  active: boolean;
}

interface GalleryImageFormProps {
  action: (formData: FormData) => Promise<void>;
  topics: GalleryTopic[];
  initialValues?: GalleryImageFormValues;
  submitLabel: string;
}

const emptyValues: GalleryImageFormValues = {
  topicId: "",
  imageUrl: "",
  imagePublicId: "",
  altText: "",
  caption: "",
  order: 0,
  active: true
};

const inputClass = "h-[40px] rounded-[4px] border border-[#bfcaca] px-[12px] font-body text-[14px] font-[700] text-black";
const labelClass = "grid gap-[6px] font-serifDisplay text-[14px] font-[900] text-[#24485d]";

export function GalleryImageForm({ action, topics, initialValues, submitLabel }: GalleryImageFormProps) {
  const values = initialValues ?? {
    ...emptyValues,
    topicId: topics[0]?.id ?? ""
  };

  return (
    <form action={action} className="grid grid-cols-1 gap-[14px] rounded-[6px] border border-[#d9d9d9] bg-white p-[18px]">
      <label className={labelClass}>
        Topic
        <select name="topicId" required defaultValue={values.topicId} className={inputClass}>
          {topics.map((topic) => (
            <option key={topic.id} value={topic.id}>
              {topic.title}
            </option>
          ))}
        </select>
      </label>

      <label className={labelClass}>
        Gallery Image
        {values.imageUrl ? (
          <span className="relative mt-[4px] block h-[110px] w-[160px] overflow-hidden rounded-[4px] border border-[#bfcaca] bg-[#f4f7f7]">
            <Image src={values.imageUrl} alt={values.altText || "Current gallery image"} fill sizes="160px" className="object-cover" />
          </span>
        ) : null}
        <input
          name="image"
          type="file"
          accept="image/*"
          className="rounded-[4px] border border-[#bfcaca] px-[12px] py-[9px] font-body text-[14px] font-[700] text-black"
        />
      </label>
      <p className="font-body text-[12px] font-[700] text-[#59676b]">A gallery image is required for new records. Upload a new image only when replacing the current one.</p>

      <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2">
        <label className={labelClass}>
          Alt Text
          <input name="altText" defaultValue={values.altText} className={inputClass} />
        </label>
        <label className={labelClass}>
          Caption
          <input name="caption" defaultValue={values.caption} className={inputClass} />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-[16px] md:grid-cols-[180px_1fr]">
        <label className={labelClass}>
          Display Order
          <input name="order" type="number" defaultValue={values.order} className={inputClass} />
        </label>
        <label className="flex items-end gap-[10px] pb-[9px] font-serifDisplay text-[14px] font-[900] text-[#24485d]">
          <input name="active" type="checkbox" defaultChecked={values.active} className="h-[18px] w-[18px]" />
          Active
        </label>
      </div>

      <AdminSubmitButton label={submitLabel} pendingLabel={submitLabel.toLowerCase().includes("update") ? "Updating..." : "Saving..."} />
    </form>
  );
}
