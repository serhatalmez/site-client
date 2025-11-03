import { useEffect, useMemo, useRef, useState } from "react";

import { isBrowser } from "@/utils/is-browser";

export function useDeviceSize() {
  const width = useMemo(() => (isBrowser() ? window.innerWidth : null), []);

  const [isMobile, setIsMobile] = useState(
    width !== null ? width < 768 : false,
  );
  const [isTablet, setIsTablet] = useState(
    width !== null ? width >= 768 && width < 1280 : false,
  );

  const prevWidth = useRef(0);

  useEffect(() => {
    if (isBrowser()) {
      const check = () => {
        const width = window.innerWidth;
        if (width !== prevWidth.current) {
          const mobile = width < 768;
          const tablet = width >= 768 && width < 1280;

          if (mobile !== isMobile) {
            setIsMobile(mobile);
          }
          if (tablet !== isTablet) {
            setIsTablet(tablet);
          }

          prevWidth.current = width;
        }
      };

      check(); // Initial check

      window.addEventListener("resize", check);
      return () => window.removeEventListener("resize", check);
    }
  }, []);

  return { isMobile, isTablet, isDesktop: !isMobile && !isTablet };
}
