import type { AnnualReport } from "@prisma/client";
import { FileText } from "lucide-react";
import Image from "next/image";

interface AnnualReportCardProps {
  report: Pick<AnnualReport, "id" | "title" | "yearLabel" | "pdfUrl" | "coverImageUrl">;
}

export function AnnualReportCard({ report }: AnnualReportCardProps) {
  const source = report.coverImageUrl ?? "";
  const hasUsableCover = Boolean(source && !source.startsWith("/images/"));

  return (
    <a
      href={report.pdfUrl}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col items-center rounded-[30px] border border-[#e0e7e0] bg-white p-[22px] text-center shadow-[0_22px_58px_rgba(19,35,38,0.08)] transition duration-300 hover:-translate-y-[6px] hover:shadow-[0_30px_72px_rgba(19,35,38,0.14)]"
      aria-label={`Open ${report.title} ${report.yearLabel} PDF`}
    >
      <div className="flex h-[250px] w-[210px] items-center justify-center rounded-[20px] bg-[#fbf7ec]">
        {hasUsableCover ? (
          <div className="relative h-full w-full">
            <Image
              src={source}
              alt={`${report.title} ${report.yearLabel} cover`}
              fill
              sizes="210px"
              className="object-contain drop-shadow-[0_16px_26px_rgba(19,35,38,0.18)] transition duration-300 group-hover:scale-[1.03]"
              loading="lazy"
            />
          </div>
        ) : (
          <div className="flex h-[238px] w-[185px] flex-col items-center justify-center rounded-[18px] border border-[#d6d6d6] bg-[#f7f7f1] px-[18px] text-[#2f706d]">
            <FileText className="h-[42px] w-[42px]" aria-hidden="true" />
            <span className="mt-[14px] font-serifDisplay text-[16px] font-[900] leading-[1.25]">Annual Report PDF</span>
          </div>
        )}
      </div>
      <span className="mt-[22px] rounded-full bg-[#f0ead2] px-[12px] py-[5px] font-body text-[12px] font-[800] text-[#8d762b]">
        {report.yearLabel}
      </span>
      <h2 className="mt-[12px] font-serifDisplay text-[20px] font-[800] leading-[1.3] text-[#123f3d] transition group-hover:text-[#2f706d]">
        {report.title}
      </h2>
      <span className="mt-[14px] font-body text-[13px] font-[800] text-[#2f706d]">Open PDF →</span>
    </a>
  );
}
