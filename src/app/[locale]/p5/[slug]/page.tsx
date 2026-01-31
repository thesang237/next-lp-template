import type { FC } from 'react';
import type { Metadata } from 'next';

import { getP5SketchBySlug, p5Sketches } from '@/constants/p5-sketches';
import type { PagePropsBase } from '@/types/page';
import { extractMetadata } from '@/utils/metadata';

import P5SketchClient from './P5SketchClient';

type Props = PagePropsBase & {
    params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
    return p5Sketches.map((sketch) => ({
        slug: sketch.slug,
    }));
}

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
    const { locale, slug } = await params;
    const sketch = getP5SketchBySlug(slug);

    return extractMetadata({
        metadataBase: {
            title: sketch?.title || 'Sketch',
            description: sketch?.description || 'A p5.js sketch',
        },
        locale,
    });
};

const Page: FC<Props> = () => {
    return <P5SketchClient />;
};

export default Page;
