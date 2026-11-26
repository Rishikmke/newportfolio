import { motion } from 'framer-motion'
import { SKILLS } from '@utils/constants'
import SkillCard from '@components/ui/SkillCard'
import { fadeUp, viewportConfig } from '@utils/animations'

export default function Skills() {
    const categories = Object.entries(SKILLS)

    return (
        <section id="skills" className="py-28 relative" aria-label="Skills section">
            {/* Subtle background accent */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5"
                    style={{ background: 'radial-gradient(circle, #00e5ff, transparent 70%)' }}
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
                    <p className="section-label">// technical skills</p>
                    <h2 className="section-title">
                        Tools I Work <span className="text-gradient">With</span>
                    </h2>
                    <p className="mt-4 text-slate-500 max-w-md mx-auto text-sm leading-relaxed">
                        A snapshot of my technical stack — constantly evolving as I explore new technologies.
                    </p>
                </motion.div>

                {/* Skill Cards Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {categories.map(([category, skills], i) => (
                        <SkillCard
                            key={category}
                            category={category}
                            skills={skills}
                            delay={i * 0.08}
                        />
                    ))}
                </div>

                {/* Tech Tags Row */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportConfig}
                    transition={{ delay: 0.4 }}
                    className="mt-12 flex flex-wrap gap-3 justify-center"
                >
                    {['Linux', 'VS Code', 'Figma', 'Postman', 'MQTT Explorer', 'Vercel', 'MongoDB Atlas'].map(tag => (
                        <span key={tag} className="skill-tag">{tag}</span>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
