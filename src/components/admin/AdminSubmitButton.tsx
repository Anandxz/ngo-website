"use client";

import { useFormStatus } from "react-dom";

interface AdminSubmitButtonProps {
  label: string;
  pendingLabel?: string;
}

export function AdminSubmitButton({ label, pendingLabel = "Saving..." }: AdminSubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center gap-[8px] rounded-[4px] bg-[#4d8783] px-[22px] py-[10px] font-serifDisplay text-[14px] font-[900] text-white disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? <span className="h-[14px] w-[14px] animate-spin rounded-full border-2 border-white/40 border-t-white" /> : null}
      {pending ? pendingLabel : label}
    </button>
  );
}
