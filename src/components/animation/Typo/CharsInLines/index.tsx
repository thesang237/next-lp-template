'use client';

import type { FC, ReactNode } from 'react';
import type { TextProps } from '@chakra-ui/react';
import { Text } from '@chakra-ui/react';
import clsx from 'clsx';
import gsap from 'gsap';

import { SplitType } from '@/components/animation/types';
import {
  InitialVarsMotionCharsInLinesMap,
  InVarsMotionCharsInLinesMap,
  MotionCharsInLinesType,
} from '@/components/animation/Typo/CharsInLines/map';
import type { UseTypoMotionConfig } from '@/components/animation/Typo/hooks/useTypoMotion';
import useTypoMotion from '@/components/animation/Typo/hooks/useTypoMotion';

type Props = TextProps & {
  config?: UseTypoMotionConfig;
  children: ReactNode;
  type?: MotionCharsInLinesType;
};

const MotionCharsInLines: FC<Props> = ({
  children,
  type = MotionCharsInLinesType.FADE_FROM_BOTTOM_CENTER,
  config,
  ...props
}) => {
  const { ref } = useTypoMotion({
    config: {
      ...config,
      splitType: 'chars, words, lines',
      animateOnType: SplitType.CHARS,
      maskOnType: SplitType.LINES,
    },
    initVars: InitialVarsMotionCharsInLinesMap[type],
    animateIn: ({ splitInstanceRef, inVars }) => {
      const lines = splitInstanceRef?.[SplitType.LINES] ?? [];

      const { scrollTrigger, onStart, onComplete } = inVars ?? {};

      const tl = gsap.timeline({
        scrollTrigger,
        onStart,
        onComplete,
      });

      lines.forEach((line, index) => {
        const charsInLine = line.querySelectorAll('.char');

        tl.to(
          charsInLine,
          {
            duration: 1.6,
            ease: 'power3.out',
            stagger: 0.2,
            ...InVarsMotionCharsInLinesMap[type],
          },
          '<' + (index * 0.2).toString()
        );
      });

      return tl;
    },
  });

  return (
    <Text {...props} ref={ref} className={clsx('fix-split-text', props.className)}>
      {children}
    </Text>
  );
};

export default MotionCharsInLines;
