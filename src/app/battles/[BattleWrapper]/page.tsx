"use client";

// import {useEffect} from "react";
import CreateBattle from "@/app/battles/create/page";
import Page from "@/app/battles/battle/page";

const BattleWrapper = ({ params }: { params: { BattleWrapper: string } }) => {
  return params.BattleWrapper === "create" ? (
    <CreateBattle />
  ) : (
    <Page id={params.BattleWrapper} />
  );
};

export default BattleWrapper;
