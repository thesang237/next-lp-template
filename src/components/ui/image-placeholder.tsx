import type { FC } from 'react';
import type { ImageProps } from 'next/image';
import type { BoxProps } from '@chakra-ui/react';

import AllInOne from '@/components/ui/all-in-one';
import QualityImage from '@/components/ui/quality-image';

type Props = {
  wrapperProps?: BoxProps;
  imageProps?: ImageProps;
};

const ImagePlaceholder: FC<Props> = ({ wrapperProps, imageProps }) => {
  return (
    <AllInOne position="relative" borderRadius="inherit" overflow="hidden" {...wrapperProps}>
      <QualityImage
        {...imageProps}
        src={imageProps?.src || `https://placehold.co/1920x1080`}
        alt={imageProps?.alt || 'placeholder'}
        fill
      />
    </AllInOne>
  );
};

export default ImagePlaceholder;
