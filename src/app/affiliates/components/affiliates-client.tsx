"use client";
import { useQuery } from "@tanstack/react-query";
import { useShallow } from "zustand/react/shallow";

import { AFFILIATE_QUERY_KEYS } from "@/features/affiliates/constants";
import { getMyAffiliate } from "@/features/affiliates/domain";
import { useAppStore } from "@/features/app/store";

import Overview from "./overview";
import SignedoutWelcome from "./signedout-welcome";

const AffiliatesClient = () => {
  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  const {
    data: affiliate,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: [AFFILIATE_QUERY_KEYS.GET_MY_AFFILIATE],
    queryFn: getMyAffiliate,
  });

  if (!me && !isLoading) return <SignedoutWelcome />;

  if (me && affiliate && !isLoading)
    return <Overview me={me} affiliate={affiliate.data} />;
};

export default AffiliatesClient;
