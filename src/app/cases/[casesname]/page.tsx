"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";

import { BATTLES_QUERY_KEYS } from "@/features/battles/constants";
import {
  getCases,
  openDemoCaseDomain,
  openSoloCaseDomain,
} from "@/features/battles/domain";
import type { ICaseSkin } from "@/features/battles/types";
import { cn } from "@/lib/utils";
import { PRICE_COLORS } from "@/utils/price-to-color";

import CaseContain from "./case-contain";
import CaseDetail from "./case-detail";
import CaseHeader from "./case-header";
import CaseSpinner from "./case-spinner";

const CasePage = () => {
  const [caseAmount, setCaseAmount] = useState(1);
  const [drops, setDrops] = useState<ICaseSkin[]>([]);
  const [isSpinning, setIsSpinning] = useState(false);

  const params = useParams();
  const caseName = decodeURIComponent(params.casesname as string).replace(
    /-/g,
    " ",
  );

  const { data: casesData } = useQuery({
    queryKey: [BATTLES_QUERY_KEYS.GET_CASES],
    queryFn: getCases,
  });

  const caseData = casesData?.data?.find(
    (c) => c.name.toLowerCase() === caseName.toLowerCase(),
  );

  const handleOpenCase = async () => {
    if (!caseData?.id) return;

    const res = await openSoloCaseDomain(caseData.id, caseAmount);
    if (!res?.data) return;
    setDrops([]);

    const newDrops = (res.data as unknown as { items: ICaseSkin[] }[]).map(
      (result) => {
        const wonItem = result.items[0];
        const matchedSkin = caseData.skins.find(
          (skin) => skin.id === wonItem.id,
        );

        const finalItem: ICaseSkin = {
          ...(matchedSkin || {}),
          id: wonItem.id,
          name: wonItem.name,
          price: wonItem.price,
          imageUrl: wonItem.imageUrl,
          ticketStart: wonItem.ticketStart,
          ticketEnd: wonItem.ticketEnd,
          odds: matchedSkin?.odds || 0,
          rarity: matchedSkin?.rarity || "consumer",
          color: matchedSkin?.color || PRICE_COLORS.LIGHT_GRAY,
        };

        return finalItem;
      },
    );

    setIsSpinning(true);

    setTimeout(() => {
      setIsSpinning(false);
    }, 9000);

    setDrops(newDrops);
  };

  const handleOpenDemoCase = async () => {
    if (!caseData?.id) return;

    const res = await openDemoCaseDomain(caseData.id, caseAmount);
    if (!res?.data) return;

    console.log(res.data);

    const newDrops = (res.data as unknown as { items: ICaseSkin[] }[]).map(
      (result) => {
        const wonItem = result.items[0];
        const matchedSkin = caseData.skins.find(
          (skin) => skin.id === wonItem.id,
        );

        const finalItem: ICaseSkin = {
          ...(matchedSkin || {}),
          id: wonItem.id,
          name: wonItem.name,
          price: wonItem.price,
          imageUrl: wonItem.imageUrl,
          ticketStart: wonItem.ticketStart,
          ticketEnd: wonItem.ticketEnd,
          odds: matchedSkin?.odds || 0,
          rarity: matchedSkin?.rarity || "consumer",
          color: matchedSkin?.color || PRICE_COLORS.LIGHT_GRAY,
        };

        return finalItem;
      },
    );

    setIsSpinning(true);

    setTimeout(() => {
      setIsSpinning(false);
      setDrops([]);
    }, 11000);

    setDrops(newDrops);
  };

  const Spinners = useMemo(() => {
    return (
      <CaseSpinner drops={drops} caseData={caseData} amount={caseAmount} />
    );
  }, [caseAmount, caseData, drops]);

  return (
    <>
      <div className="z-0 flex items-center justify-center size-full">
        <div className="flex flex-col items-center gap-4 text-white main-padding size-full">
          <CaseHeader />
          <div className="flex items-center gap-4 size-full">
            <div className="flex flex-col-reverse justify-between gap-4 size-full md:flex-row">
              {caseData && (
                <CaseDetail
                  caseData={caseData}
                  isSpinning={isSpinning}
                  caseAmount={caseAmount}
                  setCaseAmount={(amount) => {
                    setDrops([]);
                    setCaseAmount(amount);
                  }}
                  handleOpenCase={handleOpenCase}
                  handleOpenDemoCase={handleOpenDemoCase}
                />
              )}
              <div className="relative z-10 flex w-full gap-2 rounded border-gray-secondary bg-dark-secondary">
                {caseAmount > 1 ? (
                  <div
                    className={cn(
                      "absolute flex items-center justify-between overflow-visible size-full md:px-4",
                    )}
                  >
                    <div
                      className="size-4 rounded-md bg-white drop-shadow-lg max-md:-ml-3.5"
                      style={{
                        clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
                        transform: "rotate(90deg)",
                      }}
                    ></div>
                    <div
                      className="size-4 rounded-md bg-white drop-shadow-lg max-md:-mr-3.5"
                      style={{
                        clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
                        transform: "rotate(270deg)",
                      }}
                    ></div>
                  </div>
                ) : (
                  <div className="absolute flex flex-col items-center justify-between py-4 overflow-visible size-full">
                    <div
                      className="bg-white rounded-md size-4 drop-shadow-lg"
                      style={{
                        clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
                        transform: "rotate(180deg)",
                      }}
                    ></div>
                    <div
                      className="bg-white rounded-md size-4 drop-shadow-lg"
                      style={{
                        clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
                        transform: "rotate(0deg)",
                      }}
                    ></div>
                  </div>
                )}

                {Spinners}
              </div>
            </div>
          </div>

          {caseData && <CaseContain caseData={caseData} />}
        </div>
      </div>
    </>
  );
};

export default CasePage;
