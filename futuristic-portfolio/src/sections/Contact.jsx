import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { fadeUp, slideLeft, slideRight, viewportConfig } from '@utils/animations'
import { SOCIAL_LINKS, RESUME_URL } from '@utils/constants'

const CONTACT_LINKS = [
    {
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
        ),
        label: 'Email',
        value: SOCIAL_LINKS.email,
        href: `mailto:${SOCIAL_LINKS.email}`,
    },
    {
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
        ),
        label: 'GitHub',
        value: '@yourusername',
        href: SOCIAL_LINKS.github,
    },
    {
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
        ),
        label: 'LinkedIn',
        value: '/in/yourusername',
        href: SOCIAL_LINKS.linkedin,
    },
]

export default function Contact() {
    const [formState, setFormState] = useState({ name: '', email: '', message: '' })
    const [status, setStatus] = useState('idle') // idle | sending | sent | error
    const formRef = useRef(null)

    const handleChange = (e) => {
        setFormState(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setStatus('sending')

        // Replace with your form backend (Formspree, EmailJS, etc.)
        try {
            await new Promise(resolve => setTimeout(resolve, 1500)) // mock delay
            setStatus('sent')
            setFormState({ name: '', email: '', message: '' })
        } catch {
            setStatus('error')
        }
    }

    return (
        <section id="contact" className="py-28 relative" aria-label="Contact section">
            <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
                <div
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] opacity-10"
                    style={{ background: 'radial-gradient(ellipse, #7c3aed, transparent 70%)' }}
                />
            </div>

            <div className="section-container relative z-10">
                {/* Heading */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportConfig}
                    className="text-center mb-16"
                >
                    <p className="section-label">// get in touch</p>
                    <h2 className="section-title">
                        Let's <span className="text-gradient">Work Together</span>
                    </h2>
                    <p className="mt-4 text-slate-400 max-w-lg mx-auto text-sm leading-relaxed">
                        I'm actively looking for <span className="text-cyan-400">software engineering internships</span>.
                        Whether it's a project, internship, or just a chat — my inbox is always open.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
                    {/* Left — Contact Info */}
                    <motion.div
                        variants={slideLeft}
                        initial="hidden"
                        whileInView="visible"
                        viewport={viewportConfig}
                        className="flex flex-col gap-6"
                    >
                        <div>
                            <h3 className="text-slate-200 font-semibold text-lg mb-4">Contact Details</h3>
                            <div className="flex flex-col gap-4">
                                {CONTACT_LINKS.map(link => (
                                    <a
                                        key={link.label}
                                        href={link.href}
                                        target={link.href.startsWith('mailto') ? undefined : '_blank'}
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-4 group"
                                        aria-label={`${link.label}: ${link.value}`}
                                    >
                                        <div className="w-10 h-10 rounded-xl glass flex items-center justify-center text-cyan-400 border border-cyan-500/20 group-hover:glow-border transition-all duration-300">
                                            {link.icon}
                                        </div>
                                        <div>
                                            <p className="font-mono text-xs text-slate-500 tracking-widest uppercase">{link.label}</p>
                                            <p className="text-slate-300 text-sm group-hover:text-cyan-400 transition-colors">{link.value}</p>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>

                        <a
                            href={RESUME_URL}
                            download
                            className="btn-primary self-start mt-4"
                            aria-label="Download resume"
                        >
                            Download Resume
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                                <path d="M12 15V3M9 12l3 3 3-3M5 20h14" />
                            </svg>
                        </a>
                    </motion.div>

                    {/* Right — Contact Form */}
                    <motion.div
                        variants={slideRight}
                        initial="hidden"
                        whileInView="visible"
                        viewport={viewportConfig}
                    >
                        {status === 'sent' ? (
                            <div className="glass-card rounded-2xl p-8 text-center flex flex-col items-center gap-4 h-full justify-center">
                                <div className="text-4xl">✅</div>
                                <h3 className="text-slate-100 font-bold text-lg">Message Sent!</h3>
                                <p className="text-slate-400 text-sm">Thanks for reaching out. I'll get back to you within 24 hours.</p>
                                <button onClick={() => setStatus('idle')} className="btn-outline text-sm py-2">
                                    Send Another
                                </button>
                            </div>
                        ) : (
                            <form
                                ref={formRef}
                                onSubmit={handleSubmit}
                                className="glass-card rounded-2xl p-7 flex flex-col gap-5"
                                aria-label="Contact form"
                            >
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="name" className="font-mono text-xs text-slate-500 tracking-widest uppercase">
                                        Name
                                    </label>
                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        required
                                        value={formState.name}
                                        onChange={handleChange}
                                        placeholder="Your name"
                                        className="bg-slate-900/60 border border-slate-700 rounded-lg px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all duration-200"
                                    />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="email" className="font-mono text-xs text-slate-500 tracking-widest uppercase">
                                        Email
                                    </label>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        required
                                        value={formState.email}
                                        onChange={handleChange}
                                        placeholder="your@email.com"
                                        className="bg-slate-900/60 border border-slate-700 rounded-lg px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all duration-200"
                                    />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="message" className="font-mono text-xs text-slate-500 tracking-widest uppercase">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        required
                                        rows={5}
                                        value={formState.message}
                                        onChange={handleChange}
                                        placeholder="Tell me about the opportunity..."
                                        className="bg-slate-900/60 border border-slate-700 rounded-lg px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all duration-200 resize-none"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={status === 'sending'}
                                    className="btn-primary justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                    {status === 'sending' ? 'Sending...' : 'Send Message →'}
                                </button>

                                {status === 'error' && (
                                    <p className="text-red-400 text-xs font-mono text-center">
                                        Something went wrong. Email me directly instead.
                                    </p>
                                )}
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
