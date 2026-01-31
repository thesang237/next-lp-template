'use client';

import type { FC, ReactElement } from 'react';
import type { BoxProps } from '@chakra-ui/react';
import { Box } from '@chakra-ui/react';

import {
  InitialVarsMotionFadeMap,
  InVarsMotionFadeMap,
  MotionFadeDirection,
} from '@/components/animation/Box/Fade/map';
import type { UseBoxMotionConfig } from '@/components/animation/Box/hooks/useBoxMotion';
import useBoxMotion from '@/components/animation/Box/hooks/useBoxMotion';

type Props = BoxProps & {
  type?: MotionFadeDirection;
  config?: UseBoxMotionConfig;
  children: ReactElement;
};

const MotionFade: FC<Props> = ({
  type = MotionFadeDirection.BOTTOM,
  children,
  config,
  ...props
}) => {
  const { ref } = useBoxMotion({
    config,
    initVars: InitialVarsMotionFadeMap[type],
    inVars: InVarsMotionFadeMap[type],
  });

  return (
    <Box {...props} ref={ref}>
      {children}
    </Box>
  );
};

export default MotionFade;
