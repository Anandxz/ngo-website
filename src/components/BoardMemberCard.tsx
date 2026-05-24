import type { BoardMember } from "@prisma/client";
import { Facebook, Linkedin, Twitter } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface BoardMemberCardProps {
  member: Pick<
    BoardMember,
    "id" | "name" | "designation" | "bio" | "imageUrl" | "facebookUrl" | "twitterUrl" | "linkedinUrl"
  >;
}

const socialLinks = [
  {
    key: "facebookUrl",
    label: "Facebook",
    icon: Facebook,
    className: "bg-[#3b5998]"
  },
  {
    key: "twitterUrl",
    label: "Twitter",
    icon: Twitter,
    className: "bg-[#1da1f2]"
  },
  {
    key: "linkedinUrl",
    label: "LinkedIn",
    icon: Linkedin,
    className: "bg-[#0077b5]"
  }
] as const;

export function BoardMemberCard({ member }: BoardMemberCardProps) {
  const hasUsableImage = Boolean(member.imageUrl && !member.imageUrl.startsWith("/images/"));

  return (
    <article className="grid grid-cols-1 gap-[30px] border-b border-[#e0e6df] py-[38px] last:border-b-0 lg:grid-cols-[230px_1fr] lg:gap-[54px]">
      <div className="flex flex-col items-center rounded-[28px] border border-[#e2e8df] bg-[#fbf7ec] p-[22px] text-center shadow-[0_16px_38px_rgba(19,35,38,0.05)]">
        {hasUsableImage ? (
          <Image
            src={member.imageUrl ?? ""}
            alt={`${member.name} profile photo`}
            width={132}
            height={142}
            className="h-[142px] w-[132px] rounded-[22px] object-cover shadow-[0_18px_34px_rgba(19,35,38,0.12)]"
            loading="lazy"
          />
        ) : (
          <div className="flex h-[142px] w-[132px] items-center justify-center rounded-[22px] bg-[#dce9de] px-[10px] text-center font-body text-[13px] font-[800] leading-[1.2] text-[#123f3d]">
            {member.name}
          </div>
        )}
        <h3 className="mt-[16px] font-serifDisplay text-[20px] font-[800] leading-[1.1] text-[#123f3d]">
          {member.name}
        </h3>
        <p className="mt-[7px] font-body text-[13px] font-[800] uppercase tracking-[0.12em] text-[#667872]">
          {member.designation}
        </p>
        <div className="mt-[14px] flex items-center justify-center gap-[10px]">
          {socialLinks.map((social) => {
            const href = member[social.key];
            const Icon = social.icon;

            if (!href) {
              return null;
            }

            return (
              <Link
                key={social.key}
                href={href}
                aria-label={`${member.name} ${social.label}`}
                className={`flex h-[30px] w-[30px] items-center justify-center rounded-full text-white shadow-[0_8px_18px_rgba(19,35,38,0.16)] transition hover:-translate-y-[2px] ${social.className}`}
              >
                <Icon className="h-[14px] w-[14px] fill-white" aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </div>

      <div className="pt-[2px]">
        <h3 className="font-serifDisplay text-[28px] font-[800] leading-[1.15] tracking-[-0.01em] text-[#9a8f2a] md:text-[32px]">
          {member.name}, {member.designation}
        </h3>
        <p className="mt-[18px] text-justify font-body text-[15px] font-[600] leading-[1.85] text-[#263936]">
          <strong>{member.name}, {member.designation},</strong> {member.bio}
        </p>
      </div>
    </article>
  );
}
