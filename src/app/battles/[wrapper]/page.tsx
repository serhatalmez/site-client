"use client";

import { useShallow } from "zustand/react/shallow";

import CreateBattle from "@/app/battles/create/page";
import { BattleInfoModal } from "@/components/modals/battle-info";
import { useAppStore } from "@/features/app/store";

import { Battle } from "../components/battle";

const BattleWrapper = ({ params }: { params: { wrapper: string } }) => {
  const { isSiteLoading } = useAppStore(
    useShallow((state) => ({ isSiteLoading: state.isSiteLoading })),
  );

  if (isSiteLoading) {
    return null;
  }

  if (!params.wrapper) {
    return <div>Invalid Battle ID</div>;
  }

  return params.wrapper === "create" ? (
    <CreateBattle />
  ) : (
    <>
      <Battle id={params.wrapper} />
      <BattleInfoModal />
    </>
  );
};

export default BattleWrapper;
