import { useMediaQuery } from "react-responsive";

export function useDeviceSize() {
  const isMobile = useMediaQuery({ maxWidth: 767 });
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1279 });

  return { isMobile, isTablet, isDesktop: !isMobile && !isTablet };
}
