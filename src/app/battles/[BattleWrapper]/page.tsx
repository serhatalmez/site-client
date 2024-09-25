"use client";

// import {useEffect} from "react";
import CreateBattle from "@/app/battles/Create/page";
import { Battle } from "../components/Battle/Battle";

const BattleWrapper = ({ params }: { params: { BattleWrapper: string } }) => {
  return params.BattleWrapper === "create" ? (
    <CreateBattle />
  ) : (
    <Battle id={params.BattleWrapper} />
  );
};

export default BattleWrapper;
