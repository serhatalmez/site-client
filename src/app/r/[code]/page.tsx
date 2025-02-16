/* eslint-disable react-hooks/exhaustive-deps */

"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

const AffiliateCodePage = () => {
  const { code } = useParams<{ code: string }>();

  const { me } = useAppStore(
    useShallow((state) => {
      return {
        me: state.me,
      };
    }),
  );

  const router = useRouter();

  const redeemAffiliateModal = useModal(EModalType.REDEEM_AFFILIATE);

  useEffect(() => {
    if (!me) {
      localStorage.setItem("rc", code);
    } else {
      redeemAffiliateModal.openModal({ code });
    }

    router.push("/");
  }, [code, me]);

  return <div> </div>;
};

export default AffiliateCodePage;
