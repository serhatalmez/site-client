"use client";

import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";

import CrispChat from "./crisp";

const CrispChatWrapper = () => {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  return <>{me && <CrispChat />}</>;
};

export default CrispChatWrapper;
