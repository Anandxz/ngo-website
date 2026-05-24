"use client";

import Image from "next/image";
import Link from "next/link";

import { AdminSubmitButton } from "@/components/admin/AdminSubmitButton";

export interface HomepageHeroSlideFormValues {
  title: string;
  altText: string;
  imageUrl: string;
  hasUploadedImage: boolean;
}

interface HomepageHeroSlideFormProps {
  action: (formData: FormData) => Promise<void>;
  initialValues?: HomepageHeroSlideFormValues;
  submitLabel: string;
}

const emptyValues: HomepageHeroSlideFormValues = {
  title: "",
  altText: "",
  imageUrl: "",
  hasUploadedImage: false
};

const inputClass = "h-[40px] rounded-[4px] border border-[#bfcaca] px-[12px] font-body text-[14px] font-[700] text-black";
const labelClass = "grid gap-[6px] font-serifDisplay text-[14px] font-[900] text-[#24485d]";

export function HomepageHeroSlideForm({ action, initialValues, submitLabel }: HomepageHeroSlideFormProps) {
  const values = initialValues ?? emptyValues;

  return (
    <form action={action} className="grid max-w-4xl grid-cols-1 gap-[18px] rounded-[6px] border border-[#d9d9d9] bg-white p-[24px]">
      <label className={labelClass}>
        Slide Title
        <input name="title" required defaultValue={values.title} className={inputClass} />
      </label>
      <input type="hidden" name="active" value="on" />

      <label className={labelClass}>
        Alt Text
        <input name="altText" required defaultValue={values.altText} className={inputClass} />
      </label>

      <div className="grid gap-[10px]">
        {values.imageUrl ? (
          <div className="relative h-[150px] w-full max-w-[360px] overflow-hidden rounded-[4px] border border-[#bfcaca] bg-[#f4f7f7]">
            <Image src={values.imageUrl} alt={values.altText || values.title || "Current hero slide"} fill sizes="360px" className="object-cover" />
          </div>
        ) : null}
        <label className={labelClass}>
          Hero Image
          <input name="image" type="file" accept="image/*" className="rounded-[4px] border border-[#bfcaca] px-[12px] py-[9px] font-body text-[14px] font-[700] text-black" />
        </label>
        <p className="font-body text-[12px] font-[700] text-[#59676b]">Upload a replacement only when changing this slide image. If no uploaded image is saved, the homepage uses its fallback slide image.</p>
      </div>

      <div className="grid gap-[8px]">
        {values.hasUploadedImage ? (
          <label className="flex items-center gap-[10px] font-serifDisplay text-[14px] font-[900] text-[#24485d]">
            <input name="clearImage" type="checkbox" className="h-[18px] w-[18px]" />
            Clear uploaded image and use fallback
          </label>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-[12px] pt-[8px]">
        <AdminSubmitButton label={submitLabel} pendingLabel={submitLabel.toLowerCase().includes("update") ? "Updating..." : "Saving..."} />
        <Link href="/admin/homepage" className="rounded-[4px] border border-[#9a932e] px-[22px] py-[10px] font-serifDisplay text-[14px] font-[900] text-[#9a932e]">
          Cancel
        </Link>
      </div>
    </form>
  );
}
