import Link from "next/link";

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[24px] py-[32px]">
      <div className="mx-auto max-w-5xl">
        <h1 className="font-serifDisplay text-[32px] font-[900] text-[#24485d]">Admin</h1>
        <p className="mt-[8px] font-body text-[14px] font-[700] text-[#4d5d63]">
          Manage website content, media, reports, and public page data.
        </p>
        <Link
          href="/admin/homepage"
          className="mt-[24px] inline-flex rounded-[4px] bg-[#24485d] px-[18px] py-[10px] font-serifDisplay text-[14px] font-[900] text-white"
        >
          Manage Homepage
        </Link>
        <Link
          href="/admin/board-directors"
          className="ml-[12px] mt-[24px] inline-flex rounded-[4px] bg-[#4d8783] px-[18px] py-[10px] font-serifDisplay text-[14px] font-[900] text-white"
        >
          Manage Board Directors
        </Link>
        <Link
          href="/admin/partners"
          className="ml-[12px] mt-[24px] inline-flex rounded-[4px] bg-[#9a932e] px-[18px] py-[10px] font-serifDisplay text-[14px] font-[900] text-white"
        >
          Manage Partners
        </Link>
        <Link
          href="/admin/projects"
          className="ml-[12px] mt-[24px] inline-flex rounded-[4px] bg-[#24485d] px-[18px] py-[10px] font-serifDisplay text-[14px] font-[900] text-white"
        >
          Manage Projects
        </Link>
        <Link
          href="/admin/donors"
          className="ml-[12px] mt-[24px] inline-flex rounded-[4px] bg-[#24485d] px-[18px] py-[10px] font-serifDisplay text-[14px] font-[900] text-white"
        >
          Manage Donors
        </Link>
        <Link
          href="/admin/case-studies"
          className="ml-[12px] mt-[24px] inline-flex rounded-[4px] bg-[#4d8783] px-[18px] py-[10px] font-serifDisplay text-[14px] font-[900] text-white"
        >
          Manage Case Studies
        </Link>
        <Link
          href="/admin/news-clips"
          className="ml-[12px] mt-[24px] inline-flex rounded-[4px] bg-[#9a932e] px-[18px] py-[10px] font-serifDisplay text-[14px] font-[900] text-white"
        >
          Manage News Clips
        </Link>
        <Link
          href="/admin/annual-reports"
          className="ml-[12px] mt-[24px] inline-flex rounded-[4px] bg-[#24485d] px-[18px] py-[10px] font-serifDisplay text-[14px] font-[900] text-white"
        >
          Manage Annual Reports
        </Link>
        <Link
          href="/admin/organisation-financial-reports"
          className="ml-[12px] mt-[24px] inline-flex rounded-[4px] bg-[#4d8783] px-[18px] py-[10px] font-serifDisplay text-[14px] font-[900] text-white"
        >
          Manage Organisation Financial Reports
        </Link>
        <Link
          href="/admin/gallery"
          className="ml-[12px] mt-[24px] inline-flex rounded-[4px] bg-[#9a932e] px-[18px] py-[10px] font-serifDisplay text-[14px] font-[900] text-white"
        >
          Manage Gallery
        </Link>
      </div>
    </main>
  );
}
