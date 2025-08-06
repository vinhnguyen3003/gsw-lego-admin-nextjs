import { useMediaQuery } from "react-responsive";
import { useMemo } from "react";

import { BREAKPOINT, MEDIA_QUERY } from "@/constants/common";

export const useBreakpoints = () => {
  const isMobile = useMediaQuery({ maxWidth: MEDIA_QUERY.MD - 1 });
  const isTablet = useMediaQuery({
    minWidth: MEDIA_QUERY.MD,
    maxWidth: MEDIA_QUERY.LG - 1,
  });
  const isDesktop = useMediaQuery({ minWidth: MEDIA_QUERY.LG });

  const currentBreakpoint = useMemo(() => {
    switch (true) {
      case isDesktop:
        return BREAKPOINT.DESKTOP;
      case isTablet:
        return BREAKPOINT.TABLET;
      default:
        return BREAKPOINT.MOBILE;
    }
  }, [isDesktop, isTablet]);

  return {
    isMobile,
    isTablet,
    isDesktop,
    currentBreakpoint,
  };
};
