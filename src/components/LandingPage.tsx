import type { ReactNode } from 'react'
import { AnimatedNumber } from './AnimatedNumber'
import { BarChart, StepGrowthChart } from './Charts'
import { DashboardMockup } from './DashboardMockup'
import { FadeIn } from './FadeIn'
import { ThemeToggle } from '../theme/ThemeToggle'
import { useInViewOnce } from '../hooks/useInViewOnce'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

function SectionTitle({
  children,
  subtitle,
  id,
}: {
  children: ReactNode
  subtitle?: string
  id?: string
}) {
  return (
    <div id={id} className="mx-auto mb-14 max-w-3xl text-center">
      <h2 className="text-4xl font-bold tracking-[-0.02em] lp-heading sm:text-5xl sm:leading-[1.06] md:text-6xl md:tracking-[-0.03em]">
        {children}
      </h2>
      {subtitle && (
        <p className="mt-5 text-lg leading-relaxed lp-muted">{subtitle}</p>
      )}
    </div>
  )
}

function PrimaryButton({
  children,
  href,
  className,
}: {
  children: ReactNode
  href: string
  className?: string
}) {
  return (
    <a
      href={href}
      className={cx(
        'lp-cta-strong shadow-[0_6px_24px_-4px_rgba(0,113,227,0.45)] dark:shadow-[0_10px_40px_-4px_rgba(77,163,255,0.35)] inline-flex min-h-[48px] items-center justify-center rounded-full px-8 text-[17px] font-medium transition-[transform,filter,box-shadow] hover:brightness-[1.04] hover:shadow-lg active:scale-[0.98]',
        className,
      )}
    >
      {children}
    </a>
  )
}

function SecondaryButton({
  children,
  href,
  variant = 'default',
  className,
}: {
  children: ReactNode
  href: string
  variant?: 'default' | 'hero'
  className?: string
}) {
  const heroStyles =
    'border border-neutral-900/15 bg-transparent text-[#1d1d1f] hover:bg-black/[0.04] dark:border-white/55 dark:bg-transparent dark:text-white dark:hover:border-white dark:hover:bg-white/[0.08]'
  const defaultStyles =
    'border-[#0071e3] lp-accent-blue bg-white/65 backdrop-blur-md hover:bg-[#0071e3]/10 dark:border-[#ffd60a]/75 dark:bg-white/[0.04] dark:text-[#ffd60a] dark:hover:bg-[#ffd60a]/10 dark:hover:shadow-[0_0_0_1px_rgba(255,214,10,0.35)]'

  return (
    <a
      href={href}
      className={cx(
        'inline-flex min-h-[52px] items-center justify-center rounded-full border px-8 text-[17px] font-medium transition-[transform,border-color,background-color,color,box-shadow] active:scale-[0.98]',
        variant === 'hero' ? heroStyles : defaultStyles,
        className,
      )}
    >
      {children}
    </a>
  )
}

const problemIconSz = 'size-7 shrink-0'

const problemCards = [
  {
    ru: 'Хаотичный маркетинг без системы',
    uz: 'Tizimsiz xaotik marketing',
    en: '*Chaotic marketing without a system*',
    icon: (
      <svg
        className={problemIconSz}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        aria-hidden
      >
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
        <path d="M12 9v4M12 17h.01" />
      </svg>
    ),
  },
  {
    ru: 'Нет стабильного потока заявок',
    uz: "Barqaror so'rovlar oqimi yo'q",
    en: '*No stable lead flow*',
    icon: (
      <svg
        className={problemIconSz}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M3 3v18h18" />
        <path d="M7 16l4-5 3 3 5-7" />
      </svg>
    ),
  },
  {
    ru: 'Нет контроля и прозрачности',
    uz: "Nazorat va shaffoflik yo'q",
    en: '*No control or transparency*',
    icon: (
      <svg
        className={problemIconSz}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
        <path d="M2 2l20 20" />
      </svg>
    ),
  },
  {
    ru: 'Бюджет тратится — результата нет',
    uz: 'Byudjet sarflanadi — natija yo\'q',
    en: '*Budget spent — no results*',
    icon: (
      <svg
        className={problemIconSz}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        aria-hidden
      >
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
      </svg>
    ),
  },
]

function KpiGrid() {
  const { ref, inView } = useInViewOnce<HTMLDivElement>(0.12)
  const items = [
    { label: 'Leads', value: 1240, decimals: 0, suffix: '' },
    { label: 'CPL', value: 2450, decimals: 0, suffix: ' ₽' },
    { label: 'Conversion', value: 18.4, decimals: 1, suffix: '%' },
    { label: 'Sales', value: 186, decimals: 0, suffix: '' },
    { label: 'ROAS / ROMI', value: 4.2, decimals: 1, suffix: '×' },
  ] as const

  return (
    <div
      ref={ref}
      className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-3 lg:grid-cols-5"
    >
      {items.map((m) => (
        <div
          key={m.label}
          className="lp-glass lp-glass-solid lp-glass-hover rounded-3xl p-8 text-center"
        >
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] lp-muted">
            {m.label}
          </p>
          <p className="mt-4 text-[1.85rem] font-semibold tracking-tight lp-heading tabular-nums sm:text-[2rem]">
            <AnimatedNumber
              value={m.value}
              decimals={m.decimals}
              suffix={m.suffix}
              activate={inView}
              durationMs={1700}
            />
          </p>
        </div>
      ))}
    </div>
  )
}

export function LandingPage() {
  return (
    <div className="lp-page selection:bg-[#0071e3]/22 dark:selection:bg-[#ffd60a]/28">
      {/* Nav — layout like reference: logo | centered links | actions */}
      <header className="lp-nav sticky top-0 z-50 border-b backdrop-blur-xl">
        <div className="relative mx-auto flex min-h-[3.5rem] max-w-6xl items-center justify-end gap-3 px-5 py-3 sm:min-h-[3.75rem] sm:py-3.5">
          <a
            href="#top"
            className="lp-heading group absolute left-5 top-1/2 flex -translate-y-1/2 items-center gap-2.5 text-base font-semibold tracking-tight transition-opacity hover:opacity-[0.9] sm:left-8"
          >
            <span className="relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full ring-1 ring-black/8 dark:ring-white/15">
              <img
                src="/favicon.svg"
                alt=""
                width={32}
                height={32}
                className="size-7 object-contain"
                decoding="async"
              />
            </span>
            <span className="hidden sm:inline">Performance Lab</span>
          </a>
          <nav className="absolute left-1/2 top-1/2 hidden max-w-[min(100vw-12rem,42rem)] -translate-x-1/2 -translate-y-1/2 items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-600 dark:text-white/55 md:flex lg:gap-11 lg:text-[12px]">
            <a
              href="#solution"
              className="whitespace-nowrap transition-colors hover:text-[#0071e3] dark:hover:text-[#ffd60a]"
            >
              Решение
            </a>
            <a
              href="#model"
              className="whitespace-nowrap transition-colors hover:text-[#0071e3] dark:hover:text-[#ffd60a]"
            >
              Модель
            </a>
            <a
              href="#channels"
              className="whitespace-nowrap transition-colors hover:text-[#0071e3] dark:hover:text-[#ffd60a]"
            >
              Каналы
            </a>
            <a
              href="#tariffs"
              className="whitespace-nowrap transition-colors hover:text-[#0071e3] dark:hover:text-[#ffd60a]"
            >
              Тарифы
            </a>
            <a
              href="#faq"
              className="whitespace-nowrap transition-colors hover:text-[#0071e3] dark:hover:text-[#ffd60a]"
            >
              Вопросы
            </a>
          </nav>
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <ThemeToggle />
            <PrimaryButton href="#cta" className="!min-h-[44px] !px-5 !text-[14px] !font-semibold sm:!px-7 sm:!text-[15px]">
              Консультация
            </PrimaryButton>
          </div>
        </div>
      </header>

      {/* 1 Hero */}
      <section
        id="top"
        className="lp-band relative overflow-hidden px-5 pb-28 pt-20 sm:pb-36 sm:pt-28"
      >
        <div className="pointer-events-none absolute inset-0 opacity-45 dark:opacity-[0.55]" aria-hidden>
          <div className="absolute -left-32 top-0 h-[440px] w-[440px] rounded-full blur-3xl bg-[radial-gradient(circle,#b8dcff_0%,transparent_68%)] dark:bg-[radial-gradient(circle,rgba(77,163,255,0.45)_0%,transparent_72%)]" />
          <div className="absolute -right-32 bottom-0 h-[460px] w-[460px] rounded-full blur-3xl bg-[radial-gradient(circle,#e4d7ff_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(255,214,10,0.22)_0%,transparent_70%)]" />
          <div className="absolute left-1/2 top-1/3 h-64 w-[120%] -translate-x-1/2 rounded-full blur-[100px] dark:bg-[radial-gradient(circle,rgba(0,113,227,0.12)_0%,transparent_62%)]" />
        </div>
        <div className="relative mx-auto max-w-[58rem]">
          <FadeIn className="text-center">
            <p className="text-[12px] font-semibold uppercase tracking-[0.24em] lp-muted sm:text-[13px]">
              Marketing agency
            </p>
            <h1 className="mt-5 text-[clamp(2.05rem,6.5vw,4.85rem)] font-bold uppercase leading-[0.96] tracking-[-0.045em] lp-heading">
              PERFORMANCE{' '}
              <span className="bg-gradient-to-br from-[#c9a227] via-[#e8bc2e] to-[#ffd60a] bg-clip-text text-transparent dark:from-[#ffe066] dark:via-[#ffd60a] dark:to-[#c9a227]">
                MARKETING
              </span>{' '}
              & SALES
            </h1>
            <p className="mx-auto mt-6 max-w-[34rem] text-xl font-semibold leading-snug lp-heading sm:text-2xl sm:leading-tight">
              Маркетинг и продажи, которые работают на результат
            </p>
            <p className="mx-auto mt-7 max-w-[40rem] text-base leading-relaxed lp-body sm:text-lg">
              Запускаем систему привлечения клиентов, настраиваем рекламу,
              аналитику и продажи так, чтобы бизнес видел понятные цифры: лиды,
              заявки, продажи, прибыль и окупаемость.
            </p>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              <PrimaryButton href="#cta" className="!min-h-[54px] !px-10 !text-[18px]">
                Получить консультацию
              </PrimaryButton>
              <SecondaryButton href="#cases" variant="hero">
                Смотреть кейсы
              </SecondaryButton>
            </div>
            <div className="mx-auto mt-12 flex max-w-xl flex-wrap justify-center gap-2 sm:gap-2.5">
              {[
                'Performance marketing',
                'Sales system',
                'Analytics',
                'Growth system',
              ].map((b) => (
                <span
                  key={b}
                  className="lp-chip lp-chip-hover px-4 py-2 text-[13px] font-medium tracking-tight sm:px-5 sm:py-2.5 sm:text-sm"
                >
                  {b}
                </span>
              ))}
            </div>
          </FadeIn>
          <FadeIn delayMs={120} className="mx-auto mt-16 flex max-w-lg justify-center sm:mt-20">
            <DashboardMockup />
          </FadeIn>
        </div>
      </section>

      {/* 2 Problem */}
      <section className="border-t lp-border-subtle lp-panel px-5 py-28 sm:py-32">
        <div id="problem" className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] sm:text-[12px]">
            <span className="lp-accent-blue dark:text-[#4da3ff]">02</span>
            <span className="lp-heading"> — PROBLEM</span>
          </p>
          <h2 className="text-4xl font-bold tracking-[-0.02em] lp-heading sm:text-5xl md:text-6xl md:tracking-[-0.03em]">
            ПРОБЛЕМА
          </h2>
          <p className="mt-5 text-[13px] font-medium uppercase tracking-[0.22em] lp-muted">
            MUAMMO
          </p>
          <p className="mt-2 text-sm italic lp-accent-blue dark:text-[#4da3ff]">
            *THE PROBLEM*
          </p>
        </div>
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2">
          {problemCards.map((c) => (
            <article
              key={c.ru}
              className="lp-glass lp-soft lp-glass-hover border lp-border-subtle p-10"
            >
              <div className="flex gap-5 sm:gap-6">
                <div
                  className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-red-500/12 text-red-500/85 ring-1 ring-red-500/25 dark:bg-red-500/15 dark:text-red-400/95"
                  aria-hidden
                >
                  {c.icon}
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <h3 className="text-xl font-semibold lp-heading">{c.ru}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed lp-muted">
                    {c.uz}
                  </p>
                  <p className="mt-2 text-[13px] italic leading-snug lp-accent-blue dark:text-[#4da3ff]">
                    {c.en}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <FadeIn className="mx-auto mt-16 max-w-3xl text-center">
          <p className="text-xl font-bold leading-snug text-[#b8860b] dark:text-[#ffd60a] sm:text-[1.35rem] md:text-[1.5rem]">
            87% бизнесов теряют деньги из-за отсутствия системы
          </p>
          <p className="mt-4 text-sm leading-relaxed lp-muted">
            87% bizneslar tizim yo&apos;qligi sababli pul yo&apos;qotadi
          </p>
          <p className="mt-2 text-sm italic lp-accent-blue dark:text-[#4da3ff]">
            *87% of businesses lose money due to lack of a system*
          </p>
        </FadeIn>
      </section>

      {/* 3 Solution */}
      <section id="solution" className="lp-band border-t lp-border-subtle px-5 py-28 sm:py-32">
        <SectionTitle>РЕШЕНИЕ</SectionTitle>
        <p className="mx-auto mb-14 max-w-3xl text-center text-lg leading-relaxed lp-body">
          Мы строим performance-систему: привлекаем целевой трафик, упаковываем
          оффер, настраиваем воронку, подключаем аналитику и помогаем отделу
          продаж доводить лиды до сделки.
        </p>
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              t: 'Маркетинговая стратегия',
              d: 'Анализ ниши, аудит текущих каналов, позиционирование, оффер и план роста.',
            },
            {
              t: 'Рекламные кампании',
              d: 'Запуск и оптимизация performance-рекламы под заявки и продажи.',
            },
            {
              t: 'Воронка и упаковка',
              d: 'Лендинги, квизы, лид-формы, креативы и точки касания.',
            },
            {
              t: 'Продажи и CRM',
              d: 'Скрипты, этапы обработки заявок, контроль качества и работа с менеджерами.',
            },
            {
              t: 'Аналитика',
              d: 'Сквозная аналитика, отчёты, KPI, ROMI/ROAS, стоимость лида и продажи.',
            },
            {
              t: 'Оптимизация',
              d: 'Регулярные гипотезы, A/B тесты, улучшение связок и масштабирование.',
            },
          ].map((c) => (
            <article
              key={c.t}
              className="lp-glass lp-glass-solid lp-glass-hover border lp-border-subtle p-9"
            >
              <h3 className="text-lg font-semibold lp-heading">{c.t}</h3>
              <p className="mt-3 leading-relaxed lp-muted">{c.d}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 4 Business model */}
      <section id="model" className="lp-panel border-t lp-border-subtle px-5 py-28 sm:py-32">
        <SectionTitle>БИЗНЕС-МОДЕЛЬ</SectionTitle>
        <div className="mx-auto max-w-4xl text-center">
          <p className="lp-glass lp-glass-solid rounded-[1.35rem] border lp-border-subtle px-6 py-5 text-lg font-semibold tracking-tight lp-heading sm:text-xl">
            Трафик → Лид → Консультация → Продажа → Повторная покупка / LTV
          </p>
          <p className="mx-auto mt-10 max-w-3xl leading-relaxed lp-body">
            Мы смотрим на маркетинг не как на набор рекламных кабинетов, а как
            на финансовую модель. Важно не только получить лид, но и понимать,
            сколько он стоит, сколько приносит и как быстро окупается.
          </p>
          <ul className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-3 text-left text-sm font-medium">
            {[
              'CPL — стоимость лида',
              'CPA — стоимость продажи',
              'CR — конверсия',
              'ROAS / ROMI — окупаемость рекламы',
              'LTV — ценность клиента',
            ].map((m) => (
              <li
                key={m}
                className="lp-chip lp-chip-hover rounded-full px-5 py-2.5 lp-body"
              >
                {m}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 How it works */}
      <section className="lp-band border-t lp-border-subtle px-5 py-28 sm:py-32">
        <SectionTitle>КАК ЭТО РАБОТАЕТ</SectionTitle>
        <ol className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {[
            {
              n: '1',
              t: 'Диагностика',
              d: 'Анализируем нишу, текущие каналы, сайт, рекламу, CRM и отдел продаж.',
            },
            {
              n: '2',
              t: 'Стратегия',
              d: 'Формируем оффер, воронку, медиаплан, гипотезы и KPI.',
            },
            {
              n: '3',
              t: 'Запуск',
              d: 'Настраиваем рекламу, аналитику, креативы, посадочные страницы и CRM.',
            },
            {
              n: '4',
              t: 'Оптимизация',
              d: 'Отслеживаем цифры, отключаем слабые связки, усиливаем рабочие.',
            },
            {
              n: '5',
              t: 'Масштабирование',
              d: 'Увеличиваем бюджет только там, где видим прогнозируемую окупаемость.',
            },
          ].map((s) => (
            <li
              key={s.n}
              className="lp-glass lp-glass-solid lp-glass-hover relative border lp-border-subtle p-8"
            >
              <span className="text-sm font-semibold lp-accent-blue dark:text-[#ffd60a]">
                Шаг {s.n}
              </span>
              <h3 className="mt-3 text-lg font-semibold lp-heading">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed lp-muted">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 6 Channels */}
      <section id="channels" className="lp-panel border-t lp-border-subtle px-5 py-28 sm:py-32">
        <SectionTitle>КАНАЛЫ</SectionTitle>
        <p className="mx-auto mb-12 max-w-3xl text-center lp-body">
          Подбираем каналы под нишу, маржинальность, цикл сделки и бюджет
          клиента.
        </p>
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-2">
          {[
            'Meta Ads / Instagram',
            'Google Ads / Search',
            'Яндекс Директ',
            'TikTok / Reels traffic',
            'Telegram Ads',
            'SEO / Content',
            'Retargeting',
            'Landing pages',
            'CRM / Sales scripts',
            'Analytics dashboards',
          ].map((ch) => (
            <span
              key={ch}
              className="lp-chip lp-chip-hover px-5 py-2.5 text-sm font-medium lp-heading"
            >
              {ch}
            </span>
          ))}
        </div>
      </section>

      {/* 7 What you get */}
      <section className="lp-band border-t lp-border-subtle px-5 py-28 sm:py-32">
        <SectionTitle>ЧТО ВЫ ПОЛУЧАЕТЕ</SectionTitle>
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            'Аудит маркетинга и продаж',
            'Стратегию роста',
            'Настроенную рекламную систему',
            'Воронку привлечения клиентов',
            'CRM и контроль обработки лидов',
            'Сквозную аналитику',
            'Еженедельные отчёты',
            'План оптимизации и масштабирования',
          ].map((x) => (
            <div
              key={x}
              className="lp-glass lp-glass-solid lp-glass-hover flex items-start gap-4 rounded-2xl border lp-border-subtle p-7"
            >
              <span className="mt-1.5 inline-block h-2 w-2 shrink-0 rounded-full bg-[#0071e3] shadow-[0_0_14px_rgba(0,113,227,0.55)] dark:bg-[#ffd60a] dark:shadow-[0_0_16px_rgba(255,214,10,0.45)]" />
              <span className="font-medium leading-snug lp-heading">{x}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 8 Responsibility */}
      <section className="lp-panel border-t lp-border-subtle px-5 py-28 sm:py-32">
        <SectionTitle>ЗОНЫ ОТВЕТСТВЕННОСТИ</SectionTitle>
        <div className="lp-glass lp-glass-solid mx-auto max-w-4xl overflow-hidden rounded-[1.5rem] border lp-border-subtle">
          <div className="grid sm:grid-cols-2">
            <div className="border-b lp-border-subtle lp-band px-8 py-7 text-lg font-semibold lp-heading sm:border-b-0 sm:border-r">
              Агентство
            </div>
            <div className="border-b lp-border-subtle lp-band px-8 py-7 text-lg font-semibold lp-heading">
              Клиент
            </div>
            <ul className="space-y-2.5 border-b sm:border-r lp-border-subtle px-8 py-7 lp-body">
              {[
                'стратегия',
                'запуск рекламы',
                'креативы',
                'аналитика',
                'гипотезы',
                'оптимизация',
                'отчётность',
                'рекомендации по продажам',
              ].map((x) => (
                <li key={x}>— {x}</li>
              ))}
            </ul>
            <ul className="space-y-2.5 px-8 py-7 lp-body">
              {[
                'продукт',
                'цены',
                'качество сервиса',
                'обработка заявок',
                'менеджеры продаж',
                'выполнение договорённостей',
                'обратная связь',
                'доступы и материалы',
              ].map((x) => (
                <li key={x}>— {x}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mx-auto mt-10 max-w-2xl text-center lp-muted">
          Мы отвечаем за систему привлечения и аналитику. Клиент отвечает за
          продукт, сервис и своевременную обработку заявок.
        </p>
      </section>

      {/* 9 Analytics */}
      <section className="lp-band border-t lp-border-subtle px-5 py-28 sm:py-32">
        <SectionTitle>АНАЛИТИКА</SectionTitle>
        <FadeIn delayMs={60}>
          <KpiGrid />
        </FadeIn>
        <FadeIn delayMs={120} className="mx-auto mt-16 max-w-4xl">
          <BarChart
            title="Рост заявок и продаж по месяцам"
            labels={[
              'Месяц 1',
              'Месяц 2',
              'Месяц 3',
              'Месяц 4',
              'Месяц 5',
              'Месяц 6',
            ]}
            values={[42, 58, 71, 86, 98, 112]}
          />
        </FadeIn>
      </section>

      {/* 10 Unit economics */}
      <section className="lp-panel border-t lp-border-subtle px-5 py-28 sm:py-32">
        <SectionTitle>UNIT-ЭКОНОМИКА</SectionTitle>
        <p className="mx-auto mb-10 max-w-3xl text-center leading-relaxed lp-body">
          Перед масштабированием считаем экономику: сколько стоит лид, сколько
          стоит продажа, какая маржа, какая окупаемость и какой бюджет можно
          безопасно увеличивать.
        </p>
        <div className="lp-glass lp-glass-solid mx-auto max-w-5xl overflow-x-auto rounded-[1.35rem] border lp-border-subtle">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="lp-band lp-heading">
                <th className="p-4 font-semibold">Показатель</th>
                <th className="p-4 font-semibold">До работы</th>
                <th className="p-4 font-semibold">После работы</th>
                <th className="p-4 font-semibold">Изменение</th>
              </tr>
            </thead>
            <tbody className="lp-panel divide-y divide-black/10 dark:divide-white/10 [&_td]:lp-body dark:[&_td]:opacity-[0.94]">
              {[
                ['Бюджет', '400 000 ₽', '520 000 ₽', '+30%'],
                ['Лиды', '340', '612', '+80%'],
                ['CPL', '3 200 ₽', '2 450 ₽', '−23%'],
                ['Конверсия в продажу', '9%', '14%', '+56%'],
                ['Продажи', '31', '86', '+177%'],
                ['Выручка', '2,1 млн ₽', '4,8 млн ₽', '+129%'],
                ['Прибыль', '420 000 ₽', '1,1 млн ₽', '+162%'],
                ['ROMI', '1,8x', '3,4x', '+89%'],
              ].map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, ci) => (
                    <td key={`${row[0]}-${ci}`} className="p-4 text-[#424245]">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 11 Cases */}
      <section id="cases" className="lp-band border-t lp-border-subtle px-5 py-28 sm:py-32">
        <SectionTitle>КЕЙСЫ</SectionTitle>
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {[
            {
              title: 'Рост заявок',
              r: '+127%',
              d: 'Оптимизировали оффер, рекламу и посадочную страницу.',
            },
            {
              title: 'Снижение стоимости лида',
              r: '−38%',
              d: 'Пересобрали рекламные связки и отключили неэффективные каналы.',
            },
            {
              title: 'Рост продаж',
              r: '+84%',
              d: 'Улучшили обработку заявок, CRM и аналитику отдела продаж.',
            },
          ].map((c) => (
            <article
              key={c.title}
              className="lp-glass lp-glass-solid lp-glass-hover border lp-border-subtle p-10"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.14em] lp-muted">
                Результат
              </p>
              <p className="mt-3 text-4xl font-semibold tracking-tight lp-accent-blue dark:text-[#ffd60a]">
                {c.r}
              </p>
              <h3 className="mt-5 text-xl font-semibold lp-heading">{c.title}</h3>
              <p className="mt-3 leading-relaxed lp-muted">{c.d}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 12 Process */}
      <section className="lp-panel border-t lp-border-subtle px-5 py-28 sm:py-32">
        <SectionTitle>ПРОЦЕСС</SectionTitle>
        <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3">
          {[
            'Брифинг',
            'Аудит',
            'Стратегия',
            'Подготовка',
            'Запуск',
            'Оптимизация',
            'Масштабирование',
          ].map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <span className="lp-chip lp-chip-hover px-5 py-2.5 text-sm font-medium lp-heading">
                {i + 1}. {s}
              </span>
              {i < 6 && (
                <span className="hidden lp-muted sm:inline" aria-hidden>
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 13 Tariffs */}
      <section id="tariffs" className="lp-band border-t lp-border-subtle px-5 py-28 sm:py-32">
        <SectionTitle>ТАРИФЫ</SectionTitle>
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              name: 'Start',
              desc: 'Для малого бизнеса и теста гипотез.',
              price: 'от 49 000 ₽',
              items: [
                'аудит',
                'базовая стратегия',
                'запуск рекламы',
                'еженедельный отчёт',
              ],
            },
            {
              name: 'Growth',
              desc: 'Для бизнеса, который уже получает заявки и хочет расти.',
              price: 'от 99 000 ₽',
              items: [
                'стратегия',
                'реклама',
                'креативы',
                'аналитика',
                'оптимизация',
              ],
            },
            {
              name: 'Pro',
              desc: 'Для активного масштабирования.',
              price: 'от 179 000 ₽',
              items: [
                'performance-система',
                'несколько каналов',
                'CRM-рекомендации',
                'регулярные гипотезы',
                'отчёты по KPI',
              ],
            },
            {
              name: 'Scale',
              desc: 'Для компаний с отделом продаж.',
              price: 'от 299 000 ₽',
              items: [
                'комплексная воронка',
                'сквозная аналитика',
                'работа с продажами',
                'масштабирование бюджета',
              ],
            },
            {
              name: 'Enterprise',
              desc: 'Индивидуальная система роста.',
              price: 'индивидуально',
              items: [
                'индивидуальная стратегия',
                'глубокая аналитика',
                'команда специалистов',
                'регулярные стратегические сессии',
              ],
            },
          ].map((t) => (
            <article
              key={t.name}
              className={cx(
                'flex flex-col rounded-[1.65rem] border lp-border-subtle p-10 transition-shadow lp-glass lp-glass-solid lg:min-h-[440px]',
                t.name === 'Growth' &&
                  'ring-2 ring-[#0071e3] dark:ring-[#ffd60a]/80 dark:shadow-[0_0_0_1px_rgba(255,214,10,0.12)]',
              )}
            >
              <h3 className="text-2xl font-semibold lp-heading">{t.name}</h3>
              <p className="mt-3 flex-1 lp-muted">{t.desc}</p>
              <p className="mt-8 text-3xl font-semibold tracking-tight lp-heading">
                {t.price}
              </p>
              <ul className="mt-8 space-y-2.5 text-sm lp-body">
                {t.items.map((i) => (
                  <li key={i}>— {i}</li>
                ))}
              </ul>
              <a
                href="#cta"
                className="lp-cta-strong mt-10 inline-flex justify-center rounded-full py-3.5 text-center text-[15px] font-semibold transition-[transform,filter] hover:brightness-[1.05] active:scale-[0.99]"
              >
                Обсудить тариф
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* 14 ROI forecast */}
      <section id="roi" className="lp-panel border-t lp-border-subtle px-5 py-28 sm:py-32">
        <SectionTitle>ROI-ПРОГНОЗ</SectionTitle>
        <p className="mx-auto mb-10 max-w-3xl text-center leading-relaxed lp-body">
          Покажите текущие цифры бизнеса — мы рассчитаем примерный прогноз по
          лидам, продажам, бюджету и окупаемости.
        </p>
        <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-3">
          {[
            { k: 'Рекламный бюджет', v: '500 000 ₽ / мес' },
            { k: 'Прогноз лидов', v: '720–960' },
            { k: 'Прогноз продаж', v: '96–140' },
          ].map((x) => (
            <div
              key={x.k}
              className="lp-glass lp-soft lp-glass-hover rounded-3xl border lp-border-subtle p-9 text-center"
            >
              <p className="text-sm font-semibold uppercase tracking-wide lp-muted">{x.k}</p>
              <p className="mt-3 text-xl font-semibold lp-heading">{x.v}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-12 max-w-3xl">
          <StepGrowthChart
            title="Рост результата по месяцам"
            steps={[
              { label: 'Месяц 1', value: '' },
              { label: 'Месяц 2', value: '' },
              { label: 'Месяц 3', value: '' },
              { label: 'Месяц 4', value: '' },
            ]}
          />
        </div>
      </section>

      {/* 15 Risks */}
      <section className="lp-band border-t lp-border-subtle px-5 py-28 sm:py-32">
        <SectionTitle>РИСКИ</SectionTitle>
        <div className="mx-auto max-w-4xl space-y-6">
          {[
            {
              title: 'Нет доступа к аналитике',
              problem: 'Нельзя связать рекламный расход с результатом и быстро принимать решения.',
              fix: 'Настраиваем события, сквозную аналитику и единый дашборд; даём чек-лист доступов.',
            },
            {
              title: 'Слабая обработка заявок',
              problem: 'Лиды «остывают», теряется конверсия и доверие к рекламе.',
              fix: 'Подключаем CRM-логику, скрипты, контроль скорости ответа и качества.',
            },
            {
              title: 'Низкая маржинальность продукта',
              problem: 'Даже при хорошем CPL экономика сделки может не сходиться.',
              fix: 'Считаем юнит-экономику до масштабирования; корректируем оффер и воронку.',
            },
            {
              title: 'Долгий цикл сделки',
              problem: 'Результат в отчётах появляется позже, чем ожидает бизнес.',
              fix: 'Закладываем промежуточные KPI, воронку nurturing и реалистичный горизонт.',
            },
            {
              title: 'Недостаточный рекламный бюджет',
              problem: 'Алгоритмы не получают данных для обучения, тесты затягиваются.',
              fix: 'Планируем минимально достаточный бюджет по этапам и приоритизируем гипотезы.',
            },
            {
              title: 'Нет готовности тестировать гипотезы',
              problem: 'Без экспериментов система деградирует и перестаёт расти.',
              fix: 'Встраиваем цикл гипотез, фиксируем гипотезы и обучаем команду работать по процессу.',
            },
          ].map((r) => (
            <div
              key={r.title}
              className="lp-glass lp-glass-solid lp-glass-hover border lp-border-subtle p-8 sm:p-10"
            >
              <h3 className="text-lg font-semibold lp-heading">{r.title}</h3>
              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] lp-muted">
                    Проблема
                  </p>
                  <p className="mt-2 lp-body">{r.problem}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] lp-accent-blue dark:text-[#ffd60a]">
                    Как снижаем риск
                  </p>
                  <p className="mt-2 lp-body">{r.fix}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 16 Why us */}
      <section className="lp-panel border-t lp-border-subtle px-5 py-28 sm:py-32">
        <SectionTitle>ПОЧЕМУ МЫ</SectionTitle>
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            'Работаем на бизнес-результат',
            'Смотрим на маркетинг через цифры',
            'Объединяем рекламу, аналитику и продажи',
            'Не масштабируем то, что не окупается',
            'Даём прозрачные отчёты',
            'Строим систему, а не просто запускаем рекламу',
          ].map((x) => (
            <div
              key={x}
              className="lp-glass lp-soft lp-glass-hover rounded-3xl border lp-border-subtle p-8 text-lg font-medium leading-snug lp-heading"
            >
              {x}
            </div>
          ))}
        </div>
      </section>

      {/* 17 Limitations */}
      <section className="border-t lp-border-subtle lp-panel px-5 py-28 sm:py-32">
        <SectionTitle>ОГРАНИЧЕНИЯ</SectionTitle>
        <p className="mx-auto max-w-3xl text-center text-lg leading-relaxed lp-body">
          Мы не обещаем мгновенных продаж без данных, продукта и нормальной
          обработки заявок. Результат зависит от ниши, бюджета, оффера, скорости
          обратной связи и качества продукта.
        </p>
        <p className="mx-auto mt-10 max-w-2xl text-center text-xl font-semibold leading-snug lp-heading">
          Честный подход: сначала{' '}
          <span className="lp-accent-blue dark:text-[#ffd60a]">
            диагностика и тест
          </span>
          , потом масштабирование.
        </p>
      </section>

      {/* 18 FAQ */}
      <section id="faq" className="lp-band border-t lp-border-subtle px-5 py-28 sm:py-32">
        <SectionTitle>ВОПРОСЫ</SectionTitle>
        <div className="mx-auto max-w-3xl space-y-3">
          {[
            {
              q: 'Сколько времени нужно для первых результатов?',
              a: 'Первые сигналы по лидам и стоимости обычно появляются в течение 2–4 недель после запуска. Существенный эффект по продажам зависит от цикла сделки и качества обработки заявок.',
            },
            {
              q: 'С каким бюджетом можно стартовать?',
              a: 'Минимальный бюджет зависит от ниши и каналов: мы заранее оцениваем достаточный объём для тестов и обучения алгоритмов, чтобы не «кормить» кабинет без данных.',
            },
            {
              q: 'Вы работаете только с рекламой или с продажами тоже?',
              a: 'Мы строим связку «реклама → лид → продажа»: настраиваем аналитику, воронку, рекомендации по CRM, скриптам и контролю отдела продаж.',
            },
            {
              q: 'Можно ли подключить CRM?',
              a: 'Да. Помогаем выбрать логику этапов, поля, интеграции и контроль качества обработки лидов.',
            },
            {
              q: 'Делаете ли вы лендинги?',
              a: 'Да: посадочные страницы, квизы, лид-формы и креативные материалы под конверсию и отчётность.',
            },
            {
              q: 'Какие отчёты мы будем получать?',
              a: 'Еженедельные отчёты по ключевым KPI, разбивка по каналам, динамика CPL/CPA, ROMI/ROAS и план гипотез на следующий период.',
            },
            {
              q: 'Можно ли начать с аудита?',
              a: 'Да. Аудит маркетинга, воронки и продаж — разумная точка входа: по итогам даём понятный план действий и приоритеты.',
            },
            {
              q: 'Есть ли гарантия результата?',
              a: 'Мы гарантируем прозрачную методологию, отчётность и работу по KPI, но не фиксированную прибыль: слишком много переменных на стороне продукта и продаж.',
            },
            {
              q: 'Что нужно от клиента для старта?',
              a: 'Бриф, доступы к рекламным кабинетам и аналитике, информация о продукте и ЦА, участие в согласовании гипотез и обратная связь по лидам.',
            },
          ].map((item) => (
            <details
              key={item.q}
              className="group lp-glass lp-glass-solid rounded-2xl border lp-border-subtle px-6 py-5 open:shadow-lg open:backdrop-blur-2xl"
            >
              <summary className="cursor-pointer list-none font-medium lp-heading [&::-webkit-details-marker]:hidden">
                <span className="flex items-center justify-between gap-4">
                  {item.q}
                  <span className="rounded-full bg-black/[0.04] px-2 py-1 text-xl leading-none transition duration-300 group-open:rotate-45 dark:bg-white/10 lp-accent-blue dark:text-[#ffd60a]">
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-5 border-t border-black/10 pt-5 leading-relaxed lp-body dark:border-white/10">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* 19 Guarantees */}
      <section className="lp-panel border-t lp-border-subtle px-5 py-28 sm:py-32">
        <SectionTitle>ГАРАНТИИ</SectionTitle>
        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            'Прозрачная отчётность',
            'Понятные KPI',
            'Регулярная коммуникация',
            'Работа по гипотезам',
            'Фокус на окупаемости',
            'Без обещаний «волшебных» результатов',
          ].map((g) => (
            <div
              key={g}
              className="lp-glass lp-soft lp-glass-hover rounded-3xl border lp-border-subtle p-8 text-center font-medium lp-heading"
            >
              {g}
            </div>
          ))}
        </div>
      </section>

      {/* 20 Team */}
      <section className="lp-band border-t lp-border-subtle px-5 py-28 sm:py-32">
        <SectionTitle>КОМАНДА</SectionTitle>
        <p className="mx-auto mb-12 max-w-2xl text-center lp-body">
          Над проектом работает команда, которая закрывает рекламу, аналитику,
          креативы, воронку и контроль результата.
        </p>
        <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-4">
          {[
            'Performance Marketer',
            'Sales / CRM Specialist',
            'Analyst',
            'Designer / Creative Specialist',
            'Project Manager',
          ].map((role) => (
            <div
              key={role}
              className="min-w-[200px] flex-1 rounded-3xl border lp-border-subtle px-8 py-8 text-center font-medium lp-glass lp-glass-solid lp-glass-hover lp-heading"
            >
              {role}
            </div>
          ))}
        </div>
      </section>

      {/* 21 Tech */}
      <section className="lp-panel border-t lp-border-subtle px-5 py-28 sm:py-32">
        <SectionTitle>ТЕХНОЛОГИИ</SectionTitle>
        <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3">
          {[
            'Advertising platforms',
            'CRM systems',
            'Analytics dashboards',
            'Tracking / pixels',
            'Landing pages',
            'A/B testing',
            'Reports',
            'Automation',
          ].map((t) => (
            <span
              key={t}
              className="lp-chip lp-chip-hover px-6 py-2.5 text-sm font-medium lp-body"
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* 22 Final CTA */}
      <section
        id="cta"
        className="lp-band relative overflow-hidden border-t lp-border-subtle px-5 py-32 sm:py-40"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-70 dark:opacity-55"
        >
          <div className="absolute -left-20 top-1/2 h-72 w-[36rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(207,228,255,0.95)_0%,transparent_72%)] blur-[90px] dark:bg-[radial-gradient(circle,rgba(77,163,255,0.26)_0%,transparent_72%)]" />
          <div className="absolute -right-10 bottom-0 h-72 w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(232,218,255,0.85)_0%,transparent_70%)] blur-[80px] dark:bg-[radial-gradient(circle,rgba(255,214,10,0.2)_0%,transparent_70%)]" />
        </div>
        <div className="relative mx-auto max-w-3xl rounded-[2rem] border lp-border-subtle lp-glass lp-glass-solid px-8 py-14 sm:px-14">
          <h2 className="text-4xl font-semibold tracking-tight lp-heading sm:text-5xl sm:leading-tight">
            ЗАПУСТИМ СИСТЕМУ РОСТА
          </h2>
          <p className="mx-auto mt-7 text-lg leading-relaxed lp-body">
            Оставьте заявку — проведём диагностику, разберём текущие цифры и
            покажем, где бизнес теряет заявки, продажи и прибыль.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <PrimaryButton href="#top">Получить консультацию</PrimaryButton>
            <SecondaryButton href="#roi" variant="hero">
              Рассчитать прогноз
            </SecondaryButton>
          </div>
          <p className="mt-14 text-sm lp-muted">
            Свяжитесь с нами:{' '}
            <a
              href="tel:+79000000000"
              className="lp-accent-blue decoration-[#0071e3]/30 underline-offset-4 hover:underline dark:text-[#ffd60a] dark:decoration-[#ffd60a]/40"
            >
              +7 (900) 000-00-00
            </a>
            {' · '}
            <a
              href="https://t.me/username"
              className="lp-accent-blue decoration-[#0071e3]/30 underline-offset-4 hover:underline dark:text-[#ffd60a] dark:decoration-[#ffd60a]/40"
            >
              Telegram
            </a>
            {' · '}
            <a
              href="mailto:hello@agency.ru"
              className="lp-accent-blue decoration-[#0071e3]/30 underline-offset-4 hover:underline dark:text-[#ffd60a] dark:decoration-[#ffd60a]/40"
            >
              hello@agency.ru
            </a>
          </p>
        </div>
      </section>

      <footer className="border-t lp-border-subtle lp-panel px-5 py-12 text-center text-sm lp-muted">
        <div className="mb-8 flex items-center justify-center gap-7">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="rounded-full p-2 text-neutral-500 opacity-80 transition hover:text-[#0071e3] hover:opacity-100 dark:text-white/55 dark:hover:text-[#ffd60a]"
            aria-label="Instagram"
          >
            <svg className="size-6" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9A4.5 4.5 0 0 1 16.5 21h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle cx="12" cy="12" r="3.25" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="17" cy="7" r="1" fill="currentColor" />
            </svg>
          </a>
          <a
            href="https://t.me/username"
            target="_blank"
            rel="noreferrer"
            className="rounded-full p-2 text-neutral-500 opacity-80 transition hover:text-[#0071e3] hover:opacity-100 dark:text-white/55 dark:hover:text-[#ffd60a]"
            aria-label="Telegram"
          >
            <svg className="size-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.13-.31-1.09-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
            </svg>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="rounded-full p-2 text-neutral-500 opacity-80 transition hover:text-[#0071e3] hover:opacity-100 dark:text-white/55 dark:hover:text-[#ffd60a]"
            aria-label="LinkedIn"
          >
            <svg className="size-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.15h4.52V24H.24V8.15zm7.56 0h4.33v2.16h.06c.6-1.14 2.08-2.35 4.28-2.35 4.58 0 5.43 3.02 5.43 6.94V24h-4.52v-7.45c0-1.77-.03-4.05-2.47-4.05-2.47 0-2.85 1.93-2.85 3.92V24H7.8V8.15z" />
            </svg>
          </a>
        </div>
        <p>© {new Date().getFullYear()} Performance Lab. Все права защищены.</p>
      </footer>
    </div>
  )
}
