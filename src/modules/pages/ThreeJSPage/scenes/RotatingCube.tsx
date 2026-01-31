'use client';

import { useRef } from 'react';
import type { FC } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import type { Mesh } from 'three';
import { PerspectiveCamera, OrbitControls } from '@react-three/drei';

const RotatingCube: FC = () => {
    const meshRef = useRef<Mesh>(null);

    useFrame((state, delta) => {
        if (meshRef.current) {
            // meshRef.current.rotation.x += delta * 0.5;
            // meshRef.current.rotation.y += delta * 0.8;
            meshRef.current.rotation.y += delta * 0.5;
        }
    });

    return (
        <>
            <PerspectiveCamera makeDefault position={[0, 0, 8]} />
            <OrbitControls enableZoom={false} enablePan={false} />
            <ambientLight intensity={1} />
            <directionalLight position={[10, 10, 10]} intensity={5} />
            <mesh ref={meshRef}>
                <boxGeometry args={[2, 2, 2]} />
                <meshStandardMaterial
                    color="#8b5cf6"
                    metalness={0.7}
                    roughness={0.2}
                    emissive="#4c1d95"
                    emissiveIntensity={0.2}
                />
            </mesh>
        </>
    );
};

export default RotatingCube;
