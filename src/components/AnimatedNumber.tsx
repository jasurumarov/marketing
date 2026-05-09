import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type Props = {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  activate: boolean
  durationMs?: number
}

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3
}

export function AnimatedNumber({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  activate,
  durationMs = 1600,
}: Props) {
  const reduce = usePrefersReducedMotion()
  const [display, setDisplay] = useState(reduce || !activate ? value : 0)
  const raf = useRef<number | null>(null)
  const start = useRef<number | null>(null)

  useEffect(() => {
    if (reduce || !activate) {
      setDisplay(value)
      return
    }
    start.current = null
    setDisplay(0)

    const step = (now: number) => {
      if (start.current === null) start.current = now
      const t = Math.min(1, (now - start.current) / durationMs)
      const eased = easeOutCubic(t)
      const next = value * eased
      setDisplay(decimals === 0 ? next : Number(next.toFixed(decimals)))
      if (t < 1) raf.current = requestAnimationFrame(step)
      else setDisplay(decimals === 0 ? Math.round(value) : Number(value.toFixed(decimals)))
    }

    raf.current = requestAnimationFrame(step)
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current)
    }
  }, [activate, decimals, durationMs, reduce, value])

  const formatted =
    decimals === 0
      ? Math.round(display).toLocaleString('ru-RU')
      : display.toLocaleString('ru-RU', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })

  return (
    <>
      {prefix}
      {formatted}
      {suffix}
    </>
  )
}
