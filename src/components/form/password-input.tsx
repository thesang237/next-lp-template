'use client';

import type { FC } from 'react';
import { Box } from '@chakra-ui/react';

import InputBase from '@/components/form/input';
import SvgImage from '@/components/ui/svg-image';
import useToggle from '@/hooks/useToggle';

type Props = {
  name?: string;
  placeholder?: string;
  autoComplete?: string;
};

const PasswordInput: FC<Props> = ({ name, placeholder, autoComplete }) => {
  const [isShowPassword, toggleShowPassword] = useToggle();

  return (
    <Box position="relative">
      <InputBase
        name={name}
        placeholder={placeholder}
        type={isShowPassword ? 'text' : 'password'}
        w="100%"
        autoComplete={autoComplete}
      />
      <Box
        position="absolute"
        top={0}
        bottom={0}
        right="1.6rem"
        m="auto 0"
        w="2rem"
        h="2rem"
        aspectRatio="1/1"
        css={{
          '& img': {
            width: '100%',
            height: '100%',
          },
          cursor: 'pointer',
        }}
        onClick={toggleShowPassword}
      >
        <SvgImage
          fill
          src={isShowPassword ? '/icons/password-closed.svg' : '/icons/password-open.svg'}
          alt={isShowPassword ? 'Hide password' : 'Show password'}
        />
      </Box>
    </Box>
  );
};

export default PasswordInput;
