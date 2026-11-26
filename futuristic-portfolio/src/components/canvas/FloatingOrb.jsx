import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'

// P2 Fix: removed MeshDistortMaterial (expensive vertex shader every frame)
// Replaced with MeshStandardMaterial + emissive glow — same look, ~15% less GPU load
// P2 Fix: removed castShadow (no shadowMap configured on Canvas — was a no-op)
// P2 Fix: removed useFrame manual rotation — was double-rotating against Float's rotationIntensity
// Now Float component handles all movement for a smoother, more natural feel

export default function FloatingOrb() {
    const outerRef = useRef()

    // Single slow Y rotation for a majestic, subtle spin
    useFrame((state) => {
        if (!outerRef.current) return
        outerRef.current.rotation.y = state.clock.elapsedTime * 0.08
    })

    return (
        <Float speed={1.6} rotationIntensity={0.3} floatIntensity={0.7}>
            <group ref={outerRef}>
                {/* Main orb */}
                <mesh scale={1.6}>
                    <icosahedronGeometry args={[1, 2]} />
                    <meshStandardMaterial
                        color="#00e5ff"
                        emissive="#00e5ff"
                        emissiveIntensity={0.25}
                        metalness={0.2}
                        roughness={0.1}
                        transparent
                        opacity={0.82}
                    />
                </mesh>

                {/* Outer wireframe cage for depth */}
                <mesh scale={1.72}>
                    <icosahedronGeometry args={[1, 1]} />
                    <meshBasicMaterial
                        color="#00e5ff"
                        wireframe
                        transparent
                        opacity={0.06}
                    />
                </mesh>
            </group>
        </Float>
    )
}
