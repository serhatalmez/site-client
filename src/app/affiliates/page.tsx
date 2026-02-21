"use client";
import { useQuery } from "@tanstack/react-query";
import { useShallow } from "zustand/react/shallow";

import { AFFILIATE_QUERY_KEYS } from "@/features/affiliates/constants";
import { getMyAffiliate } from "@/features/affiliates/domain";
import { useAppStore } from "@/features/app/store";

import Overview from "./components/overview";
import SignedoutWelcome from "./components/signedout-welcome";

const AffiliatesClient: React.FC = () => {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  const { data: affiliate, isLoading } = useQuery({
    queryKey: [AFFILIATE_QUERY_KEYS.GET_MY_AFFILIATE],
    queryFn: getMyAffiliate,
    enabled: !!me,
  });
  console.log("affiliate", affiliate, me);
  if (!me) return <SignedoutWelcome />;

  if (me && affiliate && affiliate.data && !isLoading)
    return <Overview me={me} affiliate={affiliate.data} />;
};

export default AffiliatesClient;
