import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr, AdaptiveEvents, Preload } from '@react-three/drei'
import StarField from './StarField'
import FloatingOrb from './FloatingOrb'

// P2 Fix: reduced from 4 lights to 2 lights (ambient + 1 directional)
// Removed: second directionalLight + pointLight (most expensive type)
// The emissive on FloatingOrb replaces the need for closeup point lighting
function SceneLights() {
    return (
        <>
            <ambientLight intensity={0.25} />
            <directionalLight
                position={[4, 4, 4]}
                intensity={1.0}
                color="#00e5ff"
            />
        </>
    )
}

export default function HeroScene() {
    return (
        <Canvas
            camera={{ position: [0, 0, 6], fov: 50 }}
            dpr={[1, 1.5]}
            performance={{ min: 0.5 }}
            gl={{
                antialias: true,
                alpha: true,
                powerPreference: 'high-performance',
                stencil: false,   // not needed — saves VRAM
                depth: true,
            }}
            style={{ background: 'transparent' }}
            aria-hidden="true"
        >
            <AdaptiveDpr pixelated />
            <AdaptiveEvents />

            <Suspense fallback={null}>
                <SceneLights />
                <StarField count={1500} />
                <FloatingOrb />
                <Preload all />
            </Suspense>
        </Canvas>
    )
}
