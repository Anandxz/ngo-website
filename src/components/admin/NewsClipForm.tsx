"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

import { AdminSubmitButton } from "@/components/admin/AdminSubmitButton";
import { slugify } from "@/lib/slug";

export interface NewsClipFormValues {
  title: string;
  slug: string;
  imageUrl: string;
  imagePublicId: string;
  caption: string;
  newspaperName: string;
  publishedDate: string;
  order: number;
  active: boolean;
}

interface NewsClipFormProps {
  action: (formData: FormData) => Promise<void>;
  initialValues?: NewsClipFormValues;
  submitLabel: string;
}

const emptyValues: NewsClipFormValues = {
  title: "",
  slug: "",
  imageUrl: "",
  imagePublicId: "",
  caption: "",
  newspaperName: "",
  publishedDate: "",
  order: 0,
  active: true
};

const inputClass = "h-[40px] rounded-[4px] border border-[#bfcaca] px-[12px] font-body text-[14px] font-[700] text-black";
const labelClass = "grid gap-[6px] font-serifDisplay text-[14px] font-[900] text-[#24485d]";

export function NewsClipForm({ action, initialValues, submitLabel }: NewsClipFormProps) {
  const values = initialValues ?? emptyValues;
  const [title, setTitle] = useState(values.title);
  const [slug, setSlug] = useState(values.slug);
  const [slugTouched, setSlugTouched] = useState(Boolean(values.slug));

  return (
    <form action={action} className="grid max-w-4xl grid-cols-1 gap-[18px] rounded-[6px] border border-[#d9d9d9] bg-white p-[24px]">
      <label className={labelClass}>
        Title
        <input
          name="title"
          value={title}
          onChange={(event) => {
            const nextTitle = event.target.value;
            setTitle(nextTitle);
            if (!slugTouched) {
              setSlug(slugify(nextTitle || `news-clip-${Date.now()}`));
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
          onFocus={() => {
            if (!slug) {
              setSlug(slugify(title || `news-clip-${Date.now()}`));
            }
          }}
          className={inputClass}
        />
      </label>

      <div className="grid gap-[10px]">
        {values.imageUrl ? (
          <div className="relative h-[150px] w-[190px] overflow-hidden rounded-[4px] border border-[#bfcaca] bg-[#f4f7f7]">
            <Image src={values.imageUrl} alt={values.title || "Current news clip"} fill sizes="190px" className="object-contain" />
          </div>
        ) : null}
        <label className={labelClass}>
          News Clipping Image
          <input
            name="image"
            type="file"
            accept="image/*"
            className="rounded-[4px] border border-[#bfcaca] px-[12px] py-[9px] font-body text-[14px] font-[700] text-black"
          />
        </label>
        <p className="font-body text-[12px] font-[700] text-[#4d5d63]">A news clipping image is required for new records. Upload a new image only when replacing the current one.</p>
      </div>

      <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
        <label className={labelClass}>
          Newspaper Name
          <input name="newspaperName" defaultValue={values.newspaperName} className={inputClass} />
        </label>
        <label className={labelClass}>
          Published Date
          <input name="publishedDate" type="date" defaultValue={values.publishedDate} className={inputClass} />
        </label>
      </div>

      <label className={labelClass}>
        Caption
        <textarea
          name="caption"
          defaultValue={values.caption}
          rows={4}
          className="rounded-[4px] border border-[#bfcaca] px-[12px] py-[10px] font-body text-[14px] font-[700] leading-[1.6] text-black"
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
        <Link href="/admin/news-clips" className="rounded-[4px] border border-[#9a932e] px-[22px] py-[10px] font-serifDisplay text-[14px] font-[900] text-[#9a932e]">
          Cancel
        </Link>
      </div>
    </form>
  );
}
