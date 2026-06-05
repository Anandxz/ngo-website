"use client";

import Image from "next/image";
import { Fragment, useState } from "react";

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
    name: "Gonda",
    mapSrc: "/images/bihar-map.png",
    mapAlt: "Gonda district reach map",
    placeholder: "Gonda Map",
    mapClassName: "w-full max-w-[480px]",
    districts: [
      { id: "patna", name: "Patna (HO)" },
      { id: "muzaffarpur", name: "Muzaffarpur" },
      { id: "purnia", name: "Purnia", highlight: true }
    ]
  },
 /* {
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
  } */
];

function MapImage({ state }: { state: ReachState }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={state.mapClassName}>
      {!failed ? (
        <Image
          src={state.mapSrc}
          alt={state.mapAlt}
          width={520}
          height={360}
          className="h-auto w-full object-contain"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="flex aspect-[4/3] w-full items-center justify-center rounded-[4px] border border-dashed border-[#5a8f91] bg-white/45 font-serifDisplay text-[28px] font-[900] text-[#397f83]">
          {state.placeholder}
        </div>
      )}
    </div>
  );
}

function DistrictList({ districts }: { districts: District[] }) {
  return (
    <ul className="w-[145px] list-disc space-y-[4px] pl-[18px] font-serifDisplay text-[13px] font-[700] leading-[1.1] text-[#1d7378] marker:text-black">
      {districts.map((district) => (
        <li key={district.id} className={district.highlight ? "text-[#e70000]" : ""}>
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
  const [backgroundFailed, setBackgroundFailed] = useState(false);
  const states = reachStates.map((state) => {
    if (state.id === "bihar") {
      return { ...state, mapSrc: biharMapSrc };
    }

    if (state.id === "jharkhand") {
      return { ...state, mapSrc: jharkhandMapSrc };
    }

    return state;
  });
  const hasMultipleStates = states.length > 1;

  return (
    <section className="relative w-full overflow-hidden bg-[#dff0f7] px-[18px] pb-[44px] pt-[0px] md:min-h-[492px]">
      {!backgroundFailed ? (
        <Image
          src={backgroundImageSrc}
          alt="Light cloudy sky background"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-80"
          onError={() => setBackgroundFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(255,255,255,0.95),transparent_23%),radial-gradient(circle_at_74%_34%,rgba(255,255,255,0.85),transparent_26%),radial-gradient(circle_at_46%_70%,rgba(255,255,255,0.72),transparent_32%),linear-gradient(180deg,#d9edf7_0%,#eef8fc_55%,#d7edf7_100%)]" />
      )}

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <h2 className="text-center font-serifDisplay text-[34px] font-[900] leading-[1.05] tracking-[0.12em] text-[#397f83] md:text-[42px]">
          Our Reach
        </h2>

        <div
          className={`mt-[14px] grid grid-cols-1 items-start gap-[30px] lg:gap-[24px] ${
            hasMultipleStates ? "lg:grid-cols-[1fr_1px_1fr]" : "lg:grid-cols-1"
          }`}
        >
          {states.map((state, index) => (
            <Fragment key={state.id}>
              {index > 0 ? (
                <div className="mx-auto h-[1px] w-full border-t border-dotted border-[#397f83] lg:h-[395px] lg:w-[1px] lg:border-l lg:border-t-0" />
              ) : null}

              <div className="flex flex-col items-center">
                <h3
                  className={`font-serifDisplay text-[28px] font-[900] text-[#24485d] md:text-[32px] ${
                    index === 0 ? "mb-[4px] self-center pl-[120px]" : "mb-[8px]"
                  }`}
                >
                  {state.name}
                </h3>
                <div
                  className={`flex w-full flex-col items-center justify-center gap-[12px] sm:items-start ${
                    index === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                  }`}
                >
                  {index === 0 ? (
                    <>
                      <DistrictList districts={state.districts} />
                      <MapImage state={state} />
                    </>
                  ) : (
                    <>
                      <MapImage state={state} />
                      <DistrictList districts={state.districts} />
                    </>
                  )}
                </div>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
