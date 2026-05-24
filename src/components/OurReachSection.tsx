import Image from "next/image";
import { MapPin } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";

interface District {
  id: string;
  name: string;
  highlight?: boolean;
}

interface ReachState {
  id: string;
  name: string;
  mapSrc: string;
  mapAlt: string;
  placeholder: string;
  districts: District[];
  mapClassName: string;
}

interface OurReachSectionProps {
  backgroundImageSrc?: string;
  biharMapSrc?: string;
  jharkhandMapSrc?: string;
}

const reachStates: ReachState[] = [
  {
    id: "bihar",
    name: "Bihar",
    mapSrc: "/images/bihar-map.png",
    mapAlt: "Bihar district reach map",
    placeholder: "Bihar Map",
    mapClassName: "w-full max-w-[480px]",
    districts: [
      { id: "patna", name: "Patna (HO)" },
      { id: "muzaffarpur", name: "Muzaffarpur" },
      { id: "gaya", name: "Gaya" },
      { id: "vaishali", name: "Vaishali" },
      { id: "jamui", name: "Jamui" },
      { id: "sheikhpura", name: "Sheikhpura" },
      { id: "samastipur", name: "Samastipur" },
      { id: "munger", name: "Munger" },
      { id: "supaul", name: "Supaul" },
      { id: "madhubani", name: "Madhubani" },
      { id: "darbhanga", name: "Darbhanga" },
      { id: "purnia", name: "Purnia", highlight: true }
    ]
  },
  {
    id: "jharkhand",
    name: "Jharkhand",
    mapSrc: "/images/jharkhand-map.png",
    mapAlt: "Jharkhand district reach map",
    placeholder: "Jharkhand Map",
    mapClassName: "w-full max-w-[455px]",
    districts: [
      { id: "ranchi", name: "Ranchi" },
      { id: "garhwa", name: "Garhwa" },
      { id: "west-singhbhum", name: "West Singhbhum" },
      { id: "godda", name: "Godda" },
      { id: "palamu", name: "Palamu" },
      { id: "saraikela", name: "Saraikela" }
    ]
  }
];

function MapImage({ state }: { state: ReachState }) {
  const shouldUsePlaceholder = !state.mapSrc || state.mapSrc.startsWith("/images/");

  return (
    <div className={state.mapClassName}>
      {!shouldUsePlaceholder ? (
        <Image
          src={state.mapSrc}
          alt={state.mapAlt}
          width={520}
          height={360}
          className="h-auto w-full object-contain"
          loading="lazy"
        />
      ) : (
        <div className="flex aspect-[4/3] w-full items-center justify-center rounded-[24px] border border-dashed border-[#8db7b3] bg-[#fbf7ec] font-serifDisplay text-[28px] font-[800] text-[#2f706d]">
          {state.placeholder}
        </div>
      )}
    </div>
  );
}

function DistrictList({ districts }: { districts: District[] }) {
  return (
    <ul className="grid grid-cols-2 gap-[8px] font-body text-[12px] font-[800] leading-[1.2] text-[#2f706d] sm:grid-cols-1">
      {districts.map((district) => (
        <li key={district.id} className={`flex items-center gap-[7px] ${district.highlight ? "text-[#b54338]" : ""}`}>
          <span className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#b59a44]" aria-hidden="true" />
          {district.name}
        </li>
      ))}
    </ul>
  );
}

export function OurReachSection({
  backgroundImageSrc = "/images/cloud-bg.jpg",
  biharMapSrc = "/images/bihar-map.png",
  jharkhandMapSrc = "/images/jharkhand-map.png"
}: OurReachSectionProps) {
  const states = reachStates.map((state) => {
    if (state.id === "bihar") {
      return { ...state, mapSrc: biharMapSrc };
    }

    if (state.id === "jharkhand") {
      return { ...state, mapSrc: jharkhandMapSrc };
    }

    return state;
  });

  return (
    <section className="relative w-full overflow-hidden bg-[#eef7f4] px-[20px] py-[88px]">
      {backgroundImageSrc && !backgroundImageSrc.startsWith("/images/") ? (
        <Image
          src={backgroundImageSrc}
          alt="Light cloudy sky background"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-80"
        />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(255,255,255,0.95),transparent_23%),radial-gradient(circle_at_74%_34%,rgba(255,255,255,0.85),transparent_26%),radial-gradient(circle_at_46%_70%,rgba(255,255,255,0.72),transparent_32%),linear-gradient(180deg,#d9edf2_0%,#eef8f3_55%,#dce9de_100%)]" />
      )}

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <SectionHeader
          eyebrow="Where we work"
          title="Our Reach"
          description="Field teams and community partners work across Bihar and Jharkhand through district-level programs and grassroots institutions."
        />

        <div className="mt-[46px] grid grid-cols-1 gap-[22px] lg:grid-cols-2">
          {states.map((state) => (
            <article
              key={state.id}
              className="rounded-[34px] border border-white/70 bg-white/80 p-[22px] shadow-[0_26px_80px_rgba(19,35,38,0.12)] backdrop-blur-sm"
            >
              <div className="mb-[18px] flex items-center justify-between gap-[20px]">
                <h3 className="font-serifDisplay text-[32px] font-[800] text-[#123f3d]">{state.name}</h3>
                <span className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#dce9de] text-[#2f706d]">
                  <MapPin className="h-[20px] w-[20px]" aria-hidden="true" />
                </span>
              </div>
              <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-[150px_1fr] sm:items-start">
                <DistrictList districts={state.districts} />
                <MapImage state={state} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
