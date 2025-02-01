"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useState } from "react";

import { BATTLES_QUERY_KEYS } from "@/features/battles/constants";
import { getCases, openSoloCaseDomain } from "@/features/battles/domain";
import type {
  IBattleUser,
  ICaseBattle,
  ICaseSkin,
} from "@/features/battles/types";
import { PRICE_COLORS } from "@/utils/price-to-color";

import CaseContain from "./case-contain";
import CaseDetail from "./case-detail";
import CaseHeader from "./case-header";
import CaseSpinner from "./case-spinner";

const CasePage = () => {
  const [battle, setBattle] = useState<ICaseBattle>();
  const [caseAmount, setCaseAmount] = useState(1);
  const [state, setState] = useState("IDLE");
  const [drops, setDrops] = useState<ICaseSkin[][]>([]);
  const [currentRound, setCurrentRound] = useState(0);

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
  // console.log(caseData);
  const handleOpenCase = async () => {
    if (!caseData?.id) return;

    const res = await openSoloCaseDomain(caseData.id, caseAmount);
    if (!res?.data) return;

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
        return [finalItem];
      },
    );

    setDrops(newDrops);
    setCurrentRound(0);
    setState("SPINNING");

    setTimeout(() => setState("COMPLETED"), 10000);
  };

  const mockUser: IBattleUser = {
    seat: 1,
    id: "0",
    displayName: "user",
    avatar: "",
    drops: [],
    xp: 1,
    isBot: false,
    role: "USER",
    team: 0,
    currentLevel: {
      Level: 1,
      Tier: "GLADIATOR",
    },
  } as unknown as IBattleUser;

  return (
    <>
      <div className="z-0 flex size-full items-center justify-center">
        <div className="main-padding flex size-full flex-col items-center gap-4 text-white">
          <CaseHeader />
          <div className="flex size-full items-center gap-4">
            <div className="flex size-full flex-col-reverse justify-between gap-4 md:flex-row">
              {caseData && (
                <CaseDetail
                  caseData={caseData}
                  caseAmount={caseAmount}
                  setCaseAmount={setCaseAmount}
                />
              )}
              <div className="flex w-full rounded-md border-gray-secondary bg-dark-secondary p-4">
                <CaseSpinner
                  battle={battle as ICaseBattle}
                  drops={drops}
                  users={[mockUser]}
                  currentRound={currentRound}
                />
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
