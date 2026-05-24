import Link from "next/link";

import { deleteGalleryTopicAction } from "@/app/admin/gallery/actions";
import { AdminDeleteButton } from "@/components/admin/AdminDeleteButton";
import { AdminStatusToast } from "@/components/admin/AdminStatusToast";
import { getAllGalleryTopics } from "@/lib/gallery";

export const dynamic = "force-dynamic";

interface AdminGalleryPageProps {
  searchParams?: {
    status?: string;
  };
}

export default async function AdminGalleryPage({ searchParams }: AdminGalleryPageProps) {
  const topics = await getAllGalleryTopics();

  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[18px] py-[28px]">
      <AdminStatusToast status={searchParams?.status} />
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-[16px]">
          <div>
            <h1 className="font-serifDisplay text-[30px] font-[900] text-[#24485d]">Gallery</h1>
            <p className="mt-[5px] font-body text-[13px] font-[700] text-[#4d5d63]">
              TODO: Add admin authentication before production.
            </p>
          </div>
          <Link href="/admin/gallery/new" className="rounded-[4px] bg-[#4d8783] px-[18px] py-[10px] font-serifDisplay text-[14px] font-[900] text-white">
            Add Gallery Topic
          </Link>
        </div>

        <div className="mt-[24px] overflow-x-auto rounded-[6px] border border-[#d9d9d9] bg-white">
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead className="bg-[#4d8783] font-serifDisplay text-[13px] font-[900] text-white">
              <tr>
                <th className="px-[14px] py-[12px]">Topic</th>
                <th className="px-[14px] py-[12px]">Images</th>
                <th className="px-[14px] py-[12px]">Order</th>
                <th className="px-[14px] py-[12px]">Active</th>
                <th className="px-[14px] py-[12px]">Actions</th>
              </tr>
            </thead>
            <tbody className="font-body text-[13px] font-[700] text-black">
              {topics.map((topic) => (
                <tr key={topic.id} className="border-b border-[#ececec]">
                  <td className="px-[14px] py-[12px]">{topic.title}</td>
                  <td className="px-[14px] py-[12px]">{topic.images.length}</td>
                  <td className="px-[14px] py-[12px]">{topic.order}</td>
                  <td className="px-[14px] py-[12px]">{topic.active ? "Active" : "Inactive"}</td>
                  <td className="px-[14px] py-[12px]">
                    <div className="flex flex-wrap items-center gap-[8px]">
                      <Link href={`/admin/gallery/${topic.id}/edit`} className="rounded-[4px] border border-[#4d8783] px-[10px] py-[6px] text-[#4d8783]">
                        Manage Images
                      </Link>
                      <form action={deleteGalleryTopicAction}>
                        <input type="hidden" name="id" value={topic.id} />
                        <AdminDeleteButton />
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
              {topics.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-[14px] py-[28px] text-center">
                    No gallery topics found. Add the first topic.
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
