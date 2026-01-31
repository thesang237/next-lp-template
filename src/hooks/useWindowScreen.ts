'use client';

import { useMemo } from 'react';
import { useMediaQuery } from '@chakra-ui/react';

import { Breakpoints } from '@/constants/breakpoints';

const useWindowScreen = () => {
  const [isTablet, isLaptop] = useMediaQuery(
    [
      `(min-width: ${Breakpoints.MIN_TABLET}px) and (max-width: ${Breakpoints.MIN_LAPTOP - 1}px)`,
      `(min-width: ${Breakpoints.MIN_LAPTOP}px)`,
    ],
    {
      ssr: true,
      fallback: [false, false],
    }
  );

  const isMobile = useMemo(() => !isTablet && !isLaptop, [isTablet, isLaptop]);

  return {
    isTablet,
    isLaptop,
    isMobile,
  };
};

export default useWindowScreen;
