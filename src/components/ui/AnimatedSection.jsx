import { motion } from 'framer-motion'
import useScrollReveal from '../../hooks/useScrollReveal'

const directions = {
  up: { y: 40 },
  down: { y: -40 },
  left: { x: 40 },
  right: { x: -40 },
}

export default function AnimatedSection({
  children,
  delay = 0,
  direction = 'up',
  className = '',
}) {
  const { ref, isInView } = useScrollReveal()
  const offset = directions[direction]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...offset }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...offset }}
      transition={{
        duration: 0.6,
        delay,
        type: 'spring',
        stiffness: 100,
        damping: 20,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
