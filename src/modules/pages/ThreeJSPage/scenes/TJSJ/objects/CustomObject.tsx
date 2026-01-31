import * as THREE from 'three';
import { useEffect, useMemo, useRef, type FC } from 'react';
import { useFrame } from '@react-three/fiber';


const CustomObject: FC = () => {
    const verticesCount = 10 * 3;
    const geometryRef = useRef<THREE.BufferGeometry>(null);

    const positions = useMemo(() => {
        const positions = new Float32Array(verticesCount * 3);

        for (let i = 0; i < verticesCount * 3; i++) {
            positions[i] = (Math.random() - 0.5) * 3;
        }
        return positions
    }, [])

    useEffect(() => {
        if (geometryRef.current) {
            geometryRef.current.computeVertexNormals();
        }
    }, [geometryRef])


    useFrame((state, delta) => {

    });

    return (
        <mesh>
            <bufferGeometry ref={geometryRef} >
                <bufferAttribute attach="attributes-position" args={[positions, 3]} />
            </bufferGeometry>
            <meshStandardMaterial color="red" side={THREE.DoubleSide} roughness={0.5} metalness={0.5} />
        </mesh>
    );
};

export default CustomObject;
