'use client';

import ReactMarkdown from 'react-markdown';
import { Box } from '@chakra-ui/react/box';
import { Portal } from '@chakra-ui/react/portal';
import { Text } from '@chakra-ui/react/text';
import { createToaster, Toast, Toaster as ChakraToaster } from '@chakra-ui/react/toast';
import rehypeRaw from 'rehype-raw';
import remarkBreaks from 'remark-breaks';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';

export const toaster = createToaster({
  placement: 'bottom-end',
  pauseOnPageIdle: true,
  duration: 3_000,
  overlap: false,
  gap: 8,
  offsets: {
    bottom: '2rem',
    right: '2rem',
    top: '2rem',
    left: '2rem',
  },
});

export const Toaster = () => {
  return (
    <Portal>
      <ChakraToaster toaster={toaster} insetInline={{ mdDown: '1.2rem' }}>
        {(toast) => (
          <Toast.Root
            display="flex"
            alignItems="center"
            transform="translateY(calc(var(--offset) * -1))"
          >
            <Box flex={1} display="flex" flexDirection="column">
              <Text>{toast.title}</Text>

              <Text as="div">
                {!!toast.description && typeof toast.description === 'string' && (
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm, remarkBreaks, remarkMath]}
                    rehypePlugins={[rehypeRaw]}
                  >
                    {toast.description as string}
                  </ReactMarkdown>
                )}

                {!!toast.description && typeof toast.description !== 'string' && toast.description}
              </Text>
            </Box>

            {/* {toast.action && <Toast.ActionTrigger>{toast.action.label}</Toast.ActionTrigger>}
            {toast.closable && <Toast.CloseTrigger />} */}
          </Toast.Root>
        )}
      </ChakraToaster>
    </Portal>
  );
};
