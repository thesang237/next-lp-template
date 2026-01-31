'use client';

import type { FC, ReactNode } from 'react';
import { Box, Container, Heading, Text, VStack } from '@chakra-ui/react';
import Link from 'next/link';
import { useLocale } from 'next-intl';
import { ArrowLeft } from 'lucide-react';

import type { SceneMetadata } from '@/types/scene';

import styles from './P5JSPage.module.scss';

type Props = {
    sketch: SceneMetadata;
    children: ReactNode;
};

const P5SketchPage: FC<Props> = ({ sketch, children }) => {
    const locale = useLocale();

    return (
        <Box className={styles.page} display="flex" flexDirection="column">
            <Box className={styles.header}>
                <Container maxW="1400px">
                    <VStack gap={4} align="stretch">
                        <Link href={`/${locale}/p5`} className={styles.backLink}>
                            <ArrowLeft size={20} />
                            <span>Back to all sketches</span>
                        </Link>
                        <VStack gap={2} align="start">
                            <Heading as="h1" size="2xl" color="white">
                                {sketch.title}
                            </Heading>
                            <Text color="gray.400">{sketch.description}</Text>
                            <Text color="gray.500" fontSize="sm">
                                Created: {sketch.createdAt}
                            </Text>
                        </VStack>
                    </VStack>
                </Container>
            </Box>

            <Box className={styles.canvasWrapper}>{children}</Box>
        </Box>
    );
};

export default P5SketchPage;
