import { useState } from 'react'
import { motion } from 'framer-motion'
import Container from '../ui/Container'
import Button from '../ui/Button'

export default function CallToAction() {
  const [email, setEmail] = useState('')

  return (
    <section id="cta" className="relative py-20 sm:py-28 overflow-hidden bg-[#0a0a0a]">
      {/* Subtle ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary-500/6 rounded-full blur-[100px]" />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 120, damping: 24 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-xs font-medium tracking-widest uppercase text-primary-400 mb-4 block">
            Get started
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tighter leading-none">
            Try it with your next deploy
          </h2>
          <p className="mt-4 text-base text-gray-400 max-w-[50ch] mx-auto">
            Free for teams up to 5. No credit card, no sales call.
            Set up takes about four minutes.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, type: 'spring', stiffness: 120, damping: 24 }}
            className="mt-10 flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="flex-1 w-full px-4 py-3 rounded-xl bg-white/5 border border-surface-border text-white placeholder:text-gray-600 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-shadow"
            />
            <Button size="lg" className="whitespace-nowrap">
              Get early access
            </Button>
          </motion.div>

          <p className="mt-4 text-xs text-gray-600">
            We will send you a setup link. No spam, unsubscribe anytime.
          </p>
        </motion.div>
      </Container>
    </section>
  )
}
