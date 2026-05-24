"use client";

import { signOut } from "next-auth/react";
import { useState } from "react";

export function AdminLogoutButton() {
  const [isSigningOut, setIsSigningOut] = useState(false);

  return (
    <button
      type="button"
      disabled={isSigningOut}
      onClick={() => {
        setIsSigningOut(true);
        void signOut({ callbackUrl: "/admin/login" });
      }}
      className="inline-flex items-center justify-center rounded-[6px] border border-[#c9d4d4] bg-white px-[12px] py-[8px] font-body text-[13px] font-[900] text-[#24485d] transition hover:bg-[#eef5f5] disabled:cursor-not-allowed disabled:opacity-70"
    >
      {isSigningOut ? "Signing out..." : "Logout"}
    </button>
  );
}
