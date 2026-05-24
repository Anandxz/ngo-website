import Image from "next/image";

export interface Beneficiary {
  id: string;
  title: string;
  count: string;
  imageSrc: string;
}

interface BeneficiaryCardProps {
  beneficiary: Beneficiary;
}

export function BeneficiaryCard({ beneficiary }: BeneficiaryCardProps) {
  const hasUsableImage = Boolean(beneficiary.imageSrc && !beneficiary.imageSrc.startsWith("/images/"));

  return (
    <article className="group flex w-full max-w-[282px] flex-col items-center rounded-[30px] border border-[#e0e7e0] bg-[#fbf7ec] p-[18px] shadow-[0_20px_52px_rgba(19,35,38,0.07)] transition duration-300 hover:-translate-y-[5px]">
      <div className="relative h-[178px] w-[178px] overflow-hidden rounded-[34px]">
        {hasUsableImage ? (
          <Image
            src={beneficiary.imageSrc}
            alt={`${beneficiary.title} beneficiaries`}
            fill
            sizes="188px"
            className="object-cover transition duration-500 group-hover:scale-[1.07]"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(135deg,#d9ece9,#f6faf8)] px-[12px] text-center font-serifDisplay text-[18px] font-[900] text-[#3f7f7d]">
            {beneficiary.title}
          </div>
        )}
      </div>
      <div className="mt-[16px] flex min-h-[42px] w-full items-center justify-center rounded-[18px] bg-[#123f3d] px-[12px] text-center">
        <h3 className="font-serifDisplay text-[18px] font-[800] leading-none text-white">
          {beneficiary.title}
        </h3>
      </div>
      <p className="mt-[10px] font-serifDisplay text-[28px] font-[800] leading-none text-[#b59a44]">
        {beneficiary.count}
      </p>
      <div className="mt-[14px] h-[3px] w-[54px] rounded-full bg-[#dce9de]" />
    </article>
  );
}
