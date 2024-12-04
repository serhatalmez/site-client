"use client";

// import {useEffect} from "react";
import CreateBattle from "@/app/battles/create/page";
import { BattleInfoModal } from "@/components/Modals/InfoGame/BalltleInformation";
import { useAppContext } from "@/contexts/AppContext";

import { Battle } from "../components/Battle/Battle";

const BattleWrapper = ({ params }: { params: { BattleWrapper: string } }) => {
  const { isSiteLoading } = useAppContext();

  if (isSiteLoading) {
    return null;
  }

  return params.BattleWrapper === "create" ? (
    <CreateBattle />
  ) : (
    <>
      <Battle id={params.BattleWrapper} />
      <BattleInfoModal />
    </>
  );
};

export default BattleWrapper;
