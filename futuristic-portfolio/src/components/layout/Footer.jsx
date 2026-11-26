import { SOCIAL_LINKS, NAV_LINKS } from '@utils/constants'

export default function Footer() {
    const year = new Date().getFullYear()

    return (
        <footer className="border-t border-cyan-500/10 py-10 mt-0">
            <div className="section-container flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="font-mono text-sm text-slate-500">
                    © {year} <span className="text-cyan-400">Your Name</span> — Built with React + Three.js
                </p>

                <nav className="flex items-center gap-6" aria-label="Footer navigation">
                    {NAV_LINKS.map(link => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="font-mono text-xs text-slate-500 hover:text-cyan-400 transition-colors tracking-wider uppercase"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-4">
                    <a
                        href={SOCIAL_LINKS.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-500 hover:text-cyan-400 transition-colors text-sm font-mono"
                        aria-label="GitHub profile"
                    >
                        GitHub ↗
                    </a>
                    <a
                        href={SOCIAL_LINKS.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-500 hover:text-cyan-400 transition-colors text-sm font-mono"
                        aria-label="LinkedIn profile"
                    >
                        LinkedIn ↗
                    </a>
                </div>
            </div>
        </footer>
    )
}
