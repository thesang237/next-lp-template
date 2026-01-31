'use client';
import * as THREE from 'three';
import { useMemo, useRef } from 'react';
import type { FC } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import type { Points, ShaderMaterial } from 'three';
import { PerspectiveCamera, OrbitControls } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { useControls } from 'leva';

import vertexShader from './vertexShader.glsl';
import fragmentShader from './fragmentShader.glsl';

const Galaxy: FC = () => {
    const meshRef = useRef<Points>(null);
    const materialRef = useRef<ShaderMaterial>(null);

    const { count, radius, branch, spin, random, randomPower } = useControls('Controls', {
        count: {
            value: 5000,
            min: 0,
            max: 10000,
            step: 1,
        },
        radius: {
            value: 3,
            min: 0,
            max: 10,
            step: 0.1,
        },
        branch: {
            value: 3,
            min: 0,
            max: 10,
            step: 1,
        },
        spin: {
            value: 1,
            min: -5,
            max: 5,
            step: 0.1,
        },
        random: {
            value: 0.1,
            min: 0,
            max: 2,
            step: 0.01,
        },
        randomPower: {
            value: 3,
            min: 0,
            max: 10,
            step: 0.1,
        },
        pointSize: {
            value: 50,
            min: 0,
            max: 100,
            step: 0.1,
            onChange: (value) => {
                if (materialRef.current) {
                    materialRef.current.uniforms.uSize.value = value;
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

    const { bloomIntensity, bloomThreshold, bloomRadius } = useControls('Bloom', {
        bloomIntensity: {
            value: 1.5,
            min: 0,
            max: 5,
            step: 0.1,
        },
        bloomThreshold: {
            value: 0.2,
            min: 0,
            max: 1,
            step: 0.01,
        },
        bloomRadius: {
            value: 0.8,
            min: 0,
            max: 1,
            step: 0.01,
        },
    });

    const [positions, scales, randomness] = useMemo(() => {
        const positions = new Float32Array(count * 3);
        const scales = new Float32Array(count);
        const randomness = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            const r = Math.random() * radius;
            const angle = ((i % branch) / branch) * Math.PI * 2.0;
            const spinAngle = 0; // spin * r;
            const randomX = Math.pow(Math.random(), randomPower) * (Math.random() < 0.5 ? -1 : 1) * r * random;
            const randomY = Math.pow(Math.random(), randomPower) * (Math.random() < 0.5 ? -1 : 1) * r * random;
            const randomZ = Math.pow(Math.random(), randomPower) * (Math.random() < 0.5 ? -1 : 1) * r * random;
            const x = Math.cos(angle + spinAngle) * r;
            const y = 0;
            const z = Math.sin(angle + spinAngle) * r;
            positions[i * 3] = x;
            positions[i * 3 + 1] = y;
            positions[i * 3 + 2] = z;
            randomness[i * 3] = randomX;
            randomness[i * 3 + 1] = randomY;
            randomness[i * 3 + 2] = randomZ;
            scales[i] = Math.random();
        }
        return [positions, scales, randomness];
    }, [count, radius, branch, spin, random, randomPower]);

    const { gl } = useThree();

    const uniforms = useMemo(
        () => ({
            uTime: { value: 10 },
            uSize: { value: 50 * gl.getPixelRatio() },
            uColor1: { value: new THREE.Color('#6366f1') },
            uColor2: { value: new THREE.Color('#f163aaff') },
        }),
        [gl],
    );

    useFrame((state) => {
        if (materialRef.current) {
            materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
        }
    });

    return (
        <>
            <PerspectiveCamera makeDefault position={[0, 2, 3]} />
            <OrbitControls />
            <points ref={meshRef}>
                <bufferGeometry>
                    <bufferAttribute attach="attributes-position" args={[positions, 3]} />
                    <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
                    <bufferAttribute attach="attributes-aRandomness" args={[randomness, 3]} />
                </bufferGeometry>
                <shaderMaterial
                    key={[vertexShader, fragmentShader].join('-')}
                    ref={materialRef}
                    vertexShader={vertexShader}
                    fragmentShader={fragmentShader}
                    uniforms={uniforms}
                    transparent
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                />
            </points>
            <EffectComposer>
                <Bloom intensity={bloomIntensity} luminanceThreshold={bloomThreshold} luminanceSmoothing={bloomRadius} mipmapBlur />
            </EffectComposer>
        </>
    );
};

export default Galaxy;
