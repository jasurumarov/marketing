import { useInViewOnce } from '../hooks/useInViewOnce'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type BarChartProps = {
  title: string
  labels: string[]
  values: number[]
  unit?: string
}

export function BarChart({ title, labels, values, unit = '' }: BarChartProps) {
  const max = Math.max(...values, 1)
  const maxBarPx = 160
  const { ref, inView } = useInViewOnce<HTMLDivElement>(0.12)
  const reduce = usePrefersReducedMotion()

  return (
    <div
      ref={ref}
      className="lp-glass lp-glass-solid rounded-3xl border p-7 shadow-[0_12px_48px_-8px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_64px_-6px_rgba(0,0,0,0.65)]"
    >
      <p className="mb-8 text-center text-sm font-semibold tracking-wide lp-heading">
        {title}
      </p>
      <div className="flex h-52 items-end justify-between gap-2 sm:gap-3">
        {values.map((v, i) => {
          const barH = Math.max(Math.round((v / max) * maxBarPx), 14)
          const delay = `${i * 90}ms`
          const animate = inView && !reduce
          return (
            <div
              key={labels[i]}
              className="flex min-w-0 flex-1 flex-col items-center justify-end gap-2"
            >
              <span className="text-xs font-semibold text-[#0071e3] dark:text-[#ffd60a]">
                {v}
                {unit}
              </span>
              <div
                className="lp-bars-rise w-full max-w-[3.25rem] origin-bottom rounded-t-lg bg-gradient-to-t from-[#0071e3] via-[#3d89ff] to-[#ffd60a]/90 dark:from-[#3d89ff] dark:via-[#66b4ff] dark:to-[#ffd60a]"
                style={{
                  height: barH,
                  minHeight: 14,
                  transform: animate ? 'scaleY(1)' : 'scaleY(0)',
                  transition: `transform 0.85s cubic-bezier(0.2, 0.8, 0.2, 1) ${delay}`,
                }}
                role="presentation"
              />
              <span className="text-center text-[11px] lp-muted sm:text-xs">
                {labels[i]}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

type StepChartProps = {
  title: string
  steps: { label: string; value: string }[]
}

export function StepGrowthChart({ title, steps }: StepChartProps) {
  return (
    <div className="lp-glass lp-glass-solid rounded-3xl border p-7">
      <p className="mb-6 text-center text-sm font-semibold lp-heading">{title}</p>
      <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
        {steps.map((s, i) => (
          <div key={`${s.label}-${i}`} className="flex items-center gap-2">
            <span className="rounded-full border lp-border-subtle px-4 py-2 font-medium lp-glass-solid lp-chip lp-heading shadow-sm transition-transform duration-300 hover:scale-[1.04]">
              {s.label}
            </span>
            {i < steps.length - 1 && (
              <span className="text-lg lp-muted" aria-hidden>
                →
              </span>
            )}
          </div>
        ))}
      </div>
      <p className="mt-5 text-center text-xs lp-muted">
        Прогноз зависит от вводных и тестов первых недель
      </p>
    </div>
  )
}
