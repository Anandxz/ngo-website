"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { AdminSubmitButton } from "@/components/admin/AdminSubmitButton";
import { slugify } from "@/lib/slug";

export interface BoardMemberFormValues {
  name: string;
  slug: string;
  designation: string;
  bio: string;
  imageUrl: string;
  imagePublicId: string;
  facebookUrl: string;
  twitterUrl: string;
  linkedinUrl: string;
  order: number;
  active: boolean;
}

interface BoardMemberFormProps {
  action: (formData: FormData) => Promise<void>;
  initialValues?: BoardMemberFormValues;
  submitLabel: string;
}

const emptyValues: BoardMemberFormValues = {
  name: "",
  slug: "",
  designation: "",
  bio: "",
  imageUrl: "",
  imagePublicId: "",
  facebookUrl: "",
  twitterUrl: "",
  linkedinUrl: "",
  order: 0,
  active: true
};

export function BoardMemberForm({ action, initialValues, submitLabel }: BoardMemberFormProps) {
  const values = initialValues ?? emptyValues;
  const [name, setName] = useState(values.name);
  const [slug, setSlug] = useState(values.slug);
  const [slugTouched, setSlugTouched] = useState(Boolean(values.slug));

  return (
    <form action={action} className="grid max-w-3xl grid-cols-1 gap-[18px] rounded-[6px] border border-[#d9d9d9] bg-white p-[24px]">
      <label className="grid gap-[6px] font-serifDisplay text-[14px] font-[900] text-[#24485d]">
        Name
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
        Designation
        <input
          name="designation"
          required
          defaultValue={values.designation}
          className="h-[40px] rounded-[4px] border border-[#bfcaca] px-[12px] font-body text-[14px] font-[700] text-black"
        />
      </label>

      <label className="grid gap-[6px] font-serifDisplay text-[14px] font-[900] text-[#24485d]">
        Biography
        <textarea
          name="bio"
          required
          defaultValue={values.bio}
          rows={8}
          className="rounded-[4px] border border-[#bfcaca] px-[12px] py-[10px] font-body text-[14px] font-[700] leading-[1.5] text-black"
        />
      </label>

      <div className="grid gap-[10px]">
        {values.imageUrl ? (
          <div className="relative h-[120px] w-[110px] overflow-hidden rounded-[4px] border border-[#bfcaca] bg-[#f4f7f7]">
            <Image src={values.imageUrl} alt={`${values.name || "Board member"} current image`} fill sizes="110px" className="object-cover" />
          </div>
        ) : null}
        <label className="grid gap-[6px] font-serifDisplay text-[14px] font-[900] text-[#24485d]">
          Board Member Image
          <input
            name="image"
            type="file"
            accept="image/*"
            className="rounded-[4px] border border-[#bfcaca] px-[12px] py-[9px] font-body text-[14px] font-[700] text-black"
          />
        </label>
        <p className="font-body text-[12px] font-[700] text-[#59676b]">Upload a new image only when you want to replace the current one.</p>
      </div>

      <div className="grid grid-cols-1 gap-[16px] md:grid-cols-3">
        <label className="grid gap-[6px] font-serifDisplay text-[14px] font-[900] text-[#24485d]">
          Facebook URL
          <input name="facebookUrl" type="url" defaultValue={values.facebookUrl} className="h-[40px] rounded-[4px] border border-[#bfcaca] px-[12px] font-body text-[14px] font-[700] text-black" />
        </label>
        <label className="grid gap-[6px] font-serifDisplay text-[14px] font-[900] text-[#24485d]">
          Twitter/X URL
          <input name="twitterUrl" type="url" defaultValue={values.twitterUrl} className="h-[40px] rounded-[4px] border border-[#bfcaca] px-[12px] font-body text-[14px] font-[700] text-black" />
        </label>
        <label className="grid gap-[6px] font-serifDisplay text-[14px] font-[900] text-[#24485d]">
          LinkedIn URL
          <input name="linkedinUrl" type="url" defaultValue={values.linkedinUrl} className="h-[40px] rounded-[4px] border border-[#bfcaca] px-[12px] font-body text-[14px] font-[700] text-black" />
        </label>
      </div>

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
        <Link href="/admin/board-directors" className="rounded-[4px] border border-[#9a932e] px-[22px] py-[10px] font-serifDisplay text-[14px] font-[900] text-[#9a932e]">
          Cancel
        </Link>
      </div>
    </form>
  );
}
