"use client";

import { useQuery } from "@tanstack/react-query";

import { getSwappedWidgetUrl } from "@/features/wallet/domain";

import { Button } from "../../ui/button";

interface SwappedIframeProps {
  toggled: boolean;
  onBack: () => void;
  method?: string;
  countryCode?: string;
}

const SwappedIframe = ({
  toggled,
  onBack,
  method,
  countryCode,
}: SwappedIframeProps) => {
  const {
    data: widget,
    isFetching,
    isError,
  } = useQuery({
    queryKey: ["GET_SWAPPED_WIDGET_URL"],
    queryFn: () => getSwappedWidgetUrl(method, countryCode),
    enabled: toggled,
    refetchOnWindowFocus: false,
  });

  if (!toggled) return null;

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex w-full">
        <Button variant="secondary" className="w-fit px-3" onClick={onBack}>
          Back
        </Button>
      </div>
      {!isFetching && !isError && widget?.data?.url && (
        <iframe
          src={widget?.data?.url}
          className="h-[660px] w-full rounded border-0"
          referrerPolicy="no-referrer"
          allow="payment *; clipboard-write"
        />
      )}
    </div>
  );
};

export default SwappedIframe;
