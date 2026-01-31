'use client';

import type { FC, ReactNode } from 'react';
import {
  ChakraProvider as CkProvider,
  createSystem,
  defaultBaseConfig,
  defineConfig,
} from '@chakra-ui/react';

import { Breakpoints } from '@/constants/breakpoints';

type Props = {
  children: ReactNode;
};

const customConfig = defineConfig({
  cssVarsPrefix: 'ck',
  utilities: {},
  theme: {
    breakpoints: {
      sm: `${Breakpoints.MIN_TABLET}px`,
      md: `${Breakpoints.MIN_LAPTOP}px`,
    },
  },
});

const optimizedSystem = createSystem(defaultBaseConfig, customConfig);

export const ChakraProvider: FC<Props> = ({ children }) => {
  return <CkProvider value={optimizedSystem}>{children}</CkProvider>;
};
