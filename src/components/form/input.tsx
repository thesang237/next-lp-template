import type { FC, ReactElement, RefObject } from 'react';
import { Box, Input, type InputProps } from '@chakra-ui/react';

type Props = InputProps & {
  ref?: RefObject<HTMLInputElement | null>;
  suffix?: ReactElement;
};

const InputBase: FC<Props> = ({ ref, suffix, ...props }) => {
  return (
    <Box display="flex" alignItems="center" justifyContent="space-between" position="relative">
      <Input {...props} ref={ref} />

      {suffix}
    </Box>
  );
};

export default InputBase;
