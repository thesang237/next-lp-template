import type { FC } from 'react';
import type { Metadata } from 'next';

import { getThreeSceneBySlug, threeScenes } from '@/constants/three-scenes';
import type { PagePropsBase } from '@/types/page';
import { extractMetadata } from '@/utils/metadata';

import ThreeSceneClient from './ThreeSceneClient';

type Props = PagePropsBase & {
    params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
    return threeScenes.map((scene) => ({
        slug: scene.slug,
    }));
}

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
    const { locale, slug } = await params;
    const scene = getThreeSceneBySlug(slug);

    return extractMetadata({
        metadataBase: {
            title: scene?.title || 'Scene',
            description: scene?.description || 'A Three.js scene',
        },
        locale,
    });
};

const Page: FC<Props> = () => {
    return <ThreeSceneClient />;
};

export default Page;
