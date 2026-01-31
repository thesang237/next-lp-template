import { createNavigation } from 'next-intl/navigation';
import type { LinkProps } from '@chakra-ui/react';
import { Span } from '@chakra-ui/react';

import { routing } from './routing';

// Lightweight wrappers around Next.js' navigation
// APIs that consider the routing configuration
const { Link: I18nLink, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);

export { getPathname, redirect, usePathname, useRouter };

export const Link = ({ children, href, ...props }: LinkProps) => {
  return (
    <I18nLink passHref href={href ?? '#'}>
      <Span {...props}>{children}</Span>
    </I18nLink>
  );
};
