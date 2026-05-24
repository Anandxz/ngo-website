"use client";

import Image from "next/image";
import Link from "next/link";

import { AdminSubmitButton } from "@/components/admin/AdminSubmitButton";

export interface HomepageMediaFormValues {
  label: string;
  slot: string;
  imageUrl: string;
  altText: string;
  active: boolean;
}

interface HomepageMediaFormProps {
  action: (formData: FormData) => Promise<void>;
  initialValues: HomepageMediaFormValues;
}

const inputClass = "h-[40px] rounded-[4px] border border-[#bfcaca] px-[12px] font-body text-[14px] font-[700] text-black";
const labelClass = "grid gap-[6px] font-serifDisplay text-[14px] font-[900] text-[#24485d]";

export function HomepageMediaForm({ action, initialValues }: HomepageMediaFormProps) {
  return (
    <form action={action} className="grid max-w-4xl grid-cols-1 gap-[18px] rounded-[6px] border border-[#d9d9d9] bg-white p-[24px]">
      <div>
        <p className="font-serifDisplay text-[15px] font-[900] text-[#24485d]">{initialValues.label}</p>
        <p className="mt-[3px] font-body text-[12px] font-[700] text-[#59676b]">Slot: {initialValues.slot}</p>
      </div>

      <label className={labelClass}>
        Alt Text
        <input name="altText" defaultValue={initialValues.altText} className={inputClass} />
      </label>

      <div className="grid gap-[10px]">
        {initialValues.imageUrl ? (
          <div className="relative h-[140px] w-full max-w-[260px] overflow-hidden rounded-[4px] border border-[#bfcaca] bg-[#f4f7f7]">
            <Image src={initialValues.imageUrl} alt={initialValues.altText || initialValues.label} fill sizes="260px" className="object-contain p-[8px]" />
          </div>
        ) : null}
        <label className={labelClass}>
          Replacement Image
          <input name="image" type="file" accept="image/*" className="rounded-[4px] border border-[#bfcaca] px-[12px] py-[9px] font-body text-[14px] font-[700] text-black" />
        </label>
        <p className="font-body text-[12px] font-[700] text-[#59676b]">If no image is uploaded, the homepage uses its existing fallback image.</p>
      </div>

      <div className="grid gap-[8px]">
        <label className="flex items-center gap-[10px] font-serifDisplay text-[14px] font-[900] text-[#24485d]">
          <input name="clearImage" type="checkbox" className="h-[18px] w-[18px]" />
          Clear uploaded image and use fallback
        </label>
        <label className="flex items-center gap-[10px] font-serifDisplay text-[14px] font-[900] text-[#24485d]">
          <input name="active" type="checkbox" defaultChecked={initialValues.active} className="h-[18px] w-[18px]" />
          Active
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-[12px] pt-[8px]">
        <AdminSubmitButton label="Update Homepage Image" pendingLabel="Updating..." />
        <Link href="/admin/homepage" className="rounded-[4px] border border-[#9a932e] px-[22px] py-[10px] font-serifDisplay text-[14px] font-[900] text-[#9a932e]">
          Cancel
        </Link>
      </div>
    </form>
  );
}
