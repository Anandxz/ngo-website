"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

interface AdminStatusToastProps {
  status?: string;
  messages?: Record<string, string>;
}

const defaultMessages: Record<string, string> = {
  created: "Created successfully.",
  updated: "Updated successfully.",
  deleted: "Deleted successfully.",
  "image-created": "Image added successfully.",
  "image-updated": "Image updated successfully.",
  "image-deleted": "Image deleted successfully."
};

export function AdminStatusToast({ status, messages = defaultMessages }: AdminStatusToastProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [visible, setVisible] = useState(Boolean(status && messages[status]));

  useEffect(() => {
    if (!status || !messages[status]) {
      return;
    }

    setVisible(true);
    const hideTimer = window.setTimeout(() => setVisible(false), 3200);
    const clearUrlTimer = window.setTimeout(() => {
      router.replace(pathname, { scroll: false });
    }, 3600);

    return () => {
      window.clearTimeout(hideTimer);
      window.clearTimeout(clearUrlTimer);
    };
  }, [messages, pathname, router, status]);

  if (!status || !messages[status] || !visible) {
    return null;
  }

  return (
    <div className="fixed right-[16px] top-[16px] z-50 w-[calc(100%-32px)] max-w-[360px] rounded-[6px] border border-[#22c55e] bg-[#ecfdf3] px-[16px] py-[12px] shadow-[0_10px_30px_rgba(0,0,0,0.12)]">
      <p className="font-serifDisplay text-[14px] font-[900] text-[#166534]">{messages[status]}</p>
    </div>
  );
}
