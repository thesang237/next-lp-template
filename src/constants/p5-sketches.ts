import type { SceneMetadata } from '@/types/scene';

export const p5Sketches: SceneMetadata[] = [
    {
        slug: 'sine-wave',
        title: 'Sine Wave',
        description: 'A beautiful animated sine wave visualization with dynamic motion.',
        createdAt: '2025-12-25',
    },
    {
        slug: 'flow-field',
        title: 'Flow Field',
        description: 'Perlin noise-based flow field creating mesmerizing particle movements.',
        createdAt: '2025-12-25',
    },
];

export const getP5SketchBySlug = (slug: string): SceneMetadata | undefined => {
    return p5Sketches.find((sketch) => sketch.slug === slug);
};
