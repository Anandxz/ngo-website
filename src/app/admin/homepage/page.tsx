import Image from "next/image";
import Link from "next/link";

import { AdminStatusToast } from "@/components/admin/AdminStatusToast";
import {
  ensureHomepageMediaSlots,
  ensureHomepageHeroSlots,
  homepageHeroSlots,
  homepageMediaSlots
} from "@/lib/homepageMedia";

export const dynamic = "force-dynamic";

interface AdminHomepagePageProps {
  searchParams?: {
    status?: string;
  };
}

export default async function AdminHomepagePage({ searchParams }: AdminHomepagePageProps) {
  const [heroSlides, mediaRecords] = await Promise.all([ensureHomepageHeroSlots(), ensureHomepageMediaSlots()]);
  const heroBySlot = new Map(heroSlides.map((slide) => [slide.slot, slide]));
  const orderedHeroSlides = homepageHeroSlots.map((slotConfig) => ({
    config: slotConfig,
    record: heroBySlot.get(slotConfig.slot)
  }));
  const mediaBySlot = new Map(mediaRecords.map((record) => [record.slot, record]));
  const orderedMedia = homepageMediaSlots.map((slotConfig) => ({
    config: slotConfig,
    record: mediaBySlot.get(slotConfig.slot)
  }));

  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[18px] py-[28px]">
      <AdminStatusToast status={searchParams?.status} />
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-[16px]">
          <div>
            <h1 className="font-serifDisplay text-[30px] font-[900] text-[#24485d]">Homepage Images</h1>
            <p className="mt-[5px] font-body text-[13px] font-[700] text-[#4d5d63]">
              TODO: Add admin authentication before production.
            </p>
          </div>
          <Link href="/admin" className="rounded-[4px] bg-[#4d8783] px-[18px] py-[10px] font-serifDisplay text-[14px] font-[900] text-white">
            Back to Admin
          </Link>
        </div>

        <section className="mt-[26px]" aria-labelledby="homepage-hero-heading">
          <h2 id="homepage-hero-heading" className="font-serifDisplay text-[22px] font-[900] text-[#24485d]">
            Hero Slider
          </h2>
          <div className="mt-[12px] overflow-x-auto rounded-[6px] border border-[#d9d9d9] bg-white">
            <table className="w-full min-w-[860px] border-collapse text-left">
              <thead className="bg-[#4d8783] font-serifDisplay text-[13px] font-[900] text-white">
                <tr>
                  <th className="px-[14px] py-[12px]">Preview</th>
                  <th className="px-[14px] py-[12px]">Slot</th>
                  <th className="px-[14px] py-[12px]">Title</th>
                  <th className="px-[14px] py-[12px]">Alt Text</th>
                  <th className="px-[14px] py-[12px]">Source</th>
                  <th className="px-[14px] py-[12px]">Actions</th>
                </tr>
              </thead>
              <tbody className="font-body text-[13px] font-[700] text-black">
                {orderedHeroSlides.map(({ config, record }, index) => {
                  const imageSrc = record?.imageUrl ?? config.fallbackSlide.imageSrc;
                  const imageAlt = record?.altText ?? config.fallbackSlide.imageAlt;

                  return (
                    <tr key={config.slot} className="border-b border-[#ececec]">
                      <td className="px-[14px] py-[10px]">
                        <Image
                          src={imageSrc}
                          alt={imageAlt}
                          width={96}
                          height={54}
                          className="h-[54px] w-[96px] rounded-[3px] object-cover"
                        />
                      </td>
                      <td className="px-[14px] py-[10px]">Slide {index + 1}</td>
                      <td className="px-[14px] py-[10px]">{record?.title ?? config.fallbackSlide.title}</td>
                      <td className="px-[14px] py-[10px]">{imageAlt}</td>
                      <td className="px-[14px] py-[10px]">{record?.imageUrl ? "Uploaded" : "Fallback"}</td>
                      <td className="px-[14px] py-[10px]">
                        {record ? (
                          <Link href={`/admin/homepage/hero/${record.id}/edit`} className="rounded-[4px] border border-[#4d8783] px-[10px] py-[6px] text-[#4d8783]">
                            Edit
                          </Link>
                        ) : (
                          <span className="text-[#6b7375]">Unavailable</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-[10px] font-body text-[12px] font-[700] text-[#59676b]">
            The homepage slider uses exactly 5 fixed slots. Clear an uploaded image to return that slide to its fallback image.
          </p>
        </section>

        <section className="mt-[32px]" aria-labelledby="homepage-media-heading">
          <h2 id="homepage-media-heading" className="font-serifDisplay text-[22px] font-[900] text-[#24485d]">
            Fixed Homepage Images
          </h2>
          <div className="mt-[12px] overflow-x-auto rounded-[6px] border border-[#d9d9d9] bg-white">
            <table className="w-full min-w-[860px] border-collapse text-left">
              <thead className="bg-[#24485d] font-serifDisplay text-[13px] font-[900] text-white">
                <tr>
                  <th className="px-[14px] py-[12px]">Preview</th>
                  <th className="px-[14px] py-[12px]">Slot</th>
                  <th className="px-[14px] py-[12px]">Label</th>
                  <th className="px-[14px] py-[12px]">Source</th>
                  <th className="px-[14px] py-[12px]">Active</th>
                  <th className="px-[14px] py-[12px]">Actions</th>
                </tr>
              </thead>
              <tbody className="font-body text-[13px] font-[700] text-black">
                {orderedMedia.map(({ config, record }) => {
                  const imageSrc = record?.imageUrl ?? config.fallbackUrl;
                  const imageAlt = record?.altText ?? config.altText;

                  return (
                    <tr key={config.slot} className="border-b border-[#ececec]">
                      <td className="px-[14px] py-[10px]">
                        <Image
                          src={imageSrc}
                          alt={imageAlt}
                          width={96}
                          height={58}
                          className="h-[58px] w-[96px] rounded-[3px] bg-[#eef4f4] object-contain p-[4px]"
                        />
                      </td>
                      <td className="px-[14px] py-[10px]">{config.slot}</td>
                      <td className="px-[14px] py-[10px]">{record?.label ?? config.label}</td>
                      <td className="px-[14px] py-[10px]">{record?.imageUrl ? "Uploaded" : "Fallback"}</td>
                      <td className="px-[14px] py-[10px]">{record?.active ? "Active" : "Inactive"}</td>
                      <td className="px-[14px] py-[10px]">
                        {record ? (
                          <Link
                            href={`/admin/homepage/media/${record.id}/edit`}
                            className="rounded-[4px] border border-[#4d8783] px-[10px] py-[6px] text-[#4d8783]"
                          >
                            Edit
                          </Link>
                        ) : (
                          <span className="text-[#6b7375]">Unavailable</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-[10px] font-body text-[12px] font-[700] text-[#59676b]">
            Empty or inactive fixed slots use the current homepage fallback images.
          </p>
        </section>
      </div>
    </main>
  );
}
