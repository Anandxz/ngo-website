"use client";

import Link from "next/link";
import { useState } from "react";

import { AdminSubmitButton } from "@/components/admin/AdminSubmitButton";
import { donorCategories } from "@/data/donorCategories";
import { slugify } from "@/lib/slug";

export interface DonorFormValues {
  name: string;
  slug: string;
  category: string;
  order: number;
  active: boolean;
}

interface DonorFormProps {
  action: (formData: FormData) => Promise<void>;
  initialValues?: DonorFormValues;
  submitLabel: string;
}

const emptyValues: DonorFormValues = {
  name: "",
  slug: "",
  category: "UN Agency",
  order: 0,
  active: true
};

export function DonorForm({ action, initialValues, submitLabel }: DonorFormProps) {
  const values = initialValues ?? emptyValues;
  const [name, setName] = useState(values.name);
  const [slug, setSlug] = useState(values.slug);
  const [slugTouched, setSlugTouched] = useState(Boolean(values.slug));

  return (
    <form action={action} className="grid max-w-3xl grid-cols-1 gap-[18px] rounded-[6px] border border-[#d9d9d9] bg-white p-[24px]">
      <label className="grid gap-[6px] font-serifDisplay text-[14px] font-[900] text-[#24485d]">
        Donor Name
        <input
          name="name"
          required
          value={name}
          onChange={(event) => {
            const nextName = event.target.value;
            setName(nextName);
            if (!slugTouched) {
              setSlug(slugify(nextName));
            }
          }}
          className="h-[40px] rounded-[4px] border border-[#bfcaca] px-[12px] font-body text-[14px] font-[700] text-black"
        />
      </label>

      <label className="grid gap-[6px] font-serifDisplay text-[14px] font-[900] text-[#24485d]">
        Slug
        <input
          name="slug"
          required
          value={slug}
          onChange={(event) => {
            setSlugTouched(true);
            setSlug(slugify(event.target.value));
          }}
          className="h-[40px] rounded-[4px] border border-[#bfcaca] px-[12px] font-body text-[14px] font-[700] text-black"
        />
      </label>

      <label className="grid gap-[6px] font-serifDisplay text-[14px] font-[900] text-[#24485d]">
        Category
        <select
          name="category"
          required
          defaultValue={values.category}
          className="h-[40px] rounded-[4px] border border-[#bfcaca] px-[12px] font-body text-[14px] font-[700] text-black"
        >
          {donorCategories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      <div className="grid grid-cols-1 gap-[16px] md:grid-cols-[180px_1fr]">
        <label className="grid gap-[6px] font-serifDisplay text-[14px] font-[900] text-[#24485d]">
          Display Order
          <input
            name="order"
            type="number"
            defaultValue={values.order}
            className="h-[40px] rounded-[4px] border border-[#bfcaca] px-[12px] font-body text-[14px] font-[700] text-black"
          />
        </label>
        <label className="flex items-end gap-[10px] pb-[9px] font-serifDisplay text-[14px] font-[900] text-[#24485d]">
          <input name="active" type="checkbox" defaultChecked={values.active} className="h-[18px] w-[18px]" />
          Active
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-[12px] pt-[8px]">
        <AdminSubmitButton label={submitLabel} pendingLabel={submitLabel.toLowerCase().includes("update") ? "Updating..." : "Saving..."} />
        <Link href="/admin/donors" className="rounded-[4px] border border-[#9a932e] px-[22px] py-[10px] font-serifDisplay text-[14px] font-[900] text-[#9a932e]">
          Cancel
        </Link>
      </div>
    </form>
  );
}
