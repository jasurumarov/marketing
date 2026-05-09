import { useEffect, useRef, useState } from 'react'

export function useInViewOnce<T extends Element>(threshold = 0.2): {
  ref: React.RefObject<T | null>
  inView: boolean
} {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node || inView) return

    const obs = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setInView(true)
          obs.disconnect()
        }
      },
      { threshold, rootMargin: '40px 0px' },
    )
    obs.observe(node)
    return () => obs.disconnect()
  }, [inView, threshold])

  return { ref, inView }
}
