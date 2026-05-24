"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

import { AdminSubmitButton } from "@/components/admin/AdminSubmitButton";
import { slugify } from "@/lib/slug";

export interface CaseStudyFormValues {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImageUrl: string;
  featuredImagePublicId: string;
  bannerImageUrl: string;
  bannerImagePublicId: string;
  category: string;
  personName: string;
  location: string;
  order: number;
  active: boolean;
}

interface CaseStudyFormProps {
  action: (formData: FormData) => Promise<void>;
  initialValues?: CaseStudyFormValues;
  submitLabel: string;
}

const emptyValues: CaseStudyFormValues = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  featuredImageUrl: "",
  featuredImagePublicId: "",
  bannerImageUrl: "",
  bannerImagePublicId: "",
  category: "",
  personName: "",
  location: "",
  order: 0,
  active: true
};

const inputClass = "h-[40px] rounded-[4px] border border-[#bfcaca] px-[12px] font-body text-[14px] font-[700] text-black";
const labelClass = "grid gap-[6px] font-serifDisplay text-[14px] font-[900] text-[#24485d]";

export function CaseStudyForm({ action, initialValues, submitLabel }: CaseStudyFormProps) {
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

      <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
        <label className={labelClass}>
          Category
          <input name="category" defaultValue={values.category} className={inputClass} />
        </label>
        <label className={labelClass}>
          Person Name
          <input name="personName" defaultValue={values.personName} className={inputClass} />
        </label>
      </div>

      <label className={labelClass}>
        Location
        <input name="location" defaultValue={values.location} className={inputClass} />
      </label>

      <label className={labelClass}>
        Excerpt
        <textarea
          name="excerpt"
          defaultValue={values.excerpt}
          rows={3}
          className="rounded-[4px] border border-[#bfcaca] px-[12px] py-[10px] font-body text-[14px] font-[700] leading-[1.6] text-black"
        />
      </label>

      <label className={labelClass}>
        Full Content
        <textarea
          name="content"
          required
          defaultValue={values.content}
          rows={12}
          className="rounded-[4px] border border-[#bfcaca] px-[12px] py-[10px] font-body text-[14px] font-[700] leading-[1.6] text-black"
        />
      </label>

      <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
        <div className="grid gap-[10px]">
          {values.featuredImageUrl ? (
            <div className="relative h-[130px] w-[160px] overflow-hidden rounded-[4px] border border-[#bfcaca] bg-[#f4f7f7]">
              <Image src={values.featuredImageUrl} alt={`${values.title || "Case study"} featured image`} fill sizes="160px" className="object-cover" />
            </div>
          ) : null}
          <label className={labelClass}>
            Featured Image
            <input name="featuredImage" type="file" accept="image/*" className="rounded-[4px] border border-[#bfcaca] px-[12px] py-[9px] font-body text-[14px] font-[700] text-black" />
          </label>
        </div>
        <div className="grid gap-[10px]">
          {values.bannerImageUrl ? (
            <div className="relative h-[90px] w-[220px] overflow-hidden rounded-[4px] border border-[#bfcaca] bg-[#f4f7f7]">
              <Image src={values.bannerImageUrl} alt={`${values.title || "Case study"} banner image`} fill sizes="220px" className="object-cover" />
            </div>
          ) : null}
          <label className={labelClass}>
            Banner Image
            <input name="bannerImage" type="file" accept="image/*" className="rounded-[4px] border border-[#bfcaca] px-[12px] py-[9px] font-body text-[14px] font-[700] text-black" />
          </label>
        </div>
      </div>
      <p className="font-body text-[12px] font-[700] text-[#4d5d63]">Upload new images only when you want to replace the current ones.</p>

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
        <Link href="/admin/case-studies" className="rounded-[4px] border border-[#9a932e] px-[22px] py-[10px] font-serifDisplay text-[14px] font-[900] text-[#9a932e]">
          Cancel
        </Link>
      </div>
    </form>
  );
}
