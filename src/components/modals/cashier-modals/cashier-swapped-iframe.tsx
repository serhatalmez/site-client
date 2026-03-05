"use client";

import { useQuery } from "@tanstack/react-query";

import { useDeviceSize } from "@/features/app/hooks/useMobile";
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
  const { isMobile, isTablet } = useDeviceSize();

  if (!toggled) return null;

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex w-full">
        <Button variant="secondary" className="w-fit px-3" onClick={onBack}>
          Back
        </Button>
      </div>

      {!isFetching && !isError && widget?.data?.url && (
        <div className="relative w-full">
          <iframe
            src={widget?.data?.url}
            className={`h-[560px] w-full rounded-sm border-0 ${isMobile ? "h-[calc(100dvh-220px)]" : ""} ${isTablet ? "h-[calc(100dvh-240px)]" : ""}`}
            allow="accelerometer; autoplay; camera; encrypted-media; gyroscope; payment; clipboard-read; clipboard-write"
          />
        </div>
      )}
    </div>
  );
};

export default SwappedIframe;
