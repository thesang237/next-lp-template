'use client';

import { useMemo, useRef } from 'react';
import type { FC } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Points } from 'three';
import * as THREE from 'three';


const ParticleField: FC = () => {
    const pointsRef = useRef<Points>(null);

    const particlesCount = 2000;

    const positions = useMemo(() => {
        const pos = new Float32Array(particlesCount * 3);
        for (let i = 0; i < particlesCount; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 10;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
        }
        return pos;
    }, []);

    const colors = useMemo(() => {
        const cols = new Float32Array(particlesCount * 3);
        const color1 = new THREE.Color('#06b6d4');
        const color2 = new THREE.Color('#8b5cf6');
        for (let i = 0; i < particlesCount; i++) {
            const mixedColor = color1.clone().lerp(color2, Math.random());
            cols[i * 3] = mixedColor.r;
            cols[i * 3 + 1] = mixedColor.g;
            cols[i * 3 + 2] = mixedColor.b;
        }
        return cols;
    }, []);

    useFrame((state) => {
        if (pointsRef.current) {
            pointsRef.current.rotation.y = state.clock.elapsedTime * 0.1;
            pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.3;
        }
    });

    return (

        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[positions, 3]}
                />
                <bufferAttribute
                    attach="attributes-color"
                    args={[colors, 3]}
                />
            </bufferGeometry>
            <pointsMaterial size={0.05} vertexColors transparent opacity={0.8} sizeAttenuation />
        </points>

    );
};

export default ParticleField;
