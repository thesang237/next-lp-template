import type { FC } from 'react';
import type { Metadata } from 'next';

import { getArtSceneBySlug, artScenes } from '@/constants/art-scenes';
import type { PagePropsBase } from '@/types/page';
import { extractMetadata } from '@/utils/metadata';

import ArtSceneClient from './ArtSceneClient';

type Props = PagePropsBase & {
    params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
    return artScenes.map((scene) => ({
        slug: scene.slug,
    }));
}

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
    const { locale, slug } = await params;
    const scene = getArtSceneBySlug(slug);

    return extractMetadata({
        metadataBase: {
            title: scene?.title || 'Scene',
            description: scene?.description || 'An art experiment',
        },
        locale,
    });
};

const Page: FC<Props> = () => {
    return <ArtSceneClient />;
};

export default Page;
