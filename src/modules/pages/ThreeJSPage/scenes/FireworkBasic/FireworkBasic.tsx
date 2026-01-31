'use client';
import * as THREE from 'three';
import { useMemo, useRef, useState, useCallback, useEffect } from 'react';
import type { FC } from 'react';
import { useFrame, useThree, ThreeEvent } from '@react-three/fiber';
import type { ShaderMaterial, Points, BufferGeometry, Texture } from 'three';
import { PerspectiveCamera, OrbitControls, useTexture } from '@react-three/drei';
import { useControls } from 'leva';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import vertexShader from './vertexShader.glsl';
import fragmentShader from './fragmentShader.glsl';

// ============================================================
// Texture paths for firework particles
// ============================================================
const TEXTURE_PATHS = [
    '/textures/particles/1.png',
    '/textures/particles/2.png',
    '/textures/particles/3.png',
    '/textures/particles/4.png',
    '/textures/particles/5.png',
    '/textures/particles/6.png',
    '/textures/particles/7.png',
    '/textures/particles/8.png',
];

// ============================================================
// Firework Instance Type
// ============================================================
interface FireworkInstance {
    id: string;
    position: THREE.Vector3;
    color: THREE.Color;
    texture: Texture;
}

// ============================================================
// Firework Particle Component
// ============================================================
interface FireworkParticleProps {
    id: string;
    count: number;
    position: THREE.Vector3;
    pointSize: number;
    texture: Texture;
    radius: number;
    color: THREE.Color;
    onComplete: (id: string) => void;
}

const FireworkParticle: FC<FireworkParticleProps> = ({ id, count, position, pointSize, texture, radius, color, onComplete }) => {
    const pointsRef = useRef<Points>(null);
    const materialRef = useRef<ShaderMaterial>(null);
    const { size } = useThree();

    // GUI Controls
    const { speed } = useControls('Firework', {
        speed: {
            value: 1.0,
            min: 0.1,
            max: 5.0,
            step: 0.1,
        },
    });

    // ✅ useMemo at component level - creates uniforms once
    const uniforms = useMemo(
        () => ({
            uTime: { value: 0 },
            uSize: { value: pointSize },
            uColor: { value: color.clone() },
            uResolution: { value: new THREE.Vector2(size.width, size.height) },
            uTexture: { value: texture },
            uProgress: { value: 0 },
        }),
        [pointSize, texture, color],
    );

    // ✅ GSAP animation with onComplete callback for disposal
    useGSAP(() => {
        gsap.to(uniforms.uProgress, {
            value: 1,
            duration: 3,
            ease: 'none',
            onComplete: () => {
                onComplete(id);
            },
        });
    }, [uniforms, id, onComplete]);

    // ✅ Cleanup geometry and material on unmount
    useEffect(() => {
        return () => {
            if (pointsRef.current) {
                pointsRef.current.geometry?.dispose();
                if (materialRef.current) {
                    materialRef.current.dispose();
                }
            }
        };
    }, []);

    // ✅ Memoize positions array to prevent recalculation every render
    const positionsArray = useMemo(() => {
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            const i3 = i * 3;

            const spherical = new THREE.Spherical(radius * (0.75 + Math.random() * 0.25), Math.random() * Math.PI, Math.random() * Math.PI * 2);
            const vector = new THREE.Vector3().setFromSpherical(spherical);

            positions[i3] = vector.x;
            positions[i3 + 1] = vector.y;
            positions[i3 + 2] = vector.z;
        }
        return positions;
    }, [count, radius]);

    const [sizesArray, timeMultipliersArray] = useMemo(() => {
        const sizes = new Float32Array(count);
        const timeMultipliers = new Float32Array(count);
        for (let i = 0; i < count; i++) {
            sizes[i] = Math.random() * pointSize;
            timeMultipliers[i] = Math.random() + 1;
        }
        return [sizes, timeMultipliers] as const;
    }, [count, pointSize]);

    // ✅ Update uniforms imperatively each frame
    useFrame((state) => {
        if (!materialRef.current) return;

        materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime() * speed;
        materialRef.current.uniforms.uResolution.value.set(size.width, size.height);
    });

    return (
        <points ref={pointsRef} position={position}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" args={[positionsArray, 3]} />
                <bufferAttribute attach="attributes-size" args={[sizesArray, 1]} />
                <bufferAttribute attach="attributes-aTimeMultiplier" args={[timeMultipliersArray, 1]} />
            </bufferGeometry>
            <shaderMaterial
                depthWrite={false}
                transparent
                blending={THREE.AdditiveBlending}
                key={[vertexShader, fragmentShader].join('-')}
                ref={materialRef}
                vertexShader={vertexShader}
                fragmentShader={fragmentShader}
                uniforms={uniforms}
            />
        </points>
    );
};

// ============================================================
// Random color generator
// ============================================================
const getRandomColor = (): THREE.Color => {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dfe6e9', '#fd79a8', '#a29bfe'];
    return new THREE.Color(colors[Math.floor(Math.random() * colors.length)]);
};

// ============================================================
// Main Firework Scene
// ============================================================
const Firework: FC = () => {
    const [fireworks, setFireworks] = useState<FireworkInstance[]>([]);

    // ✅ Preload all textures using drei's useTexture hook (handles caching)
    const textures = useTexture(TEXTURE_PATHS);

    // ✅ Set flipY to false for all textures
    useMemo(() => {
        textures.forEach((texture) => {
            texture.flipY = false;
        });
    }, [textures]);

    // ✅ Get a random texture from preloaded textures
    const getRandomTexture = useCallback(() => {
        return textures[Math.floor(Math.random() * textures.length)];
    }, [textures]);

    // ✅ Handle click to spawn firework at intersection point
    const handleClick = useCallback(
        (event: ThreeEvent<MouseEvent>) => {
            event.stopPropagation();

            const newFirework: FireworkInstance = {
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
                position: event.point.clone(),
                color: getRandomColor(),
                texture: getRandomTexture(),
            };

            setFireworks((prev) => [...prev, newFirework]);
        },
        [getRandomTexture],
    );

    // ✅ Remove firework after animation completes
    const handleFireworkComplete = useCallback((id: string) => {
        setFireworks((prev) => prev.filter((fw) => fw.id !== id));
    }, []);

    return (
        <>
            <PerspectiveCamera makeDefault position={[0, 0, 5]} />
            {/* <OrbitControls /> */}

            {/* ✅ Invisible click plane */}
            <mesh visible={false} onClick={handleClick}>
                <planeGeometry args={[100, 100]} />
                <meshBasicMaterial />
            </mesh>

            {/* ✅ Render all active fireworks */}
            {fireworks.map((fw) => (
                <FireworkParticle key={fw.id} id={fw.id} count={200} position={fw.position} pointSize={0.1} texture={fw.texture} radius={1} color={fw.color} onComplete={handleFireworkComplete} />
            ))}
        </>
    );
};

export default Firework;
