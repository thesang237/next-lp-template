'use client';
import * as THREE from 'three';
import { useMemo, useRef } from 'react';
import type { FC } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Mesh, ShaderMaterial } from 'three';
import { PerspectiveCamera, OrbitControls } from '@react-three/drei';

import vertexShader from './vertexShader.glsl';
import fragmentShader from './fragmentShader.glsl';
import { useControls } from 'leva';

const RagingSea: FC = () => {
    const meshRef = useRef<Mesh>(null);
    const materialRef = useRef<ShaderMaterial>(null);

    const { frequencyX, frequencyY, elevation, waveSpeed, colorOffset, colorMultiplier, smallWaveFrequency, smallWaveSpeed, smallWaveAmplitude } = useControls('Controls', {
        frequencyX: { value: 4, min: 0, max: 50, step: 0.1 },
        frequencyY: { value: 4, min: 0, max: 50, step: 0.1 },
        elevation: { value: 0.2, min: 0, max: 1, step: 0.001 },
        waveSpeed: { value: 1, min: 0, max: 4, step: 0.001 },
        depthColor: {
            value: '#00ff6aff',
            onChange: (value) => {
                if (materialRef.current) {
                    materialRef.current.uniforms.uDepthColor.value.set(value);
                }
            },
        },
        surfaceColor: {
            value: '#ae00ffff',
            onChange: (value) => {
                if (materialRef.current) {
                    materialRef.current.uniforms.uSurfaceColor.value.set(value);
                }
            },
        },
        colorOffset: { value: 0.45, min: 0, max: 1, step: 0.001 },
        colorMultiplier: { value: 2, min: 0, max: 10, step: 0.001 },
        smallWaveFrequency: { value: 2, min: 0, max: 10, step: 0.001 },
        smallWaveSpeed: { value: 0.2, min: 0, max: 10, step: 0.001 },
        smallWaveAmplitude: { value: 0.3, min: 0, max: 10, step: 0.001 },
    });

    const uniforms = useMemo(
        () => ({
            uFrequency: { value: new THREE.Vector2(4, 1.5) },
            uElevation: { value: 0.2 },
            uTime: { value: 0 },
            uWaveSpeed: { value: 1 },
            uDepthColor: { value: new THREE.Color('#00ff6aff') },
            uSurfaceColor: { value: new THREE.Color('#ae00ffff') },
            uColorOffset: { value: colorOffset },
            uColorMultiplier: { value: colorMultiplier },
            uSmallWaveFrequency: { value: smallWaveFrequency },
            uSmallWaveSpeed: { value: smallWaveSpeed },
            uSmallWaveAmplitude: { value: smallWaveAmplitude },
        }),
        [],
    );

    useFrame((state, delta) => {
        // Animation logic can be added here
        if (materialRef.current) {
            materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
            materialRef.current.uniforms.uFrequency.value.set(frequencyX, frequencyY);
            materialRef.current.uniforms.uElevation.value = elevation;
            materialRef.current.uniforms.uWaveSpeed.value = waveSpeed;
            materialRef.current.uniforms.uColorOffset.value = colorOffset;
            materialRef.current.uniforms.uColorMultiplier.value = colorMultiplier;
            materialRef.current.uniforms.uSmallWaveFrequency.value = smallWaveFrequency;
            materialRef.current.uniforms.uSmallWaveSpeed.value = smallWaveSpeed;
            materialRef.current.uniforms.uSmallWaveAmplitude.value = smallWaveAmplitude;
        }
    });

    return (
        <>
            <PerspectiveCamera makeDefault position={[0, 2, 3]} />
            <OrbitControls />
            <mesh ref={meshRef} rotation={[Math.PI * 0.5, 0, 0]}>
                <planeGeometry args={[1.5, 1.5, 512, 512]} />
                <shaderMaterial
                    key={[vertexShader, fragmentShader].join('-')}
                    ref={materialRef}
                    vertexShader={vertexShader}
                    fragmentShader={fragmentShader}
                    uniforms={uniforms}
                    transparent={true}
                    side={THREE.DoubleSide}
                />
            </mesh>
        </>
    );
};

export default RagingSea;
