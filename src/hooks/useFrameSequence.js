import { useRef, useState, useEffect, useCallback } from 'react'

const KEYFRAME_STEP = 8

export default function useFrameSequence(frameCount, pathTemplate) {
  const framesRef = useRef(new Array(frameCount).fill(null))
  const loadedSetRef = useRef(new Set())
  const [loaded, setLoaded] = useState(false)
  const [progress, setProgress] = useState(0)

  const isMobile =
    typeof window !== 'undefined' &&
    window.matchMedia('(max-width: 768px)').matches
  const step = isMobile ? 3 : 1

  const buildPath = useCallback(
    (index) =>
      pathTemplate.replace('{i}', String(index + 1).padStart(3, '0')),
    [pathTemplate]
  )

  const loadFrame = useCallback(
    (index) =>
      new Promise((resolve) => {
        if (framesRef.current[index]) {
          resolve(framesRef.current[index])
          return
        }
        const img = new Image()
        img.src = buildPath(index)
        const onDone = () => {
          framesRef.current[index] = img
          loadedSetRef.current.add(index)
          resolve(img)
        }
        if (img.decode) {
          img.onload = () => img.decode().then(onDone).catch(onDone)
        } else {
          img.onload = onDone
        }
        img.onerror = () => resolve(null)
      }),
    [buildPath]
  )

  useEffect(() => {
    let cancelled = false

    async function preload() {
      // Phase 1: Dense keyframes for smooth early scrolling
      const keyframes = []
      for (let i = 0; i < frameCount; i += KEYFRAME_STEP) {
        keyframes.push(i)
      }
      if (!keyframes.includes(frameCount - 1)) {
        keyframes.push(frameCount - 1)
      }

      // Load keyframes in small parallel batches
      const keyBatch = 6
      for (let b = 0; b < keyframes.length; b += keyBatch) {
        if (cancelled) return
        await Promise.all(
          keyframes.slice(b, b + keyBatch).map((i) => loadFrame(i))
        )
        setProgress(loadedSetRef.current.size / frameCount)
      }
      if (cancelled) return
      setLoaded(true)

      // Phase 2: Fill remaining frames — midpoints first for best interpolation
      const remaining = []
      for (let i = 0; i < frameCount; i += step) {
        if (!keyframes.includes(i)) remaining.push(i)
      }

      const batchSize = 10
      for (let b = 0; b < remaining.length; b += batchSize) {
        if (cancelled) return
        await Promise.all(
          remaining.slice(b, b + batchSize).map((i) => loadFrame(i))
        )
        if (cancelled) return
        setProgress(loadedSetRef.current.size / frameCount)
        await new Promise((r) => setTimeout(r, 20))
      }
    }

    preload()
    return () => {
      cancelled = true
    }
  }, [frameCount, step, loadFrame])

  const getFrame = useCallback(
    (index) => {
      const clamped = Math.max(0, Math.min(frameCount - 1, index))
      if (framesRef.current[clamped]) return framesRef.current[clamped]

      let low = clamped
      let high = clamped
      while (low >= 0 || high < frameCount) {
        if (low >= 0 && framesRef.current[low]) return framesRef.current[low]
        if (high < frameCount && framesRef.current[high])
          return framesRef.current[high]
        low--
        high++
      }
      return null
    },
    [frameCount]
  )

  return { frames: framesRef, loaded, progress, getFrame }
}
