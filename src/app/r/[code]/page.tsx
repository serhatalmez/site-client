/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";

import { useAppContext } from "@/contexts/AppContext";

const AffiliateCodePage = () => {
  const { code } = useParams<{ code: string }>();
  const router = useRouter();

  const { toggleModal, setAffiliateCode } = useAppContext();

  useEffect(() => {
    setAffiliateCode(code);

    toggleModal("REEDEM_AFFILIATE", "open");

    router.push("/");
  }, [code]);

  return <div>{code}</div>;
};

export default AffiliateCodePage;
