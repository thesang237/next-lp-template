'use client';

import type { FC, ReactNode } from 'react';
import type { TextProps } from '@chakra-ui/react';
import { Text } from '@chakra-ui/react';
import clsx from 'clsx';

import { SplitType } from '@/components/animation/types';
import type { UseTypoMotionConfig } from '@/components/animation/Typo/hooks/useTypoMotion';
import useTypoMotion from '@/components/animation/Typo/hooks/useTypoMotion';
import {
  InitialVarsMotionWordsMap,
  InVarsMotionWordsMap,
  MotionWordsType,
} from '@/components/animation/Typo/Words/map';

type Props = TextProps & {
  config?: UseTypoMotionConfig;
  children: ReactNode;
  type?: MotionWordsType;
};

const MotionWords: FC<Props> = ({
  children,
  type = MotionWordsType.FADE_FROM_BOTTOM_CENTER,
  config,
  ...props
}) => {
  const { ref } = useTypoMotion({
    config: {
      ...config,
      splitType: 'words, lines',
      animateOnType: SplitType.WORDS,
      maskOnType: SplitType.LINES,
    },
    initVars: InitialVarsMotionWordsMap[type],
    inVars: InVarsMotionWordsMap[type],
  });

  return (
    <Text {...props} ref={ref} className={clsx('fix-split-text', props.className)}>
      {children}
    </Text>
  );
};

export default MotionWords;
