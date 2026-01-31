'use client';

import type { FC, ReactNode } from 'react';
import type { TextProps } from '@chakra-ui/react';
import { Text } from '@chakra-ui/react';
import clsx from 'clsx';

import { SplitType } from '@/components/animation/types';
import {
  InitialVarsMotionCharsMap,
  InVarsMotionCharsMap,
  MotionCharsType,
} from '@/components/animation/Typo/Chars/map';
import type { UseTypoMotionConfig } from '@/components/animation/Typo/hooks/useTypoMotion';
import useTypoMotion from '@/components/animation/Typo/hooks/useTypoMotion';

type Props = TextProps & {
  config?: UseTypoMotionConfig;
  children: ReactNode;
  type?: MotionCharsType;
};

const MotionChars: FC<Props> = ({
  children,
  type = MotionCharsType.FADE_FROM_BOTTOM_CENTER,
  config,
  ...props
}) => {
  const { ref } = useTypoMotion({
    config: {
      ...config,
      splitType: 'chars',
      animateOnType: SplitType.CHARS,
      maskOnType: SplitType.LINES,
    },
    initVars: InitialVarsMotionCharsMap[type],
    inVars: InVarsMotionCharsMap[type],
  });

  return (
    <Text {...props} ref={ref} className={clsx('fix-split-text', props.className)}>
      {children}
    </Text>
  );
};

export default MotionChars;
