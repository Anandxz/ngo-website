import type { Donor } from "@prisma/client";

interface DonorCategoryListProps {
  title: string;
  donors: Pick<Donor, "id" | "name">[];
}

export function DonorCategoryList({ title, donors }: DonorCategoryListProps) {
  if (donors.length === 0) {
    return null;
  }

  return (
    <section className="rounded-[26px] border border-[#e2e8df] bg-[#fbf7ec] p-[24px] shadow-[0_18px_44px_rgba(19,35,38,0.05)]">
      <h3 className="font-serifDisplay text-[22px] font-[800] leading-none text-[#123f3d]">
        {title}
      </h3>
      <ul className="mt-[20px] space-y-[10px] font-body text-[15px] font-[700] leading-[1.45] text-[#263936]">
        {donors.map((donor) => (
          <li key={donor.id} className="flex gap-[10px]">
            <span className="mt-[9px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#b59a44]" aria-hidden="true" />
            <span>{donor.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
