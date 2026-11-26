import { useEffect, useRef } from 'react'

export function useCustomCursor() {
    const cursorRef = useRef(null)
    const followerRef = useRef(null)

    useEffect(() => {
        const isMobile = window.matchMedia('(max-width: 768px)').matches
        if (isMobile) return

        const cursor = cursorRef.current
        const follower = followerRef.current
        if (!cursor || !follower) return

        let mouseX = 0, mouseY = 0
        let followerX = 0, followerY = 0
        let animId

        const handleMove = (e) => {
            mouseX = e.clientX
            mouseY = e.clientY
            cursor.style.transform = `translate3d(${mouseX - 6}px, ${mouseY - 6}px, 0)`
        }

        const animateFollower = () => {
            followerX += (mouseX - followerX - 20) * 0.12
            followerY += (mouseY - followerY - 20) * 0.12
            follower.style.transform = `translate3d(${followerX}px, ${followerY}px, 0)`
            animId = requestAnimationFrame(animateFollower)
        }

        const handleHover = () => {
            cursor.style.transform = `translate3d(${mouseX - 6}px, ${mouseY - 6}px, 0) scale(2.5)`
            follower.style.opacity = '0'
        }

        const handleHoverOut = () => {
            follower.style.opacity = '1'
        }

        document.addEventListener('mousemove', handleMove, { passive: true })
        animId = requestAnimationFrame(animateFollower)

        // P1 fix: track elements so we can clean them up — previously leaked
        const interactives = [...document.querySelectorAll('a, button, [data-cursor-hover]')]
        interactives.forEach(el => {
            el.addEventListener('mouseenter', handleHover)
            el.addEventListener('mouseleave', handleHoverOut)
        })

        return () => {
            document.removeEventListener('mousemove', handleMove)
            cancelAnimationFrame(animId)
            // P1 fix: now properly removes mouseenter/mouseleave listeners
            interactives.forEach(el => {
                el.removeEventListener('mouseenter', handleHover)
                el.removeEventListener('mouseleave', handleHoverOut)
            })
        }
    }, [])

    return { cursorRef, followerRef }
}
