"use client";

import CreateBattle from "@/app/battles/create/page";
import { BattleInfoModal } from "@/components/modals/battle-info";
import { useAppContext } from "@/contexts/AppContext";

import { Battle } from "../components/battle";

const BattleWrapper = ({ params }: { params: { BattleWrapper: string } }) => {
  const { isSiteLoading } = useAppContext();

  if (isSiteLoading) {
    return null;
  }

  return params.BattleWrapper === "wrapper" ? (
    <CreateBattle />
  ) : (
    <>
      <Battle id={params.BattleWrapper} />
      <BattleInfoModal />
    </>
  );
};

export default BattleWrapper;
