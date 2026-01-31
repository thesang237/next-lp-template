'use client';
import * as THREE from 'three';
import { useMemo, useRef, useState, useCallback } from 'react';
import type { FC } from 'react';
import { ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import type { ShaderMaterial } from 'three';
import { PerspectiveCamera, OrbitControls } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { useControls } from 'leva';

import vertexShader from './vertexShader.glsl';
import fragmentShader from './fragmentShader.glsl';

// ============================================================
// Types
// ============================================================
interface FireworkData {
    id: number;
    position: THREE.Vector3;
    color: THREE.Color;
    birthTime: number;
}

// ============================================================
// Constants
// ============================================================
const PARTICLE_COUNT = 400;
const FIREWORK_DURATION = 2.5; // seconds

// Predefined vibrant colors for fireworks
const FIREWORK_COLORS = [
    '#ff6b6b', // Red
    '#ffd93d', // Yellow
    '#6bcb77', // Green
    '#4d96ff', // Blue
    '#ff6fff', // Magenta
    '#00d4ff', // Cyan
    '#ffab76', // Orange
    '#c792ea', // Purple
];

// ============================================================
// Generate particle data for a single firework
// ============================================================
const generateParticleData = () => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const speeds = new Float32Array(PARTICLE_COUNT);
    const sizes = new Float32Array(PARTICLE_COUNT);
    const differentMultipliers = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const spherical = new THREE.Spherical();
        spherical.radius = 0.75 + Math.random() * 0.5;
        spherical.theta = Math.random() * Math.PI * 2;
        spherical.phi = Math.acos(2 * Math.random() - 1);

        const vector = new THREE.Vector3();
        vector.setFromSpherical(spherical);

        positions[i * 3] = vector.x;
        positions[i * 3 + 1] = vector.y;
        positions[i * 3 + 2] = vector.z;

        // Random speed (0.5 to 1.5)
        speeds[i] = 0.5 + Math.random();

        // Random size (0.5 to 1.5)
        sizes[i] = 0.5 + Math.random();

        // Random different multiplier (0.75 to 1.25)
        differentMultipliers[i] = 1.0 + Math.random() * 0.75;
    }

    return { positions, sizes, differentMultipliers };
};

// ============================================================
// Single Firework Component
// ============================================================
interface SingleFireworkProps {
    data: FireworkData;
    onComplete: (id: number) => void;
    particleSize: number;
    gravity: number;
}

const SingleFirework: FC<SingleFireworkProps> = ({ data, onComplete, particleSize, gravity }) => {
    const { size } = useThree();
    const materialRef = useRef<ShaderMaterial>(null);

    const { positions, sizes, differentMultipliers } = useMemo(() => generateParticleData(), []);

    const uniforms = useMemo(
        () => ({
            uTime: { value: 0 },
            uProgress: { value: 0 },
            uSize: { value: particleSize },
            uGravity: { value: gravity },
            uColor: { value: data.color },
            uResolution: { value: new THREE.Vector2(size.width, size.height) },
        }),
        [data.color, particleSize, gravity],
    );

    useFrame((state) => {
        if (!materialRef.current) return;

        const elapsed = state.clock.getElapsedTime() - data.birthTime;

        // Clamp progress between 0 and 1, starting from 0
        const progress = Math.max(0, Math.min(elapsed / FIREWORK_DURATION, 1));

        materialRef.current.uniforms.uTime.value = Math.max(0, elapsed);
        materialRef.current.uniforms.uProgress.value = progress;
        materialRef.current.uniforms.uResolution.value.set(size.width, size.height);

        // Remove firework when animation completes
        if (progress >= 1) {
            onComplete(data.id);
        }
    });

    return (
        <points position={data.position}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" args={[positions, 3]} />
                <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
                <bufferAttribute attach="attributes-differentMultiplier" args={[differentMultipliers, 1]} />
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
    );
};

const getRandomColor = () => {
    return FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
};

// ============================================================
// Main Firework Scene Component
// ============================================================
const Firework: FC = () => {
    const [fireworks, setFireworks] = useState<FireworkData[]>([]);
    const nextIdRef = useRef(0);
    const clockRef = useRef<THREE.Clock | null>(null);
    const { camera, gl } = useThree();

    // GUI Controls
    const { particleSize, gravity } = useControls('Firework', {
        particleSize: {
            value: 1,
            min: 10,
            max: 200,
            step: 1,
        },
        gravity: {
            value: 1.5,
            min: 0,
            max: 5,
            step: 0.1,
        },
    });

    const { bloomIntensity, bloomThreshold, bloomRadius } = useControls('Bloom', {
        bloomIntensity: {
            value: 2.0,
            min: 0,
            max: 5,
            step: 0.1,
        },
        bloomThreshold: {
            value: 0.1,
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

    // Store clock reference
    useFrame((state) => {
        clockRef.current = state.clock;
    });

    // Handle click to spawn firework
    const handleClick = useCallback(
        (event: ThreeEvent<MouseEvent>) => {
            // Get current time from R3F clock
            const currentTime = clockRef.current?.getElapsedTime() ?? 0;

            // Get click position in normalized device coordinates

            // Random color from palette
            const colorHex = getRandomColor();

            const newFirework: FireworkData = {
                id: nextIdRef.current++,
                position: event.point.clone(),
                color: new THREE.Color(colorHex),
                birthTime: currentTime, // Use R3F clock time directly
            };

            setFireworks((prev) => [...prev, newFirework]);
        },
        [camera, gl],
    );

    // Remove completed firework
    const handleFireworkComplete = useCallback((id: number) => {
        setFireworks((prev) => prev.filter((fw) => fw.id !== id));
    }, []);

    return (
        <>
            <PerspectiveCamera makeDefault position={[0, 0, 8]} />
            {/* <OrbitControls /> */}

            {/* Invisible plane to catch clicks */}
            <mesh visible={false} onClick={handleClick}>
                <planeGeometry args={[100, 100]} />
                <meshBasicMaterial />
            </mesh>

            {/* Render all active fireworks */}
            {fireworks.map((fw) => (
                <SingleFirework key={fw.id} data={fw} onComplete={handleFireworkComplete} particleSize={particleSize * gl.getPixelRatio()} gravity={gravity} />
            ))}

            {/* Post-processing */}
            {/* <EffectComposer>
                <Bloom intensity={bloomIntensity} luminanceThreshold={bloomThreshold} luminanceSmoothing={bloomRadius} mipmapBlur />
            </EffectComposer> */}
        </>
    );
};

export default Firework;
