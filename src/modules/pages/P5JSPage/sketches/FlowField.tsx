'use client';

import { useRef, useEffect } from 'react';
import type { FC } from 'react';
import type p5Types from 'p5';

import styles from '../P5JSPage.module.scss';

class Particle {
    p: p5Types;
    pos: p5Types.Vector;
    vel: p5Types.Vector;
    acc: p5Types.Vector;
    maxSpeed: number;

    constructor(p: p5Types) {
        this.p = p;
        this.pos = p.createVector(p.random(p.width), p.random(p.height));
        this.vel = p5Types.Vector.random2D();
        this.acc = p.createVector(0, 0);
        this.maxSpeed = 2;
    }

    follow(flowfield: p5Types.Vector[], scale: number, cols: number) {
        const x = Math.floor(this.pos.x / scale);
        const y = Math.floor(this.pos.y / scale);
        const index = x + y * cols;
        const force = flowfield[index];
        if (force) {
            this.acc.add(force);
        }
    }

    update() {
        this.vel.add(this.acc);
        this.vel.limit(this.maxSpeed);
        this.pos.add(this.vel);
        this.acc.mult(0);
    }

    edges() {
        if (this.pos.x > this.p.width) this.pos.x = 0;
        if (this.pos.x < 0) this.pos.x = this.p.width;
        if (this.pos.y > this.p.height) this.pos.y = 0;
        if (this.pos.y < 0) this.pos.y = this.p.height;
    }

    show() {
        const hue = (this.p.noise(this.pos.x * 0.01, this.pos.y * 0.01) * 60 + 260) % 360;
        this.p.stroke(hue, 80, 90, 0.1);
        this.p.strokeWeight(1.5);
        this.p.point(this.pos.x, this.pos.y);
    }
}

const FlowField: FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const p5InstanceRef = useRef<p5Types | null>(null);

    useEffect(() => {
        let isMounted = true;

        const initP5 = async () => {
            const p5 = (await import('p5')).default;

            if (!isMounted || !containerRef.current) return;

            const sketch = (p: p5Types) => {
                const scale = 20;
                let cols: number;
                let rows: number;
                let zoff = 0;
                const particles: Particle[] = [];
                let flowfield: p5Types.Vector[] = [];

                p.setup = () => {
                    const canvas = p.createCanvas(p.windowWidth, p.windowHeight);
                    canvas.parent(containerRef.current!);
                    p.colorMode(p.HSB, 360, 100, 100, 1);
                    p.background(15, 40, 10);

                    cols = Math.floor(p.width / scale);
                    rows = Math.floor(p.height / scale);
                    flowfield = new Array(cols * rows);

                    for (let i = 0; i < 1000; i++) {
                        particles.push(new Particle(p));
                    }
                };

                p.draw = () => {
                    let yoff = 0;
                    for (let y = 0; y < rows; y++) {
                        let xoff = 0;
                        for (let x = 0; x < cols; x++) {
                            const index = x + y * cols;
                            const angle = p.noise(xoff, yoff, zoff) * p.TWO_PI * 2;
                            const v = p5.Vector.fromAngle(angle);
                            v.setMag(0.5);
                            flowfield[index] = v;
                            xoff += 0.1;
                        }
                        yoff += 0.1;
                    }
                    zoff += 0.003;

                    for (const particle of particles) {
                        particle.follow(flowfield, scale, cols);
                        particle.update();
                        particle.edges();
                        particle.show();
                    }
                };

                p.windowResized = () => {
                    p.resizeCanvas(p.windowWidth, p.windowHeight);
                    cols = Math.floor(p.width / scale);
                    rows = Math.floor(p.height / scale);
                    flowfield = new Array(cols * rows);
                    p.background(15, 40, 10);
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

export default FlowField;
