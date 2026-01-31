'use client';

import * as THREE from 'three';
import { useRef, useMemo, useEffect } from 'react';
import type { FC } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Mesh, ShaderMaterial } from 'three';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { useControls } from 'leva';
import vertexShader from './01/vertexShader.glsl';
import fragmentShader from './01/fragmentShader.glsl';
import vertexShader2 from './02/vertexShader.glsl';
import fragmentShader2 from './02/fragmentShader.glsl';




const SDFShader01: FC = () => {
    const meshRef = useRef<Mesh>(null);
    const meshRef2 = useRef<Mesh>(null);
    const materialRef = useRef<ShaderMaterial>(null);
    const materialRef2 = useRef<ShaderMaterial>(null);
    const textureLoader = new THREE.TextureLoader();
    const texture = textureLoader.load('/images/9-16-wallpaper.jpg');

    // Leva GUI controls for uFrequency
    const { frequencyX, frequencyY } = useControls('Frequency', {
        frequencyX: { value: 10, min: 0, max: 50, step: 0.1 },
        frequencyY: { value: 10, min: 0, max: 50, step: 0.1 },
    });

    useEffect(() => {
        if (meshRef.current) {
           const count = meshRef.current.geometry.attributes.position.count;
           const randoms = new Float32Array(count);
           for (let i = 0; i < count; i++) {
               randoms[i] = Math.random();
           }
           meshRef.current.geometry.setAttribute('aRandom', new THREE.BufferAttribute(randoms, 1));
        }    
        if (meshRef2.current) {
           const count = meshRef2.current.geometry.attributes.position.count;
           const randoms = new Float32Array(count);
           for (let i = 0; i < count; i++) {
               randoms[i] = Math.random();
           }
           meshRef2.current.geometry.setAttribute('aRandom', new THREE.BufferAttribute(randoms, 1));
        }
    }, []);

    const uniforms = useMemo(
        () => ({
            // uTime: { value: 0 },
            uResolution: { value: [9, 16] },
            uFrequency: { value: new THREE.Vector2(frequencyX, frequencyY) },
            uColor: { value: new THREE.Color('orange') },
            uTexture: { value: texture },
        }),
        []
    );
    const uniforms2 = useMemo(
        () => ({
            uTime: { value: 0 },
            uResolution: { value: [9, 9] },
            uFrequency: { value: new THREE.Vector2(frequencyX, frequencyY) },
            uColor: { value: new THREE.Color('orange') },
            uTexture: { value: texture },
        }),
        []
    );

    useFrame((state) => {
        if (materialRef.current) {
            // materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
            // materialRef.current.uniforms.uFrequency.value.set(frequencyX, frequencyY);
        }
        if (materialRef2.current) {
            materialRef2.current.uniforms.uTime.value = state.clock.getElapsedTime();
            materialRef2.current.uniforms.uFrequency.value.set(frequencyX, frequencyY);
        }
    });

    return (
        <>
            <OrbitControls />
            <PerspectiveCamera makeDefault position={[0, 0, 10]} />
            {/* <mesh ref={meshRef} position={[0, 0, -1]}>
                <planeGeometry args={[4.5, 8,90,160]} />
                <rawShaderMaterial
                    key={[fragmentShader, vertexShader].join('-')} // Force re-init when shader changes
                    ref={materialRef}
                    uniforms={uniforms}
                    vertexShader={vertexShader}
                    fragmentShader={fragmentShader}
                    transparent={true}
                    side={THREE.DoubleSide}
                />
            </mesh> */}
            <mesh ref={meshRef2} position={[0, 0, 1]}>
                {/* <planeGeometry args={[4.5, 4.5,90,90]} /> */}
                <circleGeometry args={[2, 128]} />
                <rawShaderMaterial
                    key={[fragmentShader2, vertexShader2].join('-')} // Force re-init when shader changes
                    ref={materialRef2}
                    uniforms={uniforms2}
                    vertexShader={vertexShader2}
                    fragmentShader={fragmentShader2}
                    transparent={true}
                    side={THREE.DoubleSide}
                    // wireframe
                    // blending={THREE.AdditiveBlending}
                />
            </mesh>
        </>
    );
};

export default SDFShader01;
