'use client';

import type { FC } from 'react';
import { notFound, useParams } from 'next/navigation';

import { getP5SketchBySlug } from '@/constants/p5-sketches';
import P5SketchPage from '@/modules/pages/P5JSPage/SketchPage';
import { SineWave, FlowField } from '@/modules/pages/P5JSPage/sketches';

const sketchComponents: Record<string, FC> = {
    'sine-wave': SineWave,
    'flow-field': FlowField,
};

const P5SketchClient: FC = () => {
    const params = useParams();
    const slug = params.slug as string;

    const sketch = getP5SketchBySlug(slug);
    const SketchComponent = sketchComponents[slug];

    if (!sketch || !SketchComponent) {
        notFound();
    }

    return (
        <P5SketchPage sketch={sketch}>
            <SketchComponent />
        </P5SketchPage>
    );
};

export default P5SketchClient;
