import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";

export const useGetServerTime = () => {
  const { serverTime } = useAppStore(
    useShallow((state) => ({
      serverTime: state.serverTime,
    })),
  );

  return (
    serverTime.serverTime + (Date.now() - serverTime.lastServerTimeRequest)
  );
};
