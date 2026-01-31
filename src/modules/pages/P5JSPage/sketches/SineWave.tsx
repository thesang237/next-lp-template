'use client';

import { useRef, useEffect } from 'react';
import type { FC } from 'react';
import type p5Types from 'p5';

import styles from '../P5JSPage.module.scss';

const SineWave: FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const p5InstanceRef = useRef<p5Types | null>(null);

    useEffect(() => {
        let isMounted = true;

        const initP5 = async () => {
            const p5 = (await import('p5')).default;

            if (!isMounted || !containerRef.current) return;

            const sketch = (p: p5Types) => {
                let xOffset = 0;

                p.setup = () => {
                    const canvas = p.createCanvas(p.windowWidth, p.windowHeight);
                    canvas.parent(containerRef.current!);
                };

                p.draw = () => {
                    p.background(15, 15, 35);

                    p.stroke(139, 92, 246);
                    p.strokeWeight(3);
                    p.noFill();

                    // Draw multiple waves with different frequencies
                    for (let j = 0; j < 5; j++) {
                        p.stroke(139 - j * 20, 92 + j * 20, 246 - j * 10, 200 - j * 30);
                        p.beginShape();
                        for (let x = 0; x < p.width; x += 5) {
                            const y =
                                p.height / 2 +
                                p.sin(x * 0.02 + xOffset + j * 0.5) * (100 - j * 10) +
                                p.sin(x * 0.01 + xOffset * 0.5) * 50;
                            p.vertex(x, y);
                        }
                        p.endShape();
                    }

                    xOffset += 0.03;
                };

                p.windowResized = () => {
                    p.resizeCanvas(p.windowWidth, p.windowHeight);
                };
            };

            p5InstanceRef.current = new p5(sketch);
        };

        initP5();

        return () => {
            isMounted = false;
            if (p5InstanceRef.current) {
                p5InstanceRef.current.remove();
            }
        };
    }, []);

    return <div ref={containerRef} className={styles.sketchContainer} />;
};

export default SineWave;
