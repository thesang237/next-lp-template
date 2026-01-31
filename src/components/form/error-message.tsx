import type { FC } from 'react';
import { Text } from '@chakra-ui/react';

type Props = {
  message: string;
};

const ErrorMessage: FC<Props> = ({ message }) => {
  return <Text>{message}</Text>;
};

export default ErrorMessage;
