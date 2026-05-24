import Image from "next/image";
import Link from "next/link";

import { deleteNewsClipAction } from "@/app/admin/news-clips/actions";
import { AdminDeleteButton } from "@/components/admin/AdminDeleteButton";
import { AdminStatusToast } from "@/components/admin/AdminStatusToast";
import { getAllNewsClips } from "@/lib/newsClips";

export const dynamic = "force-dynamic";

function formatDate(date: Date | null) {
  if (!date) {
    return "-";
  }
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(date);
}

interface AdminNewsClipsPageProps {
  searchParams?: {
    status?: string;
  };
}

export default async function AdminNewsClipsPage({ searchParams }: AdminNewsClipsPageProps) {
  const newsClips = await getAllNewsClips();

  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[18px] py-[28px]">
      <AdminStatusToast status={searchParams?.status} />
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-[16px]">
          <div>
            <h1 className="font-serifDisplay text-[30px] font-[900] text-[#24485d]">News Clips</h1>
            <p className="mt-[5px] font-body text-[13px] font-[700] text-[#4d5d63]">
              TODO: Add admin authentication before production.
            </p>
          </div>
          <Link href="/admin/news-clips/new" className="rounded-[4px] bg-[#4d8783] px-[18px] py-[10px] font-serifDisplay text-[14px] font-[900] text-white">
            Add News Clip
          </Link>
        </div>

        <div className="mt-[24px] overflow-x-auto rounded-[6px] border border-[#d9d9d9] bg-white">
          <table className="w-full min-w-[900px] border-collapse text-left">
            <thead className="bg-[#4d8783] font-serifDisplay text-[13px] font-[900] text-white">
              <tr>
                <th className="px-[14px] py-[12px]">Thumbnail</th>
                <th className="px-[14px] py-[12px]">Title</th>
                <th className="px-[14px] py-[12px]">Newspaper</th>
                <th className="px-[14px] py-[12px]">Published</th>
                <th className="px-[14px] py-[12px]">Order</th>
                <th className="px-[14px] py-[12px]">Active</th>
                <th className="px-[14px] py-[12px]">Actions</th>
              </tr>
            </thead>
            <tbody className="font-body text-[13px] font-[700] text-black">
              {newsClips.map((newsClip) => (
                <tr key={newsClip.id} className="border-b border-[#ececec]">
                  <td className="px-[14px] py-[12px]">
                    <div className="relative h-[64px] w-[82px] overflow-hidden rounded-[3px] bg-[#edf3f3]">
                      <Image src={newsClip.imageUrl} alt={newsClip.title || "News clip"} fill sizes="82px" className="object-contain" />
                    </div>
                  </td>
                  <td className="max-w-[260px] px-[14px] py-[12px]">{newsClip.title || "-"}</td>
                  <td className="px-[14px] py-[12px]">{newsClip.newspaperName || "-"}</td>
                  <td className="px-[14px] py-[12px]">{formatDate(newsClip.publishedDate)}</td>
                  <td className="px-[14px] py-[12px]">{newsClip.order}</td>
                  <td className="px-[14px] py-[12px]">{newsClip.active ? "Active" : "Inactive"}</td>
                  <td className="px-[14px] py-[12px]">
                    <div className="flex items-center gap-[8px]">
                      <Link href={`/admin/news-clips/${newsClip.id}/edit`} className="rounded-[4px] border border-[#4d8783] px-[10px] py-[6px] text-[#4d8783]">
                        Edit
                      </Link>
                      <form action={deleteNewsClipAction}>
                        <input type="hidden" name="id" value={newsClip.id} />
                        <AdminDeleteButton />
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
              {newsClips.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-[14px] py-[28px] text-center">
                    No news clips found. Add the first news clip.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
