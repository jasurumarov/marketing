export function DashboardMockup() {
  return (
    <div
      className="relative mx-auto mt-14 w-full max-w-lg overflow-hidden rounded-[1.75rem] border border-black/10 bg-white/70 p-4 shadow-[0_24px_80px_-12px_rgba(0,0,0,0.15)] backdrop-blur-2xl transition-colors duration-500 dark:border-white/[0.09] dark:bg-[#16161f]/72 dark:shadow-[0_24px_100px_-8px_rgba(0,0,0,0.75)]"
      aria-hidden
    >
      <div className="mb-4 flex items-center justify-between px-2">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]/90" />
          <span className="size-2.5 rounded-full bg-[#febc2e]/90 dark:bg-[#ffd60a]" />
          <span className="size-2.5 rounded-full bg-[#28c840]/90" />
        </div>
        <div className="h-2 w-24 rounded-full bg-black/[0.06] dark:bg-white/[0.08]" />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <div className="rounded-2xl border border-black/[0.06] bg-gradient-to-br from-[#eef5ff] to-white p-4 dark:border-white/[0.08] dark:from-[#1a2744]/80 dark:to-[#121218]/90">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#86868b] dark:text-[#a1a1a6]">
            Лиды
          </p>
          <div className="mt-2 flex items-end gap-1">
            <span className="text-2xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white">
              1&nbsp;240
            </span>
            <span className="mb-0.5 rounded-md bg-emerald-500/15 px-1.5 py-0.5 text-[11px] font-medium text-emerald-600 dark:bg-[#ffd60a]/20 dark:text-[#ffd60a]">
              +18%
            </span>
          </div>
          <div className="mt-4 flex h-14 items-end gap-1 opacity-95">
            {[40, 55, 48, 70, 62, 88, 95].map((h, i) => (
              <div
                key={String(i)}
                className="flex-1 rounded-t bg-gradient-to-t from-[#0071e3] to-[#5eb0ff] dark:from-[#3d89ff] dark:to-[#8ec5ff]"
                style={{
                  height: `${h}%`,
                  animationDelay: `${i * 55}ms`,
                }}
              />
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <div className="rounded-2xl border border-black/[0.06] bg-white/95 p-3 dark:border-white/[0.08] dark:bg-[#1c1c26]/92">
            <p className="text-[11px] text-[#86868b] dark:text-[#a1a1a6]">
              CPA
            </p>
            <p className="text-lg font-semibold text-[#1d1d1f] dark:text-white">
              12&nbsp;340&nbsp;₽
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.05] dark:bg-white/[0.08]">
              <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-[#0071e3] to-[#ffd60a] dark:from-[#4da3ff] dark:to-[#ffd60a]" />
            </div>
          </div>
          <div className="rounded-2xl border border-black/[0.06] bg-white/95 p-3 dark:border-white/[0.08] dark:bg-[#1c1c26]/92">
            <p className="text-[11px] text-[#86868b] dark:text-[#a1a1a6]">
              ROMI
            </p>
            <p className="text-lg font-semibold text-[#b45309] dark:text-[#ffd60a]">
              3,4×
            </p>
          </div>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {['Meta', 'Google', 'Direct'].map((ch) => (
          <div
            key={ch}
            className="rounded-xl border border-black/[0.05] bg-black/[0.03] px-2 py-2 text-center text-[11px] font-medium text-[#424245] dark:border-white/[0.07] dark:bg-white/[0.04] dark:text-neutral-300"
          >
            {ch}
          </div>
        ))}
      </div>
    </div>
  )
}
