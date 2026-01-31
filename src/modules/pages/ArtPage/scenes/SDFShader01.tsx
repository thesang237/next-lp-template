'use client';

import { useRef, useMemo } from 'react';
import type { FC } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Mesh, ShaderMaterial } from 'three';
import { PerspectiveCamera } from '@react-three/drei';

const vertexShader = `
    varying vec2 vUv;
    void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
`;

const fragmentShader = `
    varying vec2 vUv;
    uniform float u_time;
    uniform vec2 u_resolution;

    // Color palette function from Kishimisu
    vec3 palette(float t) {
        vec3 a = vec3(0.5, 0.5, 0.5);
        vec3 b = vec3(0.5, 0.5, 0.5);
        vec3 c = vec3(1.0, 1.0, 1.0);
        vec3 d = vec3(0.263, 0.416, 0.557);
        return a + b * cos(6.28318 * (c * t + d));
    }

    // 2D SDF for circle
    float sdCircle(vec2 p, float r) {
        return length(p) - r;
    }

    // 2D SDF for box
    float sdBox(vec2 p, vec2 b) {
        vec2 d = abs(p) - b;
        return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
    }

    // 2D SDF for octagon
    float sdOctagon(vec2 p, float r) {
        const vec3 k = vec3(-0.9238795325, 0.3826834323, 0.4142135623);
        p = abs(p);
        p -= 2.0 * min(dot(vec2( k.x, k.y), p), 0.0) * vec2( k.x, k.y);
        p -= 2.0 * min(dot(vec2(-k.x, k.y), p), 0.0) * vec2(-k.x, k.y);
        p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
        return length(p) * sign(p.y);
    }

    void main() {
        // Center and normalize UV coordinates
        vec2 uv = (vUv - 0.5) * 2.0;
        uv.x *= u_resolution.x / u_resolution.y;
        
        vec2 uv0 = uv;
        vec3 finalColor = vec3(0.0);

        // Create multiple layers with different speeds
        for (float i = 0.0; i < 4.0; i++) {
            // Scale and tile the UV coordinates
            uv = fract(uv * 1.5) - 0.5;

            // Create animated SDF shape
            float d = length(uv) * exp(-length(uv0));

            // Color based on original UV and time
            vec3 col = palette(length(uv0) + i * 0.4 + u_time * 0.4);

            // Create animated distance field
            d = sin(d * 8.0 + u_time) / 8.0;
            d = abs(d);

            // Apply power curve for glow effect
            d = pow(0.01 / d, 1.2);

            // Accumulate color
            finalColor += col * d;
        }

        gl_FragColor = vec4(finalColor, 1.0);
    }
`;

const SDFShader01: FC = () => {
    const meshRef = useRef<Mesh>(null);
    const materialRef = useRef<ShaderMaterial>(null);

    const uniforms = useMemo(
        () => ({
            u_time: { value: 0 },
            u_resolution: { value: [9, 16] },
        }),
        []
    );

    useFrame((state) => {
        if (materialRef.current) {
            materialRef.current.uniforms.u_time.value = state.clock.getElapsedTime();
        }
    });

    return (
        <>
            <PerspectiveCamera makeDefault position={[0, 0, 9]} />
            <mesh ref={meshRef}>
                <planeGeometry args={[4.5, 8]} />
                <shaderMaterial
                    ref={materialRef}
                    uniforms={uniforms}
                    vertexShader={vertexShader}
                    fragmentShader={fragmentShader}
                />
            </mesh>
        </>
    );
};

export default SDFShader01;
