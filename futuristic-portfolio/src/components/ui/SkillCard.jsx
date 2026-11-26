import { motion } from 'framer-motion'
import { scaleIn, viewportConfig } from '@utils/animations'

export default function SkillCard({ category, skills, delay = 0 }) {
    return (
        <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            transition={{ delay }}
            className="glass-card rounded-2xl p-6 flex flex-col gap-4"
        >
            <h3 className="font-mono text-sm text-cyan-400 tracking-widest uppercase">
                {category}
            </h3>

            <div className="flex flex-col gap-3">
                {skills.map((skill, i) => (
                    <div key={skill.name}>
                        <div className="flex justify-between items-center mb-1.5">
                            <span className="text-sm text-slate-300 font-medium">{skill.name}</span>
                            <span className="font-mono text-xs text-cyan-400">{skill.level}%</span>
                        </div>
                        <div className="h-0.5 w-full bg-slate-800 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${skill.level}%` }}
                                viewport={viewportConfig}
                                transition={{ duration: 0.8, delay: delay + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                                className="h-full rounded-full"
                                style={{
                                    background: 'linear-gradient(90deg, #00e5ff, #7c3aed)',
                                    boxShadow: '0 0 8px rgba(0, 229, 255, 0.5)',
                                }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>
    )
}
