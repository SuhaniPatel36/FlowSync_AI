import { useMediaQuery } from "./useMediaQuery";

/**
 * Custom hook to manage active layout modes (desktop vs mobile)
 * based on the 768px (md) breakpoint.
 */
export function useResponsiveLayout() {
  // Mobile layout applies to screens below 768px (max-width: 767px)
  const isMobile = useMediaQuery("(max-width: 767px)");
  const isTablet = useMediaQuery("(min-width: 768px) and (max-width: 1023px)");
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  return {
    isMobile,
    isTablet,
    isDesktop,
    breakpoint: isMobile ? "mobile" : isTablet ? "tablet" : "desktop"
  };
}
