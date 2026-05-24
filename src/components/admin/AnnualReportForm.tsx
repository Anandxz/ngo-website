"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

import { AdminSubmitButton } from "@/components/admin/AdminSubmitButton";
import { slugify } from "@/lib/slug";

export interface AnnualReportFormValues {
  title: string;
  slug: string;
  yearLabel: string;
  pdfUrl: string;
  pdfPublicId: string;
  coverImageUrl: string;
  coverImagePublicId: string;
  order: number;
  active: boolean;
}

interface AnnualReportFormProps {
  action: (formData: FormData) => Promise<void>;
  initialValues?: AnnualReportFormValues;
  submitLabel: string;
}

const emptyValues: AnnualReportFormValues = {
  title: "",
  slug: "",
  yearLabel: "",
  pdfUrl: "",
  pdfPublicId: "",
  coverImageUrl: "",
  coverImagePublicId: "",
  order: 0,
  active: true
};

const inputClass = "h-[40px] rounded-[4px] border border-[#bfcaca] px-[12px] font-body text-[14px] font-[700] text-black";
const labelClass = "grid gap-[6px] font-serifDisplay text-[14px] font-[900] text-[#24485d]";

export function AnnualReportForm({ action, initialValues, submitLabel }: AnnualReportFormProps) {
  const values = initialValues ?? emptyValues;
  const [title, setTitle] = useState(values.title);
  const [yearLabel, setYearLabel] = useState(values.yearLabel);
  const [slug, setSlug] = useState(values.slug);
  const [slugTouched, setSlugTouched] = useState(Boolean(values.slug));

  const updateGeneratedSlug = (nextTitle: string, nextYearLabel: string) => {
    if (!slugTouched) {
      setSlug(slugify(`${nextTitle} ${nextYearLabel}`));
    }
  };

  return (
    <form action={action} className="grid max-w-4xl grid-cols-1 gap-[18px] rounded-[6px] border border-[#d9d9d9] bg-white p-[24px]">
      <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
        <label className={labelClass}>
          Title
          <input
            name="title"
            required
            value={title}
            onChange={(event) => {
              const nextTitle = event.target.value;
              setTitle(nextTitle);
              updateGeneratedSlug(nextTitle, yearLabel);
            }}
            className={inputClass}
          />
        </label>
        <label className={labelClass}>
          Year Label
          <input
            name="yearLabel"
            required
            value={yearLabel}
            onChange={(event) => {
              const nextYearLabel = event.target.value;
              setYearLabel(nextYearLabel);
              updateGeneratedSlug(title, nextYearLabel);
            }}
            placeholder="2024-25"
            className={inputClass}
          />
        </label>
      </div>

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

      <p className="font-body text-[12px] font-[700] text-[#4d5d63]">
        Upload the annual report PDF here. The app stores it in Cloudinary automatically; do not paste Cloudinary URLs manually.
      </p>

      <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
        <label className={labelClass}>
          Upload PDF
          <input
            name="pdfFile"
            type="file"
            accept="application/pdf"
            required={!values.pdfUrl}
            className="rounded-[4px] border border-[#bfcaca] px-[12px] py-[9px] font-body text-[14px] font-[700] text-black"
          />
        </label>
        {values.pdfUrl ? (
          <div className="flex items-end">
            <a href={values.pdfUrl} target="_blank" rel="noreferrer" className="font-serifDisplay text-[14px] font-[900] text-[#0066b3] hover:underline">
              Open current PDF
            </a>
          </div>
        ) : null}
        <div className="grid gap-[10px]">
          {values.coverImageUrl ? (
            <div className="relative h-[150px] w-[120px] overflow-hidden rounded-[4px] border border-[#bfcaca] bg-[#f4f7f7]">
              <Image src={values.coverImageUrl} alt={`${values.title || "Annual report"} cover`} fill sizes="120px" className="object-contain" />
            </div>
          ) : null}
          <label className={labelClass}>
            Cover Image
            <input
              name="coverImage"
              type="file"
              accept="image/*"
              className="rounded-[4px] border border-[#bfcaca] px-[12px] py-[9px] font-body text-[14px] font-[700] text-black"
            />
          </label>
        </div>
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

      <div className="flex flex-wrap items-center gap-[12px] pt-[8px]">
        <AdminSubmitButton label={submitLabel} pendingLabel={submitLabel.toLowerCase().includes("update") ? "Updating..." : "Saving..."} />
        <Link href="/admin/annual-reports" className="rounded-[4px] border border-[#9a932e] px-[22px] py-[10px] font-serifDisplay text-[14px] font-[900] text-[#9a932e]">
          Cancel
        </Link>
      </div>
    </form>
  );
}
