import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { NAV_LINKS, SOCIAL_LINKS, RESUME_URL } from '@utils/constants'
import { getLenis } from '@hooks/useLenis'

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [activeSection, setActiveSection] = useState('')
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)

            // P1 Fix: spread into a new array before reversing — .reverse() mutates in-place
            // and was silently corrupting the module-level NAV_LINKS constant every scroll tick
            const sections = [...NAV_LINKS].map(l => l.href.replace('#', '')).reverse()
            for (const id of sections) {
                const el = document.getElementById(id)
                if (el && window.scrollY >= el.offsetTop - 120) {
                    setActiveSection(id)
                    break
                }
            }
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // P1 Fix: use lenis.scrollTo() instead of native scrollIntoView which fights Lenis
    const handleNavClick = (e, href) => {
        e.preventDefault()
        const lenis = getLenis()
        if (lenis) {
            lenis.scrollTo(href) // Lenis accepts CSS selector strings directly
        } else {
            // Fallback if Lenis hasn't initialized yet
            document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
        }
        setMenuOpen(false)
    }

    return (
        <>
            <motion.header
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass border-b border-cyan-500/10 py-3' : 'py-5'
                    }`}
            >
                <nav className="section-container flex items-center justify-between" aria-label="Main navigation">
                    {/* Logo */}
                    <a
                        href="#hero"
                        onClick={(e) => handleNavClick(e, '#hero')}
                        className="font-mono text-lg font-bold text-gradient"
                        aria-label="Back to top"
                    >
                        &lt;YN /&gt;
                    </a>

                    {/* Desktop Links */}
                    <ul className="hidden md:flex items-center gap-8">
                        {NAV_LINKS.map((link) => {
                            const id = link.href.replace('#', '')
                            return (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        onClick={(e) => handleNavClick(e, link.href)}
                                        className={`relative font-mono text-sm tracking-wider transition-colors duration-200 ${activeSection === id
                                                ? 'text-cyan-400'
                                                : 'text-slate-400 hover:text-slate-100'
                                            }`}
                                        aria-current={activeSection === id ? 'page' : undefined}
                                    >
                                        {activeSection === id && (
                                            <motion.span
                                                layoutId="nav-indicator"
                                                className="absolute -bottom-1 left-0 right-0 h-px bg-cyan-400"
                                                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                            />
                                        )}
                                        {link.label}
                                    </a>
                                </li>
                            )
                        })}
                    </ul>

                    {/* Desktop CTA */}
                    <div className="hidden md:flex items-center gap-4">
                        <a
                            href={SOCIAL_LINKS.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-cyan-400 transition-colors duration-200"
                            aria-label="GitHub profile"
                        >
                            <GithubIcon />
                        </a>
                        <a
                            href={RESUME_URL}
                            download
                            className="btn-primary text-sm py-2 px-5"
                            aria-label="Download Resume"
                        >
                            Resume ↓
                        </a>
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="md:hidden flex flex-col gap-1.5 p-2 min-w-[44px] min-h-[44px] items-center justify-center"
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={menuOpen}
                    >
                        {[0, 1, 2].map((i) => (
                            <motion.span
                                key={i}
                                className="block h-px w-6 bg-cyan-400"
                                animate={{
                                    rotate: menuOpen ? (i === 0 ? 45 : i === 2 ? -45 : 0) : 0,
                                    y: menuOpen ? (i === 0 ? 10 : i === 2 ? -10 : 0) : 0,
                                    opacity: menuOpen && i === 1 ? 0 : 1,
                                }}
                                transition={{ duration: 0.25 }}
                            />
                        ))}
                    </button>
                </nav>
            </motion.header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="fixed top-16 left-0 right-0 z-40 glass border-b border-cyan-500/10 md:hidden"
                        role="dialog"
                        aria-label="Mobile navigation"
                    >
                        <ul className="section-container py-6 flex flex-col gap-4">
                            {NAV_LINKS.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        onClick={(e) => handleNavClick(e, link.href)}
                                        className="font-mono text-sm text-slate-300 hover:text-cyan-400 transition-colors block py-1"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                            <li>
                                <a href={RESUME_URL} download className="btn-primary text-sm py-2 w-full text-center">
                                    Download Resume
                                </a>
                            </li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}

function GithubIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
        </svg>
    )
}
