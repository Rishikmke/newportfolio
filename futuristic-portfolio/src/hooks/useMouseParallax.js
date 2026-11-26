import { useEffect, useRef } from 'react'

export function useMouseParallax(strength = 0.02) {
    const ref = useRef(null)

    useEffect(() => {
        const isMobile = window.matchMedia('(max-width: 768px)').matches
        if (isMobile || !ref.current) return

        const el = ref.current
        let animationId

        const handleMove = (e) => {
            const { innerWidth: w, innerHeight: h } = window
            const x = (e.clientX - w / 2) * strength
            const y = (e.clientY - h / 2) * strength

            cancelAnimationFrame(animationId)
            animationId = requestAnimationFrame(() => {
                el.style.transform = `translate3d(${x}px, ${y}px, 0)`
            })
        }

        window.addEventListener('mousemove', handleMove, { passive: true })
        return () => {
            window.removeEventListener('mousemove', handleMove)
            cancelAnimationFrame(animationId)
        }
    }, [strength])

    return ref
}
