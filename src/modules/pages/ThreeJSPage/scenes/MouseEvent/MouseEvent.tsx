'use client';

import { OrbitControls } from '@react-three/drei';
import { Canvas, ThreeEvent } from '@react-three/fiber';
import { FC, useRef } from 'react';
import * as THREE from 'three';

const MouseEvent: FC = () => {
    const cubeRef = useRef<THREE.Mesh>(null);

    const eventHandler = (e: ThreeEvent<MouseEvent>) => {
        if (cubeRef.current) {
            (cubeRef.current.material as THREE.MeshStandardMaterial).color.set(`hsl(${Math.random() * 360}, 100%, 75%)`);
        }
    };

    return (
        <>
            <OrbitControls makeDefault />

            <ambientLight intensity={0.5} />
            <directionalLight position={[1, 2, 3]} intensity={1.5} castShadow />

            <mesh ref={cubeRef} onClick={eventHandler} onPointerEnter={() => (document.body.style.cursor = 'pointer')} onPointerLeave={() => (document.body.style.cursor = 'auto')}>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color="#3498db" />
            </mesh>

            <gridHelper args={[10, 10, '#333333', '#222222']} />
        </>
    );
};

export default MouseEvent;
