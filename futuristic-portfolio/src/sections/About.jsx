import { motion } from 'framer-motion'
import { PERSONAL_INFO, SOCIAL_LINKS, RESUME_URL } from '@utils/constants'
import { slideLeft, slideRight, staggerContainer, viewportConfig } from '@utils/animations'

const HIGHLIGHTS = [
    { icon: '⚛️', label: 'React & Frontend', value: '3+ yrs' },
    { icon: '🔌', label: 'IoT & ESP32', value: '2+ yrs' },
    { icon: '🤖', label: 'AI & ML', value: 'Active learner' },
    { icon: '🎓', label: 'Engineering', value: '3rd Year' },
]

export default function About() {
    return (
        <section id="about" className="py-28 relative" aria-label="About section">
            <div className="section-container">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    {/* Left — Text */}
                    <motion.div
                        variants={slideLeft}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-80px' }}
                    >
                        <p className="section-label">// about me</p>
                        <h2 className="section-title mb-6">
                            Engineer. Builder.{' '}
                            <span className="text-gradient">Maker.</span>
                        </h2>

                        <div className="space-y-4 text-slate-400 leading-relaxed">
                            <p>
                                I'm a <span className="text-slate-200 font-medium">3rd-year Computer Engineering student</span> who
                                loves turning ideas into real-world systems. My work spans frontend React applications,
                                IoT hardware with ESP32, and AI-powered automation pipelines.
                            </p>
                            <p>
                                I believe great software is <span className="text-cyan-400 font-medium">invisible</span> —
                                it just works. I obsess over performance, clean architecture, and user experience.
                                Currently building projects that merge hardware and software into smart systems.
                            </p>
                            <p>
                                Open to <span className="text-cyan-400 font-medium">software engineering internships</span> —
                                especially roles involving frontend dev, IoT infrastructure, or ML deployment.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3 mt-8">
                            <a href={RESUME_URL} download className="btn-primary">
                                Download Resume
                            </a>
                            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline">
                                LinkedIn ↗
                            </a>
                        </div>
                    </motion.div>

                    {/* Right — Stat Cards */}
                    <motion.div
                        variants={staggerContainer(0.1, 0.2)}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-80px' }}
                        className="grid grid-cols-2 gap-4"
                    >
                        {HIGHLIGHTS.map((h, i) => (
                            <motion.div
                                key={h.label}
                                variants={slideRight}
                                className="glass-card rounded-2xl p-6 flex flex-col gap-2"
                            >
                                <span className="text-2xl">{h.icon}</span>
                                <span className="font-mono text-cyan-400 font-bold text-lg">{h.value}</span>
                                <span className="text-sm text-slate-400">{h.label}</span>
                            </motion.div>
                        ))}

                        {/* Location Chip */}
                        <motion.div
                            variants={slideRight}
                            className="col-span-2 glass rounded-xl px-5 py-4 flex items-center gap-3"
                        >
                            <span className="text-xl">📍</span>
                            <div>
                                <p className="text-xs font-mono text-cyan-400 tracking-widest uppercase">Location</p>
                                <p className="text-slate-200 font-medium">{PERSONAL_INFO.location} — Available Remotely</p>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
