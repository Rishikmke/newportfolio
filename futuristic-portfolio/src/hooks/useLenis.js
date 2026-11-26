import { useEffect, useRef } from 'react'

/**
 * Module-level singleton — lets any component call getLenis().scrollTo()
 * without needing a React context.
 */
let _lenisInstance = null
export const getLenis = () => _lenisInstance

export function useLenis() {
    const lenisRef = useRef(null)

    useEffect(() => {
        let raf

        const init = async () => {
            try {
                const module = await import('lenis')
                const Lenis = module.default

                // P1 Fix: removed deprecated v1 options (direction, gestureDirection, smooth)
                // Lenis v2+ API only — these were silently ignored before
                const lenis = new Lenis({
                    duration: 1.2,
                    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                    smoothTouch: false,
                    touchMultiplier: 2,
                    infinite: false,
                })

                lenisRef.current = lenis
                _lenisInstance = lenis // expose globally for nav scrollTo

                function animate(time) {
                    lenis.raf(time)
                    raf = requestAnimationFrame(animate)
                }

                raf = requestAnimationFrame(animate)
            } catch (e) {
                console.warn('[useLenis] Lenis failed to initialise:', e)
            }
        }

        init()

        return () => {
            cancelAnimationFrame(raf)
            lenisRef.current?.destroy()
            _lenisInstance = null
        }
    }, [])

    return lenisRef
}
