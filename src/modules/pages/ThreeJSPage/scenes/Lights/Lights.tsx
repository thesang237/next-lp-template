'use client';
import * as THREE from 'three';
import { useMemo, useRef } from 'react';
import type { FC } from 'react';
import { useFrame } from '@react-three/fiber';
import type { ShaderMaterial, Mesh } from 'three';
import { PerspectiveCamera, OrbitControls } from '@react-three/drei';
import { useControls } from 'leva';

import vertexShader from './vertexShader.glsl';
import fragmentShader from './fragmentShader.glsl';

const Lights: FC = () => {
    const meshRef = useRef<Mesh>(null);
    const materialRef = useRef<ShaderMaterial>(null);

    const { lightX, lightY, lightZ } = useControls('Light Position', {
        lightX: { value: 2, min: -10, max: 10, step: 0.1 },
        lightY: { value: 2, min: -10, max: 10, step: 0.1 },
        lightZ: { value: 2, min: -10, max: 10, step: 0.1 },
    });

    useControls('Colors', {
        lightColor: {
            value: '#ffffff',
            onChange: (value: string) => {
                if (materialRef.current) {
                    materialRef.current.uniforms.uLightColor.value.set(value);
                }
            },
        },
        ambientColor: {
            value: '#1a1a2e',
            onChange: (value: string) => {
                if (materialRef.current) {
                    materialRef.current.uniforms.uAmbientColor.value.set(value);
                }
            },
        },
    });

    const uniforms = useMemo(
        () => ({
            uTime: { value: 0 },
            uLightPosition: { value: new THREE.Vector3(lightX, lightY, lightZ) },
            uLightColor: { value: new THREE.Color('#ffffff') },
            uAmbientColor: { value: new THREE.Color('#1a1a2e') },
        }),
        [],
    );

    useFrame((state) => {
        if (materialRef.current) {
            materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
            materialRef.current.uniforms.uLightPosition.value.set(lightX, lightY, lightZ);
        }
    });

    return (
        <>
            <PerspectiveCamera makeDefault position={[0, 2, 5]} />
            <OrbitControls />
            <mesh ref={meshRef}>
                <sphereGeometry args={[1, 64, 64]} />
                <shaderMaterial key={[vertexShader, fragmentShader].join('-')} ref={materialRef} vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} />
            </mesh>
            {/* Visual indicator for light position */}
            <mesh position={[lightX, lightY, lightZ]}>
                <sphereGeometry args={[0.1, 16, 16]} />
                <meshBasicMaterial color="#ffff00" />
            </mesh>
        </>
    );
};

export default Lights;
