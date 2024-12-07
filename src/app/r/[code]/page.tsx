/* eslint-disable react-hooks/exhaustive-deps */

"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";

const AffiliateCodePage = () => {
  const { code } = useParams<{ code: string }>();
  const router = useRouter();

  const { toggleModal } = useModalStore(
    useShallow((state) => ({
      toggleModal: state.toggleModal,
    })),
  );

  useEffect(() => {
    toggleModal(EModalType.REDEEM_AFFILIATE, "open", {
      code,
    });

    router.push("/");
  }, [code]);

  return <div>{code}</div>;
};

export default AffiliateCodePage;
