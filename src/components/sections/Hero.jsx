import { motion } from 'framer-motion'
import Container from '../ui/Container'
import Button from '../ui/Button'

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 120, damping: 24 },
  },
}

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden bg-[#0a0a0a]">
      {/* Single subtle ambient glow — not a multi-color gradient */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-primary-500/8 rounded-full blur-[120px]" />

      <Container className="relative z-10 py-24">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left: text content, left-aligned */}
          <div>
            <motion.span
              variants={fadeUp}
              className="inline-block text-xs font-medium tracking-widest uppercase text-primary-400 mb-6"
            >
              Now in public beta
            </motion.span>

            <motion.h1
              variants={fadeUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tighter leading-none"
            >
              Ship products your
              <br />
              <span className="text-primary-400">users remember</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 text-base text-gray-400 max-w-[50ch] leading-relaxed"
            >
              A developer platform that cuts deployment time from hours to minutes.
              Built for teams that refuse to compromise on speed or reliability.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex items-center gap-4"
            >
              <Button size="lg" href="#cta">
                Start for free
              </Button>
              <Button variant="ghost" size="lg" href="#features" className="text-gray-400 hover:text-white">
                How it works
              </Button>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="mt-6 text-xs text-gray-600"
            >
              No credit card required. Free for teams up to 5.
            </motion.p>
          </div>

          {/* Right: code preview block */}
          <motion.div
            variants={fadeUp}
            className="hidden lg:block"
          >
            <div className="rounded-2xl bg-surface-card border border-surface-border p-6 font-mono text-sm">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
                <span className="ml-2 text-gray-600 text-xs">terminal</span>
              </div>
              <pre className="text-gray-400 leading-relaxed">
                <code>
{`$ webapp deploy --prod

  ✓ Build completed     1.2s
  ✓ Tests passed        3.8s
  ✓ Security scan       0.4s
  ✓ Deployed to edge    0.3s

  Live at webapp.sh/demo
  Region: 12 edge nodes
  Latency: p99 < 47ms`}
                </code>
              </pre>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
