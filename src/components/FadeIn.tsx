import type { CSSProperties, ReactNode } from 'react'
import { useInViewOnce } from '../hooks/useInViewOnce'

export function FadeIn({
  children,
  className,
  delayMs = 0,
}: {
  children: ReactNode
  className?: string
  delayMs?: number
}) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>(0.08)

  const style: CSSProperties | undefined =
    delayMs > 0
      ? {
          transitionDelay: inView ? `${delayMs}ms` : '0ms',
        }
      : undefined

  return (
    <div
      ref={ref}
      className={[
        className ?? '',
        'motion-safe:transition-all motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.2,0.8,0.2,1)]',
        inView
          ? 'translate-y-0 opacity-100'
          : 'translate-y-8 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100',
      ].join(' ')}
      style={style}
    >
      {children}
    </div>
  )
}
