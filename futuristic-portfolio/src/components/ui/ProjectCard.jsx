import { motion } from 'framer-motion'
import { scaleIn, viewportConfig } from '@utils/animations'

export default function ProjectCard({ project, delay = 0 }) {
    return (
        <motion.article
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            transition={{ delay }}
            whileHover={{ y: -6 }}
            className={`relative glass-card rounded-2xl p-7 flex flex-col gap-4 overflow-hidden group bg-gradient-to-br ${project.gradient}`}
        >
            {/* Status Badge */}
            <div className="flex items-start justify-between">
                <span className="text-2xl" role="img" aria-label={project.title}>
                    {project.icon}
                </span>
                <span className={`font-mono text-xs px-2.5 py-1 rounded-full border ${project.status === 'Live'
                    ? 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10'
                    : project.status === 'Completed'
                        ? 'text-cyan-400 border-cyan-400/30 bg-cyan-400/10'
                        : 'text-amber-400 border-amber-400/30 bg-amber-400/10'
                    }`}>
                    {project.status === 'Live' && <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5 animate-pulse" />}
                    {project.status}
                </span>
            </div>

            {/* Content */}
            <div>
                <h3 className="text-lg font-bold text-slate-100 mb-2 group-hover:text-cyan-300 transition-colors">
                    {project.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                    {project.description}
                </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                    <span key={tag} className="skill-tag text-xs">
                        {tag}
                    </span>
                ))}
            </div>

            {/* Links */}
            <div className="flex items-center gap-4 mt-auto pt-2 border-t border-slate-700/50">
                {project.github && (
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 font-mono text-xs text-slate-400 hover:text-cyan-400 transition-colors"
                        aria-label={`View ${project.title} on GitHub`}
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                        </svg>
                        Code
                    </a>
                )}
                {project.live && (
                    <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 font-mono text-xs text-slate-400 hover:text-cyan-400 transition-colors"
                        aria-label={`View ${project.title} live`}
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                            <polyline points="15 3 21 3 21 9" />
                            <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                        Live Demo
                    </a>
                )}
            </div>

            {/* Hover Glow */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ boxShadow: 'inset 0 1px 0 rgba(0, 229, 255, 0.15)' }}
            />
        </motion.article>
    )
}
