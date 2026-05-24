import type { Partner } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";

interface PartnerLogoCardProps {
  partner: Pick<Partner, "id" | "name" | "logoUrl" | "websiteUrl">;
}

function LogoContent({ partner }: PartnerLogoCardProps) {
  return (
    <div className="group flex h-[104px] w-full items-center justify-center rounded-[22px] border border-[#d9e5df] bg-white p-[14px] shadow-[0_16px_38px_rgba(19,35,38,0.07)] transition duration-300 hover:-translate-y-[3px] hover:border-[#b59a44]/70 hover:shadow-[0_24px_54px_rgba(19,35,38,0.12)]">
      {partner.logoUrl ? (
        <Image
          src={partner.logoUrl}
          alt={`${partner.name} logo`}
          width={170}
          height={74}
          className="max-h-[74px] w-full object-contain transition duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <span className="text-center font-body text-[14px] font-[800] leading-[1.2] text-[#123f3d]">
          {partner.name}
        </span>
      )}
    </div>
  );
}

export function PartnerLogoCard({ partner }: PartnerLogoCardProps) {
  if (partner.websiteUrl) {
    return (
      <Link href={partner.websiteUrl} target="_blank" rel="noreferrer" aria-label={`${partner.name} website`}>
        <LogoContent partner={partner} />
      </Link>
    );
  }

  return <LogoContent partner={partner} />;
}
