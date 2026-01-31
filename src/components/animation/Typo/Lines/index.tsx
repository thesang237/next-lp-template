'use client';

import type { FC, ReactNode } from 'react';
import type { TextProps } from '@chakra-ui/react';
import { Text } from '@chakra-ui/react';
import clsx from 'clsx';

import { SplitType } from '@/components/animation/types';
import type { UseTypoMotionConfig } from '@/components/animation/Typo/hooks/useTypoMotion';
import useTypoMotion from '@/components/animation/Typo/hooks/useTypoMotion';
import {
  InitialVarsMotionLinesMap,
  InVarsMotionLinesMap,
  MotionLinesType,
} from '@/components/animation/Typo/Lines/map';

type Props = TextProps & {
  children: ReactNode;
  config?: UseTypoMotionConfig;
  type?: MotionLinesType;
};

const MotionLines: FC<Props> = ({
  children,
  type = MotionLinesType.FADE_FROM_BOTTOM,
  config,
  ...props
}) => {
  const { ref } = useTypoMotion({
    config: {
      ...config,
      splitType: 'lines',
      animateOnType: SplitType.LINES,
      maskOnType: SplitType.LINES,
    },
    initVars: InitialVarsMotionLinesMap[type],
    inVars: InVarsMotionLinesMap[type],
  });

  return (
    <Text {...props} ref={ref} className={clsx('fix-split-text', props.className)}>
      {children}
    </Text>
  );
};

export default MotionLines;
