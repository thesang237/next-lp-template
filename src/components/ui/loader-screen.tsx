import type { FC } from 'react';
import { Box, Text } from '@chakra-ui/react';
import { Loader } from 'lucide-react';

import { Animations } from '@/constants/vars';

type Props = {
  message?: string;
};

const LoaderScreen: FC<Props> = ({ message = 'Loading...' }) => {
  return (
    <Box
      flex={1}
      position="fixed"
      top={0}
      left={0}
      right={0}
      bottom={0}
      zIndex={1000}
      w="100vw"
      h="100vh"
      display="flex"
      justifyContent="center"
      alignItems="center"
      flexDirection="column"
    >
      <Loader
        size={24}
        style={{
          display: 'block',
          margin: '0 auto',
          animation: Animations.SPIN,
        }}
      />

      <Text>{message}</Text>
    </Box>
  );
};

export default LoaderScreen;
