'use client';

import type { FC } from 'react';
import { Box, Container, Grid, Heading, Text, VStack } from '@chakra-ui/react';
import Link from 'next/link';
import { useLocale } from 'next-intl';

import { threeScenes } from '@/constants/three-scenes';

import styles from './ThreeJSPage.module.scss';

const ThreeJSPage: FC = () => {
    const locale = useLocale();

    return (
        <Box className={styles.page}>
            <Container maxW="1400px" py={20}>
                <VStack gap={12} align="stretch">
                    <VStack gap={4} align="center" textAlign="center">
                        <Heading as="h1" size="4xl" fontWeight="bold" color="#0084ffff">
                            Three.js Experiments
                        </Heading>
                        <Text color="gray.400" fontSize="md" maxW="600px">
                            A collection of interactive 3D scenes and experiments built with Three.js and React
                            Three Fiber.
                        </Text>
                    </VStack>

                    <Grid
                        templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }}
                        gap={6}
                    >
                        {threeScenes.map((scene) => (
                            <Link key={scene.slug} href={`/${locale}/three/${scene.slug}`}>
                                <Box className={styles.card}>
                                    <Box className={styles.cardPreview}>
                                        <Text className={styles.previewText}>🎮</Text>
                                    </Box>
                                    <VStack p={5} gap={2} align="stretch">
                                        <Heading as="h3" size="lg" color="white">
                                            {scene.title}
                                        </Heading>
                                        <Text color="gray" fontSize="sm">
                                            {scene.description}
                                        </Text>
                                        <Text color="gray" fontSize="xs">
                                            {scene.createdAt}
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

export default ThreeJSPage;
