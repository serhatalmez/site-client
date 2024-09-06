"use client";

// import {useEffect} from "react";
import CreateBattle from "@/app/battles/create/page";
import Battle from "@/app/battles/Battle/Battle";

const BattleWrapper = ({ params }: { params: { BattleWrapper: string } }) => {
  return params.BattleWrapper === "create" ? (
    <CreateBattle />
  ) : (
    <Battle id={params.BattleWrapper} />
  );
};

export default BattleWrapper;
