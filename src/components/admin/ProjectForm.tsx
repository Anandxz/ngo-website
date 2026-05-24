"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { AdminSubmitButton } from "@/components/admin/AdminSubmitButton";
import { projectStatuses } from "@/lib/projects";
import { slugify } from "@/lib/slug";

export interface ProjectFormValues {
  title: string;
  slug: string;
  funder: string;
  donor: string;
  location: string;
  outreach: string;
  summary: string;
  brief: string;
  content: string;
  bannerImageUrl: string;
  bannerImagePublicId: string;
  category: string;
  status: string;
  order: number;
  active: boolean;
}

interface ProjectFormProps {
  action: (formData: FormData) => Promise<void>;
  initialValues?: ProjectFormValues;
  submitLabel: string;
}

const emptyValues: ProjectFormValues = {
  title: "",
  slug: "",
  funder: "",
  donor: "",
  location: "",
  outreach: "",
  summary: "",
  brief: "",
  content: "",
  bannerImageUrl: "",
  bannerImagePublicId: "",
  category: "",
  status: "current",
  order: 0,
  active: true
};

const inputClass = "h-[40px] rounded-[4px] border border-[#bfcaca] px-[12px] font-body text-[14px] font-[700] text-black";
const labelClass = "grid gap-[6px] font-serifDisplay text-[14px] font-[900] text-[#24485d]";
const textareaClass = "rounded-[4px] border border-[#bfcaca] px-[12px] py-[10px] font-body text-[14px] font-[700] leading-[1.6] text-black";

export function ProjectForm({ action, initialValues, submitLabel }: ProjectFormProps) {
  const values = initialValues ?? emptyValues;
  const [title, setTitle] = useState(values.title);
  const [slug, setSlug] = useState(values.slug);
  const [slugTouched, setSlugTouched] = useState(Boolean(values.slug));

  return (
    <form action={action} className="grid max-w-5xl grid-cols-1 gap-[18px] rounded-[6px] border border-[#d9d9d9] bg-white p-[24px]">
      <label className={labelClass}>
        Project Title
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

      <div className="grid grid-cols-1 gap-[16px] md:grid-cols-3">
        <label className={labelClass}>
          Funder
          <input name="funder" defaultValue={values.funder} className={inputClass} />
        </label>
        <label className={labelClass}>
          Donor
          <input name="donor" defaultValue={values.donor} className={inputClass} />
        </label>
        <label className={labelClass}>
          Category
          <input name="category" defaultValue={values.category} className={inputClass} />
        </label>
      </div>

      <label className={labelClass}>
        Location
        <input name="location" defaultValue={values.location} className={inputClass} />
      </label>

      <label className={labelClass}>
        Outreach
        <textarea name="outreach" defaultValue={values.outreach} rows={3} className={textareaClass} />
      </label>

      <label className={labelClass}>
        Summary
        <textarea name="summary" defaultValue={values.summary} rows={3} className={textareaClass} />
      </label>

      <label className={labelClass}>
        Project Brief
        <textarea name="brief" defaultValue={values.brief} rows={8} className={textareaClass} />
      </label>

      <label className={labelClass}>
        Full Content
        <textarea name="content" defaultValue={values.content} rows={10} className={textareaClass} />
      </label>

      <div className="grid gap-[10px]">
        {values.bannerImageUrl ? (
          <div className="relative h-[110px] w-[260px] overflow-hidden rounded-[4px] border border-[#bfcaca] bg-[#f4f7f7]">
            <Image src={values.bannerImageUrl} alt={`${values.title || "Project"} current banner`} fill sizes="260px" className="object-cover" />
          </div>
        ) : null}
        <label className={labelClass}>
          Project Banner Image
          <input name="bannerImage" type="file" accept="image/*" className="rounded-[4px] border border-[#bfcaca] px-[12px] py-[9px] font-body text-[14px] font-[700] text-black" />
        </label>
        <p className="font-body text-[12px] font-[700] text-[#4d5d63]">
          Upload a new banner only when you want to replace the current project detail/banner image.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-[16px] md:grid-cols-[220px_180px_1fr]">
        <label className={labelClass}>
          Status
          <select name="status" required defaultValue={values.status} className={inputClass}>
            {projectStatuses.map((status) => (
              <option key={status} value={status}>
                {status === "current" ? "Current / Running" : "Completed"}
              </option>
            ))}
          </select>
        </label>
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
        <Link href="/admin/projects" className="rounded-[4px] border border-[#9a932e] px-[22px] py-[10px] font-serifDisplay text-[14px] font-[900] text-[#9a932e]">
          Cancel
        </Link>
      </div>
    </form>
  );
}
