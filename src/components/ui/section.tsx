import type { FC, RefObject } from 'react';
import type { BoxProps } from '@chakra-ui/react';
import { Box, Grid } from '@chakra-ui/react';

import { Layout } from '@/constants/vars';

type Props = BoxProps & {
  ref?: RefObject<HTMLDivElement | null>;
};

const Section: FC<Props> & { Content: FC<Props> } = ({ children, ref, ...props }) => {
  return (
    <Box as="section" ref={ref} {...props}>
      {children}
    </Box>
  );
};

const SectionContent: FC<Props> = ({ children, ref, ...props }) => {
  return (
    <Grid
      as="div"
      ref={ref}
      templateColumns={`repeat(${Layout.GRID_COLUMNS}, 1fr)`}
      columnGap={Layout.GRID_GAP}
      {...props}
    >
      {children}
    </Grid>
  );
};

Section.Content = SectionContent;
Section.displayName = 'Section';
SectionContent.displayName = 'SectionContent';

export default Section;
