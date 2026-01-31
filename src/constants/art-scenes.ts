import type { SceneMetadata } from '@/types/scene';

export const artScenes: SceneMetadata[] = [
    {
        slug: 'test-1',
        title: 'SDF Pattern 01',
        description: 'Animated colorful pattern using 2D Signed Distance Functions inspired by Kishimisu.',
        createdAt: '2025-12-31',
    },
    {
        slug: 'learn-1',
        title: 'Three.js Journey Shaders - 01',
        description: 'Three.js Journey Shaders - 01',
        createdAt: '2025-12-31',
    },
];

export const getArtSceneBySlug = (slug: string): SceneMetadata | undefined => {
    return artScenes.find((scene) => scene.slug === slug);
};
