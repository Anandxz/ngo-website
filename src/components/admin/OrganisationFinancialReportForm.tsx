"use client";

import Link from "next/link";
import { useState } from "react";

import { AdminSubmitButton } from "@/components/admin/AdminSubmitButton";
import { slugify } from "@/lib/slug";

export interface OrganisationFinancialReportFormValues {
  yearLabel: string;
  slug: string;
  receiptsPaymentsUrl: string;
  receiptsPaymentsPublicId: string;
  incomeExpenditureUrl: string;
  incomeExpenditurePublicId: string;
  balanceSheetUrl: string;
  balanceSheetPublicId: string;
  itReturnUrl: string;
  itReturnPublicId: string;
  order: number;
  active: boolean;
}

interface OrganisationFinancialReportFormProps {
  action: (formData: FormData) => Promise<void>;
  initialValues?: OrganisationFinancialReportFormValues;
  submitLabel: string;
}

const emptyValues: OrganisationFinancialReportFormValues = {
  yearLabel: "",
  slug: "",
  receiptsPaymentsUrl: "",
  receiptsPaymentsPublicId: "",
  incomeExpenditureUrl: "",
  incomeExpenditurePublicId: "",
  balanceSheetUrl: "",
  balanceSheetPublicId: "",
  itReturnUrl: "",
  itReturnPublicId: "",
  order: 0,
  active: true
};

const inputClass = "h-[40px] rounded-[4px] border border-[#bfcaca] px-[12px] font-body text-[14px] font-[700] text-black";
const labelClass = "grid gap-[6px] font-serifDisplay text-[14px] font-[900] text-[#24485d]";

export function OrganisationFinancialReportForm({ action, initialValues, submitLabel }: OrganisationFinancialReportFormProps) {
  const values = initialValues ?? emptyValues;
  const [yearLabel, setYearLabel] = useState(values.yearLabel);
  const [slug, setSlug] = useState(values.slug);
  const [slugTouched, setSlugTouched] = useState(Boolean(values.slug));

  const uploadFields = [
    {
      label: "Receipts and Payments PDF",
      fileName: "receiptsPaymentsFile",
      urlName: "receiptsPaymentsUrl",
      publicIdName: "receiptsPaymentsPublicId",
      urlValue: values.receiptsPaymentsUrl,
      publicIdValue: values.receiptsPaymentsPublicId
    },
    {
      label: "Income and Expenditure PDF",
      fileName: "incomeExpenditureFile",
      urlName: "incomeExpenditureUrl",
      publicIdName: "incomeExpenditurePublicId",
      urlValue: values.incomeExpenditureUrl,
      publicIdValue: values.incomeExpenditurePublicId
    },
    {
      label: "Balance Sheet PDF",
      fileName: "balanceSheetFile",
      urlName: "balanceSheetUrl",
      publicIdName: "balanceSheetPublicId",
      urlValue: values.balanceSheetUrl,
      publicIdValue: values.balanceSheetPublicId
    },
    {
      label: "IT Return PDF",
      fileName: "itReturnFile",
      urlName: "itReturnUrl",
      publicIdName: "itReturnPublicId",
      urlValue: values.itReturnUrl,
      publicIdValue: values.itReturnPublicId
    }
  ];

  return (
    <form action={action} className="grid max-w-5xl grid-cols-1 gap-[18px] rounded-[6px] border border-[#d9d9d9] bg-white p-[24px]">
      <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
        <label className={labelClass}>
          Year Label
          <input
            name="yearLabel"
            required
            value={yearLabel}
            onChange={(event) => {
              const nextYear = event.target.value;
              setYearLabel(nextYear);
              if (!slugTouched) {
                setSlug(slugify(`organisation-financial-status-${nextYear}`));
              }
            }}
            placeholder="2024-2025"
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
      </div>

      <p className="font-body text-[12px] font-[700] text-[#4d5d63]">
        Upload PDFs to Cloudinary as raw files. URL fields remain editable for existing PDFs or fallback links.
      </p>

      <div className="grid grid-cols-1 gap-[22px]">
        {uploadFields.map((field) => (
          <fieldset key={field.fileName} className="grid gap-[12px] rounded-[5px] border border-[#d9d9d9] p-[14px]">
            <legend className="px-[6px] font-serifDisplay text-[15px] font-[900] text-[#24485d]">{field.label}</legend>
            <label className={labelClass}>
              Upload PDF
              <input
                name={field.fileName}
                type="file"
                accept="application/pdf"
                className="rounded-[4px] border border-[#bfcaca] px-[12px] py-[9px] font-body text-[14px] font-[700] text-black"
              />
            </label>
            <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
              <label className={labelClass}>
                PDF URL
                <input name={field.urlName} defaultValue={field.urlValue} className={inputClass} />
              </label>
              <label className={labelClass}>
                PDF Public ID
                <input name={field.publicIdName} defaultValue={field.publicIdValue} className={inputClass} />
              </label>
            </div>
          </fieldset>
        ))}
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
        <Link href="/admin/organisation-financial-reports" className="rounded-[4px] border border-[#9a932e] px-[22px] py-[10px] font-serifDisplay text-[14px] font-[900] text-[#9a932e]">
          Cancel
        </Link>
      </div>
    </form>
  );
}
