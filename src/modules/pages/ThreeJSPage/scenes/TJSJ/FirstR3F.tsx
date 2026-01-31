'use client';

import { useRef } from 'react';
import type { FC } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group, Mesh } from 'three';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import CustomObject from './objects/CustomObject';

const TJSJFirstR3F: FC = () => {
    const torusRef = useRef<Mesh>(null);
    const boxRef = useRef<Mesh>(null);
    const planeRef = useRef<Mesh>(null);
    const groupRef = useRef<Group>(null);
    const cameraRef = useRef<any>(null);

    useFrame((state, delta) => {
        if (groupRef.current) {
            groupRef.current.rotation.x += delta * 0.5;

        }
        if (torusRef.current) {
            torusRef.current.rotation.x += delta * 0.5;
            torusRef.current.rotation.y += delta * 0.8;
        }
        if (boxRef.current) {
            boxRef.current.rotation.x += delta * 0.5;
            boxRef.current.rotation.y += delta * 0.8;
        }
        // if (state.camera) {
        //     let angle = state.clock.getElapsedTime() * 0.5;
        //     state.camera.position.x = Math.sin(angle) * 3;
        //     state.camera.position.z = Math.cos(angle) * 3;
        //     state.camera.lookAt(0, 0, 0);
        // }
    });

    return (
        <>
            <OrbitControls />
            <directionalLight position={[0, 2, 2]} intensity={5} />
            <ambientLight intensity={1.5} />
            <group ref={groupRef}>
                <CustomObject />
                <mesh ref={torusRef} position={[0, 1, 0]}>
                    <torusKnotGeometry args={[0.5, 0.2, 128, 64]} />
                    <meshStandardMaterial color="violet" />
                </mesh>
                <mesh ref={boxRef} position={[0, -1, 0]}>
                    <boxGeometry args={[1, 1, 1]} />
                    <meshStandardMaterial color="orange" roughness={0.5} metalness={0.5} />
                </mesh>
            </group>
            <mesh ref={planeRef} position={[0, -2, 0]} scale={5} rotation={[-Math.PI * 0.45, 0, 0]}>
                <planeGeometry args={[1, 1]} />
                <meshStandardMaterial color="darkgreen" />
            </mesh>
        </>
    );
};

export default TJSJFirstR3F;
