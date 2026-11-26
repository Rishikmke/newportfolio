import { useState, useEffect } from 'react'

/**
 * Reactive media query hook.
 * Unlike a one-time matchMedia check in render, this re-evaluates
 * when the viewport changes (e.g. tablet rotation, browser resize).
 *
 * @param {string} query  e.g. '(max-width: 768px)'
 * @returns {boolean}
 */
export function useMediaQuery(query) {
    const [matches, setMatches] = useState(() => {
        if (typeof window === 'undefined') return false
        return window.matchMedia(query).matches
    })

    useEffect(() => {
        if (typeof window === 'undefined') return
        const mql = window.matchMedia(query)
        const onChange = (e) => setMatches(e.matches)

        // addEventListener for modern browsers, addListener fallback for Safari < 14
        if (mql.addEventListener) {
            mql.addEventListener('change', onChange)
            return () => mql.removeEventListener('change', onChange)
        } else {
            mql.addListener(onChange)
            return () => mql.removeListener(onChange)
        }
    }, [query])

    return matches
}
