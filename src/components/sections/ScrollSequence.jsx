import { useRef, useEffect, useCallback, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import useFrameSequence from '../../hooks/useFrameSequence'

const FRAME_COUNT = 240
const SCROLL_HEIGHT_DESKTOP = '500vh'
const SCROLL_HEIGHT_MOBILE = '300vh'
const LERP_SPEED = 0.08

const textBlocks = [
  {
    tag: 'Craftsmanship',
    heading: 'Precision engineered',
    sub: 'Every detail considered. Every tolerance measured.',
    side: 'left',
    enter: 0.04,
    exit: 0.22,
  },
  {
    tag: 'Architecture',
    heading: 'Every component matters',
    sub: 'Assembled from 264 individual parts.',
    side: 'right',
    enter: 0.36,
    exit: 0.54,
  },
  {
    tag: 'Quality',
    heading: 'Zero compromise',
    sub: 'Built to outlast everything else you own.',
    side: 'left',
    enter: 0.68,
    exit: 0.88,
  },
]

// Lerp helper
function lerp(a, b, t) {
  return a + (b - a) * t
}

// Text overlay component — uses Framer Motion useTransform for scroll-driven animation
function TextOverlay({ block, scrollYProgress }) {
  const { enter, exit } = block
  const mid = (enter + exit) / 2

  // Map scroll progress to opacity: 0 → 1 → 1 → 0
  const opacity = useTransform(
    scrollYProgress,
    [enter, enter + 0.04, exit - 0.04, exit],
    [0, 1, 1, 0]
  )

  // Map scroll progress to Y offset: 40 → 0 → -40
  const y = useTransform(
    scrollYProgress,
    [enter, enter + 0.04, mid, exit],
    [40, 0, -8, -50]
  )

  // Map scroll progress to blur
  const rawBlur = useTransform(
    scrollYProgress,
    [enter, enter + 0.03, exit - 0.03, exit],
    [6, 0, 0, 6]
  )
  const filter = useTransform(rawBlur, (v) => `blur(${v}px)`)

  // Accent line scale
  const scaleX = useTransform(
    scrollYProgress,
    [enter, enter + 0.04, exit - 0.04, exit],
    [0, 1, 1, 0]
  )

  return (
    <motion.div
      style={{ opacity, y, filter }}
      className={`absolute will-change-transform max-w-[240px] ${
        block.side === 'left'
          ? 'left-5 sm:left-8 lg:left-14 top-1/2 -translate-y-1/2 text-left'
          : 'right-5 sm:right-8 lg:right-14 top-1/2 -translate-y-1/2 text-right'
      }`}
    >
      <span className="block text-[9px] sm:text-[10px] font-medium tracking-[0.3em] uppercase text-primary-400/70 mb-2">
        {block.tag}
      </span>
      <h2 className="text-base sm:text-lg lg:text-xl font-semibold text-white/90 tracking-tight leading-snug">
        {block.heading}
      </h2>
      <p className="mt-1.5 text-[10px] sm:text-[11px] text-white/40 leading-relaxed">
        {block.sub}
      </p>
      <motion.div
        style={{ scaleX }}
        className={`mt-3 h-px w-8 bg-primary-500/40 ${
          block.side === 'right' ? 'ml-auto origin-right' : 'origin-left'
        }`}
      />
    </motion.div>
  )
}

export default function ScrollSequence() {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const bufferRef = useRef(null)
  const ctxRef = useRef(null)
  const bufCtxRef = useRef(null)
  const currentFrameRef = useRef(-1)
  const targetFrameRef = useRef(0)
  const lerpedFrameRef = useRef(0)
  const prevImgRef = useRef(null)
  const rafRef = useRef(null)
  const [isMobile, setIsMobile] = useState(false)

  const { loaded, progress, getFrame } = useFrameSequence(
    FRAME_COUNT,
    '/images/hero/ezgif-frame-{i}.png'
  )

  // Framer Motion scroll tracking
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')
    setIsMobile(mq.matches)
    const handler = (e) => setIsMobile(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  // Canvas + offscreen buffer
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    ctxRef.current = canvas.getContext('2d')

    const buf = document.createElement('canvas')
    bufferRef.current = buf
    bufCtxRef.current = buf.getContext('2d')

    const resize = () => {
      const parent = canvas.parentElement
      const dpr = Math.min(window.devicePixelRatio, 2)
      const w = parent.clientWidth * dpr
      const h = parent.clientHeight * dpr
      canvas.width = w
      canvas.height = h
      canvas.style.width = parent.clientWidth + 'px'
      canvas.style.height = parent.clientHeight + 'px'
      buf.width = w
      buf.height = h
      if (currentFrameRef.current >= 0) drawFrame(currentFrameRef.current)
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas.parentElement)
    resize()
    return () => observer.disconnect()
  }, [])

  // Cover-fit draw
  const drawCover = useCallback((ctx, img, cw, ch) => {
    const iw = img.naturalWidth
    const ih = img.naturalHeight
    const ca = cw / ch
    const ia = iw / ih
    let sx, sy, sw, sh
    if (ia > ca) {
      sh = ih
      sw = sh * ca
      sx = (iw - sw) / 2
      sy = 0
    } else {
      sw = iw
      sh = sw / ca
      sx = 0
      sy = (ih - sh) / 2
    }
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch)
  }, [])

  // Draw with crossfade blending
  const drawFrame = useCallback(
    (index) => {
      const canvas = canvasRef.current
      const ctx = ctxRef.current
      const buf = bufferRef.current
      const bufCtx = bufCtxRef.current
      if (!ctx || !canvas || !buf || !bufCtx) return

      const img = getFrame(index)
      if (!img || !img.complete || !img.naturalWidth) return

      const cw = canvas.width
      const ch = canvas.height
      const prev = prevImgRef.current

      if (prev && prev !== img && prev.complete && prev.naturalWidth) {
        bufCtx.clearRect(0, 0, cw, ch)
        drawCover(bufCtx, prev, cw, ch)
        ctx.clearRect(0, 0, cw, ch)
        drawCover(ctx, img, cw, ch)
        ctx.globalAlpha = 0.2
        ctx.drawImage(buf, 0, 0)
        ctx.globalAlpha = 1.0
      } else {
        ctx.clearRect(0, 0, cw, ch)
        drawCover(ctx, img, cw, ch)
      }

      prevImgRef.current = img
    },
    [getFrame, drawCover]
  )

  // Listen to scroll progress and set target frame
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    targetFrameRef.current = Math.min(
      FRAME_COUNT - 1,
      Math.floor(v * FRAME_COUNT)
    )
  })

  // Lerp animation loop — smoothly interpolates toward target frame
  useEffect(() => {
    if (!loaded) return

    let running = true

    function tick() {
      if (!running) return

      const target = targetFrameRef.current
      const current = lerpedFrameRef.current

      // Lerp toward target
      lerpedFrameRef.current = lerp(current, target, LERP_SPEED)

      const rounded = Math.round(lerpedFrameRef.current)

      if (rounded !== currentFrameRef.current) {
        currentFrameRef.current = rounded
        drawFrame(rounded)
      }

      rafRef.current = requestAnimationFrame(tick)
    }

    // Draw first frame immediately
    if (currentFrameRef.current < 0) {
      currentFrameRef.current = 0
      lerpedFrameRef.current = 0
      drawFrame(0)
    }

    rafRef.current = requestAnimationFrame(tick)

    return () => {
      running = false
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [loaded, drawFrame])

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0a0a0a]"
      style={{
        height: isMobile ? SCROLL_HEIGHT_MOBILE : SCROLL_HEIGHT_DESKTOP,
      }}
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
        {/* Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {/* Text overlays — edge-positioned, driven by Framer Motion useTransform */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          {textBlocks.map((block, i) => (
            <TextOverlay
              key={i}
              block={block}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>

        {/* Loading */}
        {!loaded && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0a0a0a] gap-4">
            <div className="w-40">
              <div className="h-px bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-primary-500/80"
                  animate={{ width: `${Math.round(progress * 100)}%` }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                />
              </div>
            </div>
            <p className="text-[10px] text-white/20 tracking-widest uppercase">
              Loading
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
