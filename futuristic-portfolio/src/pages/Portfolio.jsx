import Navbar from '@components/layout/Navbar'
import Footer from '@components/layout/Footer'
import Hero from '@sections/Hero'
import About from '@sections/About'
import Skills from '@sections/Skills'
import Projects from '@sections/Projects'
import Contact from '@sections/Contact'
import { useCustomCursor } from '@hooks/useCustomCursor'
import { useLenis } from '@hooks/useLenis'

export default function Portfolio() {
    useLenis()
    const { cursorRef, followerRef } = useCustomCursor()

    return (
        <>
            {/* Custom cursor (desktop only — hidden via CSS on mobile, aria-hidden for screen readers) */}
            <div ref={cursorRef} className="custom-cursor" aria-hidden="true" />
            <div ref={followerRef} className="cursor-follower" aria-hidden="true" />

            <Navbar />

            <main id="main-content" tabIndex={-1}>
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Contact />
            </main>

            <Footer />
        </>
    )
}
