import type { FC } from 'react';
import type { Metadata } from 'next';

import { routing } from '@/i18n/routing';
import ArtPage from '@/modules/pages/ArtPage';
import type { PagePropsBase } from '@/types/page';
import { extractMetadata } from '@/utils/metadata';

export const generateStaticParams = async () => {
    return routing.locales.map((locale) => ({ locale }));
};

export const generateMetadata = async ({ params }: PagePropsBase): Promise<Metadata> => {
    const { locale } = await params;

    return extractMetadata({
        metadataBase: {
            title: 'Art Experiments',
            description: 'A collection of visual art experiments using shaders and creative coding.',
        },
        locale,
    });
};

const Page: FC<PagePropsBase> = async () => {
    return <ArtPage />;
};

export default Page;
