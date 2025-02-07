import { create } from "zustand";

import type { IAffiliate } from "./types";

interface IAffiliatesStore {
  affiliate: IAffiliate | null;
  loading: boolean;
  start: string;
  end: string;
}

const useAffiliatesStore = create<IAffiliatesStore>((set) => ({
  affiliate: null,
  loading: true,
  start: "2020-1-1",
  end: "2100-1-1",
}));

export { useAffiliatesStore };
