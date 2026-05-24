"use client";

import { useFormStatus } from "react-dom";

interface AdminDeleteButtonProps {
  label?: string;
}

export function AdminDeleteButton({ label = "Delete" }: AdminDeleteButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center gap-[7px] rounded-[4px] border border-[#a83232] px-[10px] py-[6px] font-body text-[13px] font-[700] text-[#a83232] disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? <span className="h-[12px] w-[12px] animate-spin rounded-full border-2 border-[#a83232]/30 border-t-[#a83232]" /> : null}
      {pending ? "Deleting..." : label}
    </button>
  );
}
