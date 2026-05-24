"use client";

import Link from "next/link";
import { useState } from "react";

import { AdminSubmitButton } from "@/components/admin/AdminSubmitButton";
import { slugify } from "@/lib/slug";

export interface GalleryTopicFormValues {
  title: string;
  slug: string;
  order: number;
  active: boolean;
}

interface GalleryTopicFormProps {
  action: (formData: FormData) => Promise<void>;
  initialValues?: GalleryTopicFormValues;
  submitLabel: string;
}

const emptyValues: GalleryTopicFormValues = {
  title: "",
  slug: "",
  order: 0,
  active: true
};

const inputClass = "h-[40px] rounded-[4px] border border-[#bfcaca] px-[12px] font-body text-[14px] font-[700] text-black";
const labelClass = "grid gap-[6px] font-serifDisplay text-[14px] font-[900] text-[#24485d]";

export function GalleryTopicForm({ action, initialValues, submitLabel }: GalleryTopicFormProps) {
  const values = initialValues ?? emptyValues;
  const [title, setTitle] = useState(values.title);
  const [slug, setSlug] = useState(values.slug);
  const [slugTouched, setSlugTouched] = useState(Boolean(values.slug));

  return (
    <form action={action} className="grid max-w-3xl grid-cols-1 gap-[18px] rounded-[6px] border border-[#d9d9d9] bg-white p-[24px]">
      <label className={labelClass}>
        Topic Title
        <input
          name="title"
          required
          value={title}
          onChange={(event) => {
            const nextTitle = event.target.value;
            setTitle(nextTitle);
            if (!slugTouched) {
              setSlug(slugify(nextTitle));
            }
          }}
          className={inputClass}
        />
      </label>

      <label className={labelClass}>
        Slug
        <input
          name="slug"
          required
          value={slug}
          onChange={(event) => {
            setSlugTouched(true);
            setSlug(slugify(event.target.value));
          }}
          className={inputClass}
        />
      </label>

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

      <div className="flex flex-wrap items-center gap-[12px] pt-[8px]">
        <AdminSubmitButton label={submitLabel} pendingLabel={submitLabel.toLowerCase().includes("update") ? "Updating..." : "Saving..."} />
        <Link href="/admin/gallery" className="rounded-[4px] border border-[#9a932e] px-[22px] py-[10px] font-serifDisplay text-[14px] font-[900] text-[#9a932e]">
          Cancel
        </Link>
      </div>
    </form>
  );
}
