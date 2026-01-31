'use client';

import type { FC, RefObject } from 'react';
import { useImperativeHandle, useRef } from 'react';
import type { BoxProps } from '@chakra-ui/react';
import { Box, Button } from '@chakra-ui/react';

import AllInOne from '@/components/ui/all-in-one';
import SvgImage from '@/components/ui/svg-image';
import { Layout, ZIndex } from '@/constants/vars';

export type ModalRef = {
  show: () => void;
  hide: () => void;
};
export type ModalProps = BoxProps & {
  ref?: RefObject<ModalRef | null>;
  onClickOutside?: () => void;
};
export type ModalOverlayProps = BoxProps;

export type ModalContentRef = {
  show: () => void;
  hide: () => void;
};
export type ModalContentProps = BoxProps & {
  ref?: RefObject<ModalContentRef | null>;
  fullWidth?: boolean;
  defaultActive?: boolean;
  closeable?: boolean;
  onClose?: () => void;
};

const Overlay: FC<ModalOverlayProps> = ({ ...props }) => {
  return <Box position="fixed" inset="0" opacity={0.75} {...props} />;
};

const Content: FC<ModalContentProps> = ({
  fullWidth = false,
  children,
  ref,
  defaultActive,
  closeable,
  onClose,
  ...props
}) => {
  const contentRef = useRef<HTMLDivElement>(null);

  useImperativeHandle(ref, () => ({
    show: () => {
      // contentRef.current?.classList.toggle('active', true);
    },
    hide: () => {
      // contentRef.current?.classList.toggle('active', false);
    },
  }));

  return (
    <Box px={fullWidth ? 0 : Layout.PADDING_X} w="100%">
      <Box
        w={{ base: '100%', sm: 'max-content' }}
        h="max-content"
        maxW="100%"
        className={`${defaultActive ? 'active' : ''}`}
        position="relative"
        // visibility="hidden"
        // transition={`visibility ${TransitionDuration.ACTIVE} linear`}
        visibility="visible"
        css={{
          '&.active': {
            visibility: 'visible',
            transition: 'visibility 0s',
          },
        }}
        ref={contentRef}
        {...props}
      >
        {closeable && (
          <Button
            position="absolute"
            w="2rem"
            h="2rem"
            display="flex"
            justifyContent="center"
            alignItems="center"
            onClick={onClose}
          >
            <SvgImage src="/icons/close.svg" fill alt="close" />
          </Button>
        )}

        {children}
      </Box>
    </Box>
  );
};

const Modal: FC<ModalProps> & {
  Content: FC<ModalContentProps>;
  Overlay: FC<ModalOverlayProps>;
} = ({ ref, children, onClickOutside, ...props }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useImperativeHandle(ref, () => ({
    show: () => {
      // wrapperRef.current?.classList.toggle('active', true);
      // contentRef.current?.classList.toggle('active', true);
    },
    hide: () => {
      // wrapperRef.current?.classList.toggle('active', false);
      // contentRef.current?.classList.toggle('active', false);
    },
  }));

  return (
    <AllInOne
      placeItems="center"
      placeContent="center"
      position="fixed"
      inset="0"
      zIndex={ZIndex.MODAL}
      // pointerEvents="none"
      // bg="rgba(0, 0, 0, 0.0)"
      // backdropFilter="blur(0px)"
      // transition={`background-color ${TransitionDuration.ACTIVE}, backdrop-filter ${TransitionDuration.ACTIVE}`}
      pointerEvents="auto"
      ref={wrapperRef}
      css={{
        '&.active': {
          pointerEvents: 'auto',
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          backdropFilter: 'blur(4px)',
        },
      }}
      {...props}
    >
      <Overlay onClick={onClickOutside} />

      <AllInOne
        overflow="hidden"
        placeItems="center"
        placeContent="center"
        position="relative"
        w={{ base: '100%', sm: 'max-content' }}
        maxW="100%"
        h="max-content"
        maxH="100%"
        // transition={`transform ${TransitionDuration.ACTIVE}, opacity ${TransitionDuration.ACTIVE}`}
        // willChange="transform, opacity"
        // transform="translateY(3.2rem)"
        // opacity={0}
        opacity={1}
        transform="translateY(0px)"
        css={{
          '&.active': {
            opacity: 1,
            transform: 'translateY(0px)',
          },
        }}
        ref={contentRef}
      >
        {children}
      </AllInOne>
    </AllInOne>
  );
};

Modal.displayName = 'Modal';

Modal.Content = Content;
Modal.Content.displayName = 'ModalContent';

Modal.Overlay = Overlay;
Modal.Overlay.displayName = 'ModalOverlay';

export default Modal;
