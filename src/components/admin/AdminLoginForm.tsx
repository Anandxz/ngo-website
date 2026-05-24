"use client";

import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export function AdminLoginForm() {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl: "/admin"
    });

    setIsSubmitting(false);

    if (!result || result.error) {
      setErrorMessage("Invalid email or password.");
      return;
    }

    router.push(result.url ?? "/admin");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="mt-[28px] space-y-[18px]">
      <div>
        <label htmlFor="email" className="block font-body text-[13px] font-[800] text-[#24485d]">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="mt-[7px] w-full rounded-[8px] border border-[#c9d4d4] px-[14px] py-[11px] font-body text-[14px] text-[#1d2f34] outline-none transition focus:border-[#4d8783] focus:ring-2 focus:ring-[#4d8783]/20"
        />
      </div>

      <div>
        <label htmlFor="password" className="block font-body text-[13px] font-[800] text-[#24485d]">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="mt-[7px] w-full rounded-[8px] border border-[#c9d4d4] px-[14px] py-[11px] font-body text-[14px] text-[#1d2f34] outline-none transition focus:border-[#4d8783] focus:ring-2 focus:ring-[#4d8783]/20"
        />
      </div>

      {errorMessage ? (
        <p className="rounded-[8px] border border-[#fecaca] bg-[#fef2f2] px-[12px] py-[9px] font-body text-[13px] font-[800] text-[#991b1b]">
          {errorMessage}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-[8px] rounded-[8px] bg-[#24485d] px-[18px] py-[12px] font-body text-[14px] font-[900] text-white transition hover:bg-[#1d3a4b] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <span className="h-[15px] w-[15px] animate-spin rounded-full border-2 border-white/50 border-t-white" aria-hidden="true" />
        ) : null}
        {isSubmitting ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
