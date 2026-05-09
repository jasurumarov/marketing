import { useTheme } from './ThemeProvider'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Светлая тема' : 'Тёмная тема'}
      className="group relative inline-flex size-11 items-center justify-center rounded-full border border-black/10 bg-white/85 text-[#1d1d1f] shadow-sm backdrop-blur-xl transition-[transform,border-color,background-color,color,box-shadow] duration-300 hover:scale-[1.03] hover:border-black/18 dark:border-white/12 dark:bg-white/[0.06] dark:text-[#ffd60a] dark:shadow-[0_8px_32px_rgba(0,0,0,0.45)] dark:hover:border-[#ffd60a]/35"
    >
      {dark ? (
        <SunIcon className="size-[1.125rem]" />
      ) : (
        <MoonIcon className="size-[1.125rem]" />
      )}
    </button>
  )
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <path
        d="M21 13.906A9 9 0 0 1 10.094 3a8.956 8.956 0 0 0-2.04.237 9 9 0 1 0 12.946 12.946A8.955 8.955 0 0 0 21 13.906z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SunIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 2v1.75M12 20.25V22M21.657 21.657l-1.239-1.239M3.582 3.582 2.343 2.343M22 12h-1.75M3.75 12H2M21.657 2.343l-1.239 1.239M3.582 20.418l-1.239 1.239"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}
