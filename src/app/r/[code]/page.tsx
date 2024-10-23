/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";

import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";

const AffiliateCodePage = () => {
  const { code } = useParams<{ code: string }>();
  const router = useRouter();

  const { toggleModal } = useModalContext();

  useEffect(() => {
    toggleModal(EModalType.REDEEM_AFFILIATE, "open", {
      code,
    });

    router.push("/");
  }, [code]);

  return <div>{code}</div>;
};

export default AffiliateCodePage;
