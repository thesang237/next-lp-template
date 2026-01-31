'use client';

import type { FC } from 'react';
import type { ImageProps } from 'next/image';
import type { BoxProps } from '@chakra-ui/react';

import AllInOne from '@/components/ui/all-in-one';
import PreloadImage from '@/components/ui/preload-image';

type Props = {
  wrapperProps?: BoxProps;
  imageProps?: ImageProps;
};

const PreloadImagePlaceholder: FC<Props> = ({ wrapperProps, imageProps }) => {
  return (
    <AllInOne position="relative" borderRadius="inherit" overflow="hidden" {...wrapperProps}>
      <PreloadImage
        {...imageProps}
        src={imageProps?.src || `https://placehold.co/1920x1080`}
        alt={imageProps?.alt || 'placeholder'}
        fill
      />
    </AllInOne>
  );
};

export default PreloadImagePlaceholder;
