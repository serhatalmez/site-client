import Image from "next/image";

const CasesGamecard = () => {
  const CDN_URL = "https://cdn.csgold.bet/assets/v2/landing/case-card";

  return (
    <>
      <div className="group relative h-40 w-full overflow-hidden bg-white max-xl:hidden md:h-48">
        <div className="absolute size-full">
          <Image
            src={`${CDN_URL}/background.jpg`}
            alt="Cases Background"
            fill
            className="size-full"
          />
        </div>
        <div className="absolute top-4 flex size-full scale-[1.9] flex-col items-center justify-center transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-[2.25]">
          <Image
            src={`${CDN_URL}/case_lid.svg`}
            alt="Case Lid"
            width={281}
            height={117}
            className="size-fit"
          />
        </div>
        <div className="absolute left-12 top-28 z-30 scale-150 transition-transform duration-300 group-hover:-translate-x-2 group-hover:-translate-y-6 group-hover:rotate-[-20deg] group-hover:scale-150">
          <Image
            src={`${CDN_URL}/karambit.svg`}
            alt="Karambit Knife"
            width={319}
            height={239}
            className="size-fit"
          />
        </div>
        <div className="absolute left-24 top-16 z-30 scale-125 transition-transform duration-300 group-hover:-translate-y-6 group-hover:translate-x-2 group-hover:rotate-[10deg] group-hover:scale-150">
          <Image
            src={`${CDN_URL}/classic.svg`}
            alt="Classic Knife"
            width={319}
            height={239}
            className="size-fit"
          />
        </div>
        <div className="absolute left-48 top-20 z-30 scale-150 transition-transform duration-300 group-hover:-translate-y-6 group-hover:translate-x-2 group-hover:rotate-[10deg]">
          <Image
            src={`${CDN_URL}/m9.svg`}
            alt="M9 Knife"
            width={319}
            height={239}
            className="size-fit"
          />
        </div>
        <div className="absolute top-28 z-50 flex size-full scale-[1.9] flex-col items-center justify-center transition-transform duration-300 group-hover:scale-[2.25]">
          <Image
            src={`${CDN_URL}/case_main.svg`}
            alt="Case Main"
            width={281}
            height={94}
            className="-mt-1.5 size-auto"
          />
        </div>
      </div>
      <div className="h-40 w-full xl:hidden">
        <Image
          src={`https://cdn.csgold.bet/assets/v2/landing/cases-alternative.webp`}
          alt="Case Bottom"
          fill
          className="size-full"
        />
      </div>
    </>
  );
};

export default CasesGamecard;
