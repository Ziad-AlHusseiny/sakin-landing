import * as React from 'react'

export const HERO_VIDEO_SRC =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4'

const isVitest = import.meta.env.MODE === 'test'

function scheduleIdle(fn: () => void, timeout: number): () => void {
  if (typeof requestIdleCallback !== 'undefined') {
    const id = requestIdleCallback(fn, { timeout })
    return () => cancelIdleCallback(id)
  }
  const id = window.setTimeout(fn, Math.min(400, timeout))
  return () => clearTimeout(id)
}

function motionAndDataPolicy(): 'animate' | 'still' {
  if (typeof window === 'undefined') return 'animate'
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return 'still'
  }
  const conn = (
    navigator as Navigator & { connection?: { saveData?: boolean } }
  ).connection
  if (conn?.saveData) return 'still'
  return 'animate'
}

type HeroVideoProps = {
  className?: string
}

/**
 * Defers the MP4 until the main thread is idle (saves early bandwidth & main-thread work).
 * Skips the video entirely for reduced-motion and Save-Data users (gradient + stars remain).
 */
export function HeroVideo({ className }: HeroVideoProps) {
  const [policy, setPolicy] = React.useState(() => motionAndDataPolicy())
  const [srcReady, setSrcReady] = React.useState(() => isVitest)

  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setPolicy(motionAndDataPolicy())
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  React.useEffect(() => {
    if (policy !== 'animate') return
    if (isVitest) return
    return scheduleIdle(() => setSrcReady(true), 1600)
  }, [policy])

  if (policy === 'still') {
    return null
  }

  return (
    <video
      className={className}
      preload={srcReady ? 'metadata' : 'none'}
      autoPlay
      loop
      muted
      playsInline
      aria-hidden
    >
      {srcReady ? (
        <source src={HERO_VIDEO_SRC} type="video/mp4" />
      ) : null}
    </video>
  )
}
