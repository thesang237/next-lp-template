import type { SceneMetadata } from '@/types/scene';

export const threeScenes: SceneMetadata[] = [
    {
        slug: 'rotating-cube',
        title: 'Rotating Cube',
        description: 'A mesmerizing 3D cube with smooth rotation and dynamic lighting effects.',
        createdAt: '2025-12-25',
    },
    {
        slug: 'particle-field',
        title: 'Particle Field',
        description: 'An interactive particle system creating beautiful flowing patterns.',
        createdAt: '2025-12-25',
    },
    {
        slug: 'shader-01',
        title: 'Shader 01',
        description: 'A mesmerizing 3D cube with smooth rotation and dynamic lighting effects.',
        createdAt: '2025-12-27',
    },
    {
        slug: 'tjsj-first-r3f',
        title: 'TJSJ First R3F',
        description: 'A mesmerizing 3D cube with smooth rotation and dynamic lighting effects.',
        createdAt: '2025-12-27',
    },
    {
        slug: 'tjsj-shader-01',
        title: 'TJSJ Shader 01',
        description: 'A mesmerizing 3D cube with smooth rotation and dynamic lighting effects.',
        createdAt: '2025-12-31',
    },
    {
        slug: 'raging-sea',
        title: 'Raging Sea',
        description: 'A simple plane geometry with red RawShaderMaterial.',
        createdAt: '2026-01-07',
    },
    {
        slug: 'revision-01',
        title: 'Revision 01',
        description: 'A basic plane with shaderMaterial for shader experimentation.',
        createdAt: '2026-01-08',
    },
    {
        slug: 'galaxy',
        title: 'Galaxy',
        description: 'A galaxy-themed plane with custom shader material effects.',
        createdAt: '2026-01-09',
    },
    {
        slug: 'hologram',
        title: 'Hologram',
        description: 'A hologram-themed plane with custom shader material effects.',
        createdAt: '2026-01-12',
    },
    {
        slug: 'firework',
        title: 'Firework',
        description: 'A plain cube scene for firework experimentation.',
        createdAt: '2026-01-12',
    },
    {
        slug: 'lights',
        title: 'Lights',
        description: 'A lighting experimentation scene with interactive controls.',
        createdAt: '2026-01-19',
    },
    {
        slug: 'mouse-event',
        title: 'Mouse Event',
        description: 'A simple scene for mouse event and raycasting experimentation.',
        createdAt: '2026-01-28',
    },
    {
        slug: 'xor-learn-01',
        title: 'XOR Learn 01',
        description: 'A 3:4 plane with red shader material for XOR learning experiments.',
        createdAt: '2026-01-29',
    },
];

export const getThreeSceneBySlug = (slug: string): SceneMetadata | undefined => {
    return threeScenes.find((scene) => scene.slug === slug);
};
