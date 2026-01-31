'use client';
import * as THREE from 'three';
import { useMemo, useRef } from 'react';
import type { FC } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import type { Mesh, ShaderMaterial } from 'three';
import { PerspectiveCamera } from '@react-three/drei';
import { useControls } from 'leva';

import vertexShader from './vertexShader.glsl';
import fragmentShader from './fragmentShader.glsl';

const XorLearn01: FC = () => {
    const meshRef = useRef<Mesh>(null);
    const materialRef = useRef<ShaderMaterial>(null);
    const { size } = useThree();

    // Using onChange for static uniforms - only updates when user interacts
    useControls('Flow Shader', {
        scale: {
            value: 0.5,
            min: 0.1,
            max: 2.0,
            step: 0.01,
            onChange: (v) => {
                if (materialRef.current) materialRef.current.uniforms.uScale.value = v;
            },
        },
        outerIterations: {
            value: 10,
            min: 1,
            max: 20,
            step: 1,
            onChange: (v) => {
                if (materialRef.current) materialRef.current.uniforms.uOuterIterations.value = v;
            },
        },
        innerIterations: {
            value: 9,
            min: 1,
            max: 15,
            step: 1,
            onChange: (v) => {
                if (materialRef.current) materialRef.current.uniforms.uInnerIterations.value = v;
            },
        },
        colorIntensity: {
            value: 1.0,
            min: 0.1,
            max: 3.0,
            step: 0.01,
            onChange: (v) => {
                if (materialRef.current) materialRef.current.uniforms.uColorIntensity.value = v;
            },
        },
        distortionStrength: {
            value: 1.0,
            min: 0.1,
            max: 2.0,
            step: 0.01,
            onChange: (v) => {
                if (materialRef.current) materialRef.current.uniforms.uDistortionStrength.value = v;
            },
        },
    });

    const uniforms = useMemo(
        () => ({
            uTime: { value: 0 },
            uResolution: { value: new THREE.Vector2(size.width, size.height) },
            uScale: { value: 0.3 },
            uOuterIterations: { value: 10 },
            uInnerIterations: { value: 9 },
            uColorIntensity: { value: 1.0 },
            uDistortionStrength: { value: 1.0 },
        }),
        [],
    );

    // useFrame only updates time and resolution - the dynamic values
    useFrame((state) => {
        if (materialRef.current) {
            materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
            materialRef.current.uniforms.uResolution.value.set(size.width, size.height);
        }
    });

    return (
        <>
            <PerspectiveCamera makeDefault position={[0, 0, 3]} />
            <mesh ref={meshRef}>
                <planeGeometry args={[2, 4, 1, 2]} />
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

export default XorLearn01;
