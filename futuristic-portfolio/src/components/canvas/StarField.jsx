import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
// P2 Fix: removed `import * as THREE from 'three'` — THREE was never referenced
// Float32Array is native JS, no Three.js needed in this file

export default function StarField({ count = 1500 }) {
    const mesh = useRef()

    const { positions, sizes } = useMemo(() => {
        const positions = new Float32Array(count * 3)
        const sizes = new Float32Array(count)

        for (let i = 0; i < count; i++) {
            positions[i * 3 + 0] = (Math.random() - 0.5) * 120
            positions[i * 3 + 1] = (Math.random() - 0.5) * 120
            positions[i * 3 + 2] = (Math.random() - 0.5) * 80
            sizes[i] = Math.random() * 1.5 + 0.5
        }

        return { positions, sizes }
    }, [count])

    useFrame((state) => {
        if (!mesh.current) return
        mesh.current.rotation.y = state.clock.elapsedTime * 0.008
        mesh.current.rotation.x = state.clock.elapsedTime * 0.003
    })

    return (
        <points ref={mesh}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" args={[positions, 3]} />
                <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
            </bufferGeometry>
            <pointsMaterial
                size={0.12}
                color="#00e5ff"
                transparent
                opacity={0.5}
                sizeAttenuation
                depthWrite={false}
            />
        </points>
    )
}
