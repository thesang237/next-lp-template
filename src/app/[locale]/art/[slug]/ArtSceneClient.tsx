'use client';

import type { FC } from 'react';
import { notFound, useParams } from 'next/navigation';

import { getArtSceneBySlug } from '@/constants/art-scenes';
import ArtScenePage from '@/modules/pages/ArtPage/ScenePage';
import { SDFShader01 } from '@/modules/pages/ArtPage/scenes';

const sceneComponents: Record<string, FC> = {
    'test-1': SDFShader01,
};

const ArtSceneClient: FC = () => {
    const params = useParams();
    const slug = params.slug as string;

    const scene = getArtSceneBySlug(slug);
    const SceneComponent = sceneComponents[slug];

    if (!scene || !SceneComponent) {
        notFound();
    }

    return (
        <ArtScenePage scene={scene}>
            <SceneComponent />
        </ArtScenePage>
    );
};

export default ArtSceneClient;
