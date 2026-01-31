import type { FC } from 'react';
import type { Metadata } from 'next';

import { routing } from '@/i18n/routing';
import P5JSPage from '@/modules/pages/P5JSPage';
import type { PagePropsBase } from '@/types/page';
import { extractMetadata } from '@/utils/metadata';

export const generateStaticParams = async () => {
    return routing.locales.map((locale) => ({ locale }));
};

export const generateMetadata = async ({ params }: PagePropsBase): Promise<Metadata> => {
    const { locale } = await params;

    return extractMetadata({
        metadataBase: {
            title: 'p5.js Sketches',
            description: 'A collection of creative coding experiments and generative art built with p5.js.',
        },
        locale,
    });
};

const Page: FC<PagePropsBase> = async () => {
    return <P5JSPage />;
};

export default Page;
