import type { FC, ReactNode } from 'react';
import Scrollbars from 'react-custom-scrollbars-2';
import type { BoxProps } from '@chakra-ui/react/box';
import { Box } from '@chakra-ui/react/box';

type Props = {
  children: ReactNode;
  wrapperProps?: BoxProps;
  innerProps?: BoxProps;
};

const Scroller: FC<Props> = ({ children, innerProps, wrapperProps }) => {
  return (
    <Box {...wrapperProps}>
      <Scrollbars
        data-lenis-prevent
        style={{ width: '100%', height: '100%' }}
        renderThumbVertical={(style, ...props) => (
          <Box
            {...style}
            {...props}
            mx="auto"
            my="8px !important"
            w="3px !important"
            borderRadius={'9999px'}
            zIndex={1000}
          />
        )}
        renderTrackHorizontal={(style, ...props) => (
          <Box {...style} {...props} w="3px !important" borderRadius={'9999px'} zIndex={1000} />
        )}
        renderView={(style, ...props) => <Box {...style} {...innerProps} {...props} />}
      >
        {children}
      </Scrollbars>

      {wrapperProps?.children}
    </Box>
  );
};

export default Scroller;
