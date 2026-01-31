'use client';
import * as THREE from 'three';
import { useMemo, useRef } from 'react';
import type { FC } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Mesh, ShaderMaterial } from 'three';
import { PerspectiveCamera, OrbitControls } from '@react-three/drei';
import { useControls } from 'leva';

import vertexShader from './vertexShader.glsl';
import fragmentShader from './fragmentShader.glsl';

const Revision01: FC = () => {
    const meshRef = useRef<Mesh>(null);
    const materialRef = useRef<ShaderMaterial>(null);

    useControls('Controls', {
        uFrequency: {
            value: 10,
            min: 0,
            max: 100,
            step: 0.01,
            onChange: (value) => {
                if (materialRef.current) {
                    materialRef.current.uniforms.uFrequency.value = value;
                }
            },
        },
        uAmplitude: {
            value: 0.5,
            min: 0,
            max: 10,
            step: 0.01,
            onChange: (value) => {
                if (materialRef.current) {
                    materialRef.current.uniforms.uAmplitude.value = value;
                }
            },
        },
        uSpeed: {
            value: 1,
            min: 0,
            max: 10,
            step: 0.01,
            onChange: (value) => {
                if (materialRef.current) {
                    materialRef.current.uniforms.uSpeed.value = value;
                }
            },
        },
        color1: {
            value: '#6366f1',
            onChange: (value) => {
                if (materialRef.current) {
                    materialRef.current.uniforms.uColor1.value.set(value);
                }
            },
        },
        color2: {
            value: '#f163aaff',
            onChange: (value) => {
                if (materialRef.current) {
                    materialRef.current.uniforms.uColor2.value.set(value);
                }
            },
        },
    });

    const uniforms = useMemo(
        () => ({
            uTime: { value: 0 },
            uFrequency: { value: 10 },
            uAmplitude: { value: 0.5 },
            uSpeed: { value: 1 },
            uColor1: { value: new THREE.Color('#6366f1') },
            uColor2: { value: new THREE.Color('#6366f1') },
        }),
        [],
    );

    useFrame((state) => {
        if (materialRef.current) {
            materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
        }
    });

    return (
        <>
            <PerspectiveCamera makeDefault position={[0, 0, 3]} />
            <OrbitControls />
            <mesh ref={meshRef}>
                <planeGeometry args={[1.5, 1.5, 512, 512]} />
                <shaderMaterial
                    key={[vertexShader, fragmentShader].join('-')}
                    ref={materialRef}
                    vertexShader={vertexShader}
                    fragmentShader={fragmentShader}
                    uniforms={uniforms}
                    side={THREE.DoubleSide}
                />
            </mesh>
        </>
    );
};

export default Revision01;
