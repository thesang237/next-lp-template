'use client';
import * as THREE from 'three';
import type { FC, ReactNode } from 'react';
import { Box, Container, Heading, HStack } from '@chakra-ui/react';
import Link from 'next/link';
import { useLocale } from 'next-intl';
import { ArrowLeft } from 'lucide-react';
import { Canvas } from '@react-three/fiber';

import type { SceneMetadata } from '@/types/scene';

import styles from './ScenePage.module.scss';

type Props = {
    scene: SceneMetadata;
    children: ReactNode;
};

const ArtScenePage: FC<Props> = ({ scene, children }) => {
    const locale = useLocale();

    return (
        <Box className={styles.page}>
            <Box className={styles.header}>
                <Container maxW="1400px">
                    <HStack w="full" justifyContent="space-between" align="center">
                        <Link href={`/${locale}/art`} className={styles.backLink}>
                            <ArrowLeft size={20} />
                            <span>Back to all experiments</span>
                        </Link>

                        <Heading as="h1" size="lg" color="white">
                            {scene.title}
                        </Heading>
                        <span className={styles.backLink}>Created: {scene.createdAt}</span>
                    </HStack>
                </Container>
            </Box>

            <Box className={styles.canvasWrapper}>
                <Canvas
                    className={styles.canvas}
                    gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, outputColorSpace: THREE.SRGBColorSpace }}
                    camera={{ fov: 100, near: 0.1, far: 200, position: [0, 0, 5] }}
                    dpr={[1, 2]}
                >
                    {children}
                </Canvas>
            </Box>
        </Box>
    );
};

export default ArtScenePage;
