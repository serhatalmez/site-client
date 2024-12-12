/* eslint-disable react-hooks/exhaustive-deps */

"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";

import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

const AffiliateCodePage = () => {
  const { code } = useParams<{ code: string }>();
  const router = useRouter();

  const redeemAffiliateModal = useModal(EModalType.REDEEM_AFFILIATE);

  useEffect(() => {
    redeemAffiliateModal.openModal({ code });

    router.push("/");
  }, [code]);

  return <div>{code}</div>;
};

export default AffiliateCodePage;
