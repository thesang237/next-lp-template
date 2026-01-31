'use client';

import { useRef } from 'react';
import type { FC } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Mesh } from 'three';
import { PerspectiveCamera, OrbitControls } from '@react-three/drei';


const vertexShader = `
    varying vec2 vUv;
    void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
`;

const fragmentShader = `
    varying vec2 vUv;
    uniform float time;
    void main() {
        vec2 uv = vUv;
        vec3 color = vec3(0.0);
        gl_FragColor = vec4(color, 1.0);
    }
`;

const RotatingCube: FC = () => {
    const meshRef = useRef<Mesh>(null);

    useFrame((state, delta) => {
        if (meshRef.current) {
            // meshRef.current.rotation.y += delta * 0.5;
        }
    });

    return (
        <>
            <PerspectiveCamera makeDefault position={[0, 0, 9]} />
            {/* <OrbitControls enableZoom={false} enablePan={false} /> */}
            <mesh ref={meshRef}>
                <planeGeometry args={[4.5, 8]} rotateY={Math.PI * 0.5} />
                <shaderMaterial
                    uniforms={{
                        time: { value: 0 },
                    }}
                    vertexShader={vertexShader}
                    fragmentShader={fragmentShader}
                />
            </mesh>
        </>
    );
};

export default RotatingCube;
