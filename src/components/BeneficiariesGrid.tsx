import { BeneficiaryCard, type Beneficiary } from "@/components/BeneficiaryCard";

const beneficiaries: Beneficiary[] = [
  {
    id: "women",
    title: "Women",
    count: "136,516+",
    imageSrc: "/images/beneficiary-women.jpg"
  },
  {
    id: "children",
    title: "Children",
    count: "95,242+",
    imageSrc: "/images/beneficiary-children.jpg"
  },
  {
    id: "adolescent-girls",
    title: "Adolescent Girls",
    count: "73,427+",
    imageSrc: "/images/beneficiary-adolescent-girls.jpg"
  },
  {
    id: "farmers",
    title: "Farmers",
    count: "14,000+",
    imageSrc: "/images/beneficiary-farmers.jpg"
  },
  {
    id: "youth",
    title: "Youth",
    count: "18,500+",
    imageSrc: "/images/beneficiary-youth.jpg"
  },
  {
    id: "community-members",
    title: "Community Members",
    count: "250,000+",
    imageSrc: "/images/beneficiary-community.jpg"
  }
];

export function BeneficiariesGrid() {
  return (
    <div className="grid grid-cols-1 justify-items-center gap-x-[38px] gap-y-[16px] md:grid-cols-2 xl:grid-cols-3">
      {beneficiaries.map((beneficiary) => (
        <BeneficiaryCard key={beneficiary.id} beneficiary={beneficiary} />
      ))}
    </div>
  );
}
