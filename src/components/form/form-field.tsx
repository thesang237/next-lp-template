import type { FC, ReactNode } from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';

import ErrorMessage from '@/components/form/error-message';

type Props = {
  label: string;
  required?: boolean;
  errorMessage?: string;
  children: ReactNode;
};

const FormField: FC<Props> = ({ label, required = false, errorMessage = '', children }) => {
  return (
    <Box display="flex" flexDirection="column" flex={1}>
      <Text as="label">
        {label} {required && <Text as="span">*</Text>}
      </Text>

      <Flex flexDirection="column" w="100%" h="100%">
        {children}
        <ErrorMessage message={errorMessage} />
      </Flex>
    </Box>
  );
};

export default FormField;
