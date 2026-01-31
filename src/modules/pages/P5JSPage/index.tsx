'use client';

import type { FC } from 'react';
import { Box, Container, Grid, Heading, Text, VStack } from '@chakra-ui/react';
import Link from 'next/link';
import { useLocale } from 'next-intl';

import { p5Sketches } from '@/constants/p5-sketches';

import styles from './P5JSPage.module.scss';

const P5JSPage: FC = () => {
    const locale = useLocale();

    return (
        <Box className={styles.page}>
            <Container maxW="1400px" py={20}>
                <VStack gap={12} align="stretch">
                    <VStack gap={4} align="center" textAlign="center">
                        <Heading
                            as="h1"
                            size="4xl"
                            bgGradient="to-r"
                            gradientFrom="#f472b6"
                            gradientTo="#fb923c"
                            bgClip="text"
                            fontWeight="bold"
                        >
                            p5.js Sketches
                        </Heading>
                        <Text color="gray.400" fontSize="lg" maxW="600px">
                            A collection of creative coding experiments and generative art built with p5.js.
                        </Text>
                    </VStack>

                    <Grid
                        templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }}
                        gap={6}
                    >
                        {p5Sketches.map((sketch) => (
                            <Link key={sketch.slug} href={`/${locale}/p5/${sketch.slug}`}>
                                <Box className={styles.card}>
                                    <Box className={styles.cardPreview}>
                                        <Text className={styles.previewText}>🎨</Text>
                                    </Box>
                                    <VStack p={5} gap={2} align="stretch">
                                        <Heading as="h3" size="md" color="white">
                                            {sketch.title}
                                        </Heading>
                                        <Text color="gray.400" fontSize="sm">
                                            {sketch.description}
                                        </Text>
                                        <Text color="gray.500" fontSize="xs">
                                            {sketch.createdAt}
                                        </Text>
                                    </VStack>
                                </Box>
                            </Link>
                        ))}
                    </Grid>
                </VStack>
            </Container>
        </Box>
    );
};

export default P5JSPage;
