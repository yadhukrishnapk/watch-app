import { motion } from 'framer-motion'
import {
  Lightning,
  Fingerprint,
  PaintBrush,
  Plugs,
  ChartLineUp,
  ArrowUpRight,
} from '@phosphor-icons/react'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { features } from '../../data/features'

const iconMap = {
  Lightning,
  Fingerprint,
  PaintBrush,
  Plugs,
  ChartLineUp,
  ArrowUpRight,
}

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 120, damping: 24 },
  },
}

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-28 bg-white dark:bg-[#0a0a0a]">
      <Container>
        <SectionHeading
          tag="Features"
          title="What you get out of the box"
          subtitle="Batteries included. No glue code, no third-party duct tape. Each feature works on its own and composes with the rest."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ staggerChildren: 0.08 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-200 dark:bg-surface-border rounded-2xl overflow-hidden"
        >
          {features.map((feature, i) => {
            const Icon = iconMap[feature.icon]
            return (
              <motion.div
                key={feature.title}
                variants={cardVariants}
                className={`group p-8 bg-white dark:bg-[#0a0a0a] hover:bg-gray-50 dark:hover:bg-surface-card transition-colors duration-200 ${
                  i === 0 ? 'md:col-span-2' : ''
                }`}
              >
                <Icon
                  size={28}
                  weight="light"
                  className="text-primary-500 mb-4"
                />
                <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-[50ch]">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </Container>
    </section>
  )
}
