import { motion } from 'framer-motion'
import { fadeUp, viewportConfig } from '@utils/animations'

/**
 * Wraps any section content in a viewport-triggered fade-up animation.
 * Use `delay` to stagger multiple SectionReveal blocks.
 */
export default function SectionReveal({ children, delay = 0, className = '' }) {
    return (
        <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            transition={{ delay }}
            className={className}
        >
            {children}
        </motion.div>
    )
}
