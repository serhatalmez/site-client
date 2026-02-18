import {
  fetchDailyCaseForUser,
  fetchRankcaseForUser,
  fetchInfoUser,
} from "../domain";
import { REWARDS_QUERY_KEYS } from "../constants";
import { useQuery, useMutation } from "@tanstack/react-query";
import type { DailyCaseRiskType } from "@/features/battles/types";

export function useFetchInfoUser(enabled: boolean) {
  return useQuery({
    queryKey: [REWARDS_QUERY_KEYS.REWARDS_INFO],
    queryFn: fetchInfoUser,
    enabled,
    staleTime: 1000 * 60 * 2,
    refetchOnWindowFocus: true,
  });
}

export function useClaimDailyCase() {
  return useMutation({
    mutationFn: (riskType: DailyCaseRiskType) =>
      fetchDailyCaseForUser(riskType),
  });
}

export function useFetchRankCase() {
  return useMutation({
    mutationFn: (caseId: number) => fetchRankcaseForUser(caseId),
  });
}
