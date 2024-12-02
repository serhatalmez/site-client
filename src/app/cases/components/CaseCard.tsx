import Image from "next/image";
import { useRouter } from "next/navigation";
import { useMemo } from "react";

import { Icons } from "@/constants/icons";
import type { ICase } from "@/features/battles/types";
import { commafy } from "@/utils/commafy";
interface CaseCardProps {
  case: ICase;
}
const CaseCard = ({ case: crate }: CaseCardProps) => {
  const router = useRouter();
  const showSnow = useMemo(() => Math.random() > 0.5, []);

  const handleInspector = () => {
    const safeCaseName = encodeURIComponent(crate.name.toLowerCase());
    router.push(`/cases/${safeCaseName}`);
  };

  return (
    <div
      className="hover:translate-z-0 perspective-1000 group relative flex h-[270px] w-[210px] flex-col items-center justify-center gap-3 rounded-md border border-gray-17 bg-dark-secondary pb-2.5 transition-all duration-300 ease-out hover:border-gold-main hover:shadow-xl"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && handleInspector()}
      style={{ transformStyle: "preserve-3d" }}
    >
      {showSnow && (
        <Image
          src="/assets/v2/xmas/snow_top_sm.webp"
          alt="snow"
          width={70}
          height={50}
          className="pointer-events-none absolute -top-2 left-1/2 z-50 -translate-x-1/2"
        />
      )}
      <div
        className="relative mt-2.5 flex size-[200px] cursor-pointer items-center justify-center transition-all duration-300 ease-out hover:-translate-y-1 group-hover:scale-105"
        onClick={handleInspector}
      >
        <Image
          className="z-1 absolute"
          src={crate.imageUrl}
          alt={crate.name}
          width={240}
          height={136}
          priority={true}
          unoptimized
        />
      </div>

      <div className="relative bottom-0 flex flex-col items-center gap-1">
        <span className="font-semibold text-white">{crate.name}</span>
        <span className="flex items-center justify-end font-semibold text-gold-main">
          <Icons.Coin className="mr-1.5 size-5" />
          {commafy(crate.price)}
        </span>
      </div>
    </div>
  );
};

export { CaseCard };
