import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PROJECTS } from '@utils/constants'
import ProjectCard from '@components/ui/ProjectCard'
import { fadeUp, viewportConfig } from '@utils/animations'

const FILTERS = ['All', 'React', 'IoT', 'AI/ML', 'Full Stack']

function matchesFilter(project, filter) {
    if (filter === 'All') return true
    if (filter === 'IoT') return project.tags.some(t => ['ESP32', 'MQTT', 'Raspberry Pi'].includes(t))
    if (filter === 'AI/ML') return project.tags.some(t => ['TensorFlow', 'OpenCV', 'OpenAI'].includes(t))
    if (filter === 'Full Stack') return project.tags.some(t => ['Node.js', 'MongoDB'].includes(t))
    return project.tags.includes(filter)
}

export default function Projects() {
    const [activeFilter, setActiveFilter] = useState('All')

    const filtered = PROJECTS.filter(p => matchesFilter(p, activeFilter))

    return (
        <section id="projects" className="py-28 relative" aria-label="Projects section">
            <div className="section-container">
                {/* Heading */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportConfig}
                    className="text-center mb-12"
                >
                    <p className="section-label">// selected work</p>
                    <h2 className="section-title">
                        Projects I've <span className="text-gradient">Built</span>
                    </h2>
                    <p className="mt-4 text-slate-500 max-w-md mx-auto text-sm leading-relaxed">
                        A mix of IoT, AI, and web engineering projects — each solving a real problem.
                    </p>
                </motion.div>

                {/* Filter Pills */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportConfig}
                    transition={{ delay: 0.1 }}
                    className="flex flex-wrap justify-center gap-3 mb-12"
                    role="group"
                    aria-label="Project filters"
                >
                    {FILTERS.map(f => (
                        <button
                            key={f}
                            onClick={() => setActiveFilter(f)}
                            className={`font-mono text-xs px-4 py-2 rounded-full border transition-all duration-200 ${activeFilter === f
                                ? 'border-cyan-400 bg-cyan-400/15 text-cyan-400 shadow-[0_0_12px_rgba(0,229,255,0.3)]'
                                : 'border-slate-700 text-slate-500 hover:border-slate-500 hover:text-slate-300'
                                }`}
                            aria-pressed={activeFilter === f}
                        >
                            {f}
                        </button>
                    ))}
                </motion.div>

                {/* Project Grid */}
                <div className="grid md:grid-cols-2 xl:grid-cols-2 gap-6">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((project, i) => (
                            <ProjectCard key={project.id} project={project} delay={i * 0.08} />
                        ))}
                    </AnimatePresence>
                </div>

                {/* GitHub CTA */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportConfig}
                    transition={{ delay: 0.3 }}
                    className="text-center mt-14"
                >
                    <p className="text-slate-500 text-sm mb-4">More experiments and side projects on GitHub</p>
                    <a
                        href="https://github.com/yourusername"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline"
                        aria-label="View all projects on GitHub"
                    >
                        View All on GitHub ↗
                    </a>
                </motion.div>
            </div>
        </section>
    )
}
