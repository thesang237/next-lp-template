'use client';

import { useRef } from 'react';
import type { FC } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Mesh } from 'three';
import { OrbitControls } from '@react-three/drei';

const TJSJDrei: FC = () => {

    const planeRef = useRef<Mesh>(null);


    useFrame((state, delta) => {

    });

    return (
        <>
            <OrbitControls />

            <directionalLight position={[1, 2, 3]} intensity={3} />
            <ambientLight intensity={0.5} />

            <mesh position={[2, 0, 0]} scale={1.25}>
                <sphereGeometry />
                <meshStandardMaterial color="orange" />
            </mesh>

            <mesh position={[-2, 0, 0]} scale={1.5}>
                <boxGeometry />
                <meshStandardMaterial color="violet" />
            </mesh>

            <mesh ref={planeRef} position={[0, -2, 0]} scale={5} rotation={[-Math.PI * 0.45, 0, 0]}>
                <planeGeometry />
                <meshStandardMaterial color="darkgreen" />
            </mesh>
        </>
    );
};

export default TJSJDrei;
