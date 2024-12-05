"use client";

import { useShallow } from "zustand/react/shallow";

import CreateBattle from "@/app/battles/create/page";
import { BattleInfoModal } from "@/components/modals/battle-info";

import { Battle } from "../components/battle";

const BattleWrapper = ({ params }: { params: { BattleWrapper: string } }) => {
  const { isSiteLoading } = useAppStore(
    useShallow((state) => ({ isSiteLoading: state.isSiteLoading })),
  );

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
