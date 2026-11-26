import { Component } from 'react'

/**
 * Error Boundary for the 3D Hero Scene.
 *
 * React.lazy() rejects if the dynamic import fails (network error, 504, etc).
 * <Suspense> only handles pending states — rejected promises bubble up as errors.
 * Without this boundary, a failed 3D import crashes the entire Hero section.
 *
 * This catches it gracefully and renders the CSS fallback instead.
 */
export default class SceneErrorBoundary extends Component {
    constructor(props) {
        super(props)
        this.state = { hasError: false }
    }

    static getDerivedStateFromError() {
        return { hasError: true }
    }

    componentDidCatch(error, info) {
        // Log for debugging — won't appear in production if no logger is configured
        if (import.meta.env.DEV) {
            console.warn('[SceneErrorBoundary] 3D scene failed to load:', error.message)
            console.warn('Component stack:', info.componentStack)
        }
    }

    render() {
        if (this.state.hasError) {
            // Graceful degradation: render the CSS fallback orb instead of crashing
            return this.props.fallback ?? null
        }
        return this.props.children
    }
}
