import { motion } from 'framer-motion'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { testimonials } from '../../data/testimonials'

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 120, damping: 24 },
  },
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-gray-50 dark:bg-surface-card/50">
      <Container>
        <SectionHeading
          tag="From our users"
          title="Teams that shipped with us"
          subtitle="Real results from engineering teams in production."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ staggerChildren: 0.1 }}
          className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={cardVariants}
              className="break-inside-avoid p-6 rounded-2xl bg-white dark:bg-[#111111] border border-gray-100 dark:border-surface-border"
            >
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                {t.quote}
              </p>

              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-lg object-cover bg-gray-200 dark:bg-surface-border"
                  loading="lazy"
                />
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {t.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {t.role}, {t.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
