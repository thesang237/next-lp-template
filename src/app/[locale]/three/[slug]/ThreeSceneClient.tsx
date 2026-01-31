'use client';

import type { FC } from 'react';
import { notFound, useParams } from 'next/navigation';

import { getThreeSceneBySlug } from '@/constants/three-scenes';
import ThreeScenePage from '@/modules/pages/ThreeJSPage/ScenePage';
import {
    RotatingCube,
    ParticleField,
    Shader01,
    TJSJFirstR3F,
    TJSJShader01,
    RagingSea,
    Revision01,
    Galaxy,
    Hologram,
    Firework,
    Lights,
    MouseEvent,
    XorLearn01,
} from '@/modules/pages/ThreeJSPage/scenes';

const sceneComponents: Record<string, FC> = {
    'rotating-cube': RotatingCube,
    'particle-field': ParticleField,
    'shader-01': Shader01,
    'tjsj-first-r3f': TJSJFirstR3F,
    'tjsj-shader-01': TJSJShader01,
    'raging-sea': RagingSea,
    'revision-01': Revision01,
    galaxy: Galaxy,
    hologram: Hologram,
    firework: Firework,
    lights: Lights,
    'mouse-event': MouseEvent,
    'xor-learn-01': XorLearn01,
};

const ThreeSceneClient: FC = () => {
    const params = useParams();
    const slug = params.slug as string;

    const scene = getThreeSceneBySlug(slug);
    const SceneComponent = sceneComponents[slug];

    if (!scene || !SceneComponent) {
        notFound();
    }

    return (
        <ThreeScenePage scene={scene}>
            <SceneComponent />
        </ThreeScenePage>
    );
};

export default ThreeSceneClient;
