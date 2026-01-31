import type { FC } from 'react';
import type { Metadata } from 'next';

import { routing } from '@/i18n/routing';
import ThreeJSPage from '@/modules/pages/ThreeJSPage';
import type { PagePropsBase } from '@/types/page';
import { extractMetadata } from '@/utils/metadata';

export const generateStaticParams = async () => {
    return routing.locales.map((locale) => ({ locale }));
};

export const generateMetadata = async ({ params }: PagePropsBase): Promise<Metadata> => {
    const { locale } = await params;

    return extractMetadata({
        metadataBase: {
            title: 'Three.js Experiments',
            description: 'A collection of interactive 3D scenes built with Three.js and React Three Fiber.',
        },
        locale,
    });
};

const Page: FC<PagePropsBase> = async () => {
    return <ThreeJSPage />;
};

export default Page;
