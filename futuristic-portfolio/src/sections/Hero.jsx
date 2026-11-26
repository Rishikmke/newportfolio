import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { PERSONAL_INFO, SOCIAL_LINKS, RESUME_URL } from '@utils/constants'
import { useMouseParallax } from '@hooks/useMouseParallax'
import { useMediaQuery } from '@hooks/useMediaQuery'
import SceneErrorBoundary from '@components/canvas/SceneErrorBoundary'

// Lazy-load the heavy 3D scene — isolated so a failure never crashes the page
const HeroScene = lazy(() => import('@components/canvas/HeroScene'))

// P3 Fix: mobile fallback is a CSS-only pulsing orb — zero JS overhead
function MobileFallback() {
    return (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div
                className="w-72 h-72 rounded-full animate-pulse-glow"
                style={{
                    background: 'radial-gradient(circle at center, rgba(0,229,255,0.28) 0%, rgba(0,229,255,0.04) 50%, transparent 70%)',
                }}
            />
        </div>
    )
}

export default function Hero() {
    const parallaxRef = useMouseParallax(0.015)
    // P3 Fix: useMediaQuery is reactive — responds to resize/orientation changes
    const isMobile = useMediaQuery('(max-width: 768px)')

    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg"
            aria-label="Hero section"
        >
            {/* 3D Canvas Background */}
            <div className="absolute inset-0 z-0">
                {isMobile ? (
                    <MobileFallback />
                ) : (
                    // ErrorBoundary catches rejected dynamic imports (e.g. 504, network failure)
                    // Suspense catches the pending/loading state
                    // Together: full coverage — loading→fallback, error→fallback
                    <SceneErrorBoundary fallback={<MobileFallback />}>
                        <Suspense fallback={<MobileFallback />}>
                            <HeroScene />
                        </Suspense>
                    </SceneErrorBoundary>
                )}
            </div>

            {/* Depth gradient overlays */}
            <div
                className="absolute inset-0 z-10 pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse 80% 60% at 50% 40%, transparent 0%, rgba(2,4,8,0.65) 100%)',
                }}
            />
            <div
                className="absolute bottom-0 left-0 right-0 h-40 z-10 pointer-events-none"
                style={{ background: 'linear-gradient(to top, var(--bg-primary), transparent)' }}
            />

            {/* Hero Content */}
            <div
                ref={parallaxRef}
                className="relative z-20 section-container text-center flex flex-col items-center px-4"
            >
                {/* P1 Fix: corrected animation sequence — role label now appears FIRST (delay 0)
            so reading order is: role → name → tagline → CTAs → socials */}

                {/* 1. Role label — appears first */}
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="font-mono text-sm text-cyan-400 tracking-[0.3em] uppercase mb-6"
                >
                    {PERSONAL_INFO.role}
                </motion.p>

                {/* 2. Name */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-4 break-words"
                    style={{ letterSpacing: '-0.02em' }}
                >
                    <span className="text-slate-100">Hey, I'm </span>
                    <span className="text-gradient text-glow">{PERSONAL_INFO.name}</span>
                </motion.h1>

                {/* 3. Tagline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.85, duration: 0.6 }}
                    className="mt-4 max-w-xl text-slate-400 text-lg leading-relaxed"
                >
                    {PERSONAL_INFO.tagline}{' '}
                    {PERSONAL_INFO.highlights.map((h, i) => (
                        <span key={h}>
                            <span className="text-cyan-400 font-semibold">{h}</span>
                            {i < PERSONAL_INFO.highlights.length - 2
                                ? ', '
                                : i === PERSONAL_INFO.highlights.length - 2
                                    ? ' & '
                                    : '.'}
                        </span>
                    ))}
                </motion.p>

                {/* 4. CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1, duration: 0.6 }}
                    className="flex flex-wrap items-center justify-center gap-4 mt-10"
                >
                    <a href="#projects" onClick={(e) => {
                        e.preventDefault()
                        import('@hooks/useLenis').then(m => m.getLenis()?.scrollTo('#projects'))
                    }} className="btn-primary">
                        View My Work
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                    <a href={RESUME_URL} download className="btn-outline">
                        Download CV
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                            <path d="M12 15V3M9 12l3 3 3-3M5 20h14" />
                        </svg>
                    </a>
                </motion.div>

                {/* 5. Social links */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.4, duration: 0.6 }}
                    className="flex items-center gap-6 mt-12"
                >
                    <a
                        href={SOCIAL_LINKS.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-slate-500 hover:text-cyan-400 transition-colors tracking-widest uppercase flex items-center gap-2"
                        aria-label="GitHub profile"
                    >
                        <span className="w-8 h-px bg-slate-700" aria-hidden="true" />
                        GitHub
                    </a>
                    <a
                        href={SOCIAL_LINKS.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-slate-500 hover:text-cyan-400 transition-colors tracking-widest uppercase flex items-center gap-2"
                        aria-label="LinkedIn profile"
                    >
                        LinkedIn
                        <span className="w-8 h-px bg-slate-700" aria-hidden="true" />
                    </a>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.0, duration: 0.6 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
                aria-hidden="true"
            >
                <span className="font-mono text-xs text-slate-600 tracking-widest">SCROLL</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
                    className="w-px h-8 bg-gradient-to-b from-cyan-400 to-transparent"
                />
            </motion.div>
        </section>
    )
}
