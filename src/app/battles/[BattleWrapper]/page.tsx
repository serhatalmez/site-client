"use client";

// import {useEffect} from "react";
import CreateBattle from "@/app/battles/create/page";
import { Battle } from "../components/Battle/Battle";
import { useAppContext } from "@/contexts/AppContext";

const BattleWrapper = ({ params }: { params: { BattleWrapper: string } }) => {
  const { isSiteLoading } = useAppContext();

  if (isSiteLoading) {
    return null;
  }

  return params.BattleWrapper === "create" ? (
    <CreateBattle />
  ) : (
    <Battle id={params.BattleWrapper} />
  );
};

export default BattleWrapper;
