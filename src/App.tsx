import { HeroVideo } from '@/components/hero-video'
import { Reveal } from '@/components/reveal'
import { SiteHeader } from '@/components/site-header'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/i18n/language-context'
import {
  ArrowUpLeft,
  ArrowUpRight,
  BookmarkCheck,
  BookOpen,
  Check,
  Clock3,
  Mail,
  Timer,
} from 'lucide-react'

const displayFont = { fontFamily: "'Instrument Serif', serif" } as const

function App() {
  const { t, lang } = useLanguage()
  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight

  const pathItems = [
    {
      step: t('path_step1'),
      title: t('path_title1'),
      body: t('path_body1'),
      Icon: BookOpen,
    },
    {
      step: t('path_step2'),
      title: t('path_title2'),
      body: t('path_body2'),
      Icon: Timer,
    },
    {
      step: t('path_step3'),
      title: t('path_title3'),
      body: t('path_body3'),
      Icon: BookmarkCheck,
    },
  ]

  const stats = [
    { n: t('stats_1_n'), title: t('stats_1_t'), sub: t('stats_1_s') },
    { n: t('stats_2_n'), title: t('stats_2_t'), sub: t('stats_2_s') },
    { n: t('stats_3_n'), title: t('stats_3_t'), sub: t('stats_3_s') },
  ]

  const principles = [
    { title: t('about_p1_t'), desc: t('about_p1_d') },
    { title: t('about_p2_t'), desc: t('about_p2_d') },
    { title: t('about_p3_t'), desc: t('about_p3_d') },
  ]

  const posts = [
    { title: t('journal_post1_title'), hint: t('journal_post1_hint') },
    { title: t('journal_post2_title'), hint: t('journal_post2_hint') },
    { title: t('journal_post3_title'), hint: t('journal_post3_hint') },
  ]

  return (
    <div className="relative min-h-svh">
      <div className="animated-site-bg" aria-hidden />
      <div className="stars-field" aria-hidden />

      <div className="relative z-10 min-h-svh">
        <SiteHeader />

        <div className="relative min-h-svh overflow-hidden">
          <HeroVideo className="absolute inset-0 z-0 h-full w-full object-cover" />

          <div className="stars-hero" aria-hidden />

          <div
            className="hero-fade-to-bg pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-44 sm:h-52"
            aria-hidden
          />

          <section
            id="hero"
            className="relative z-10 flex flex-col items-center px-6 py-[90px] pt-28 pb-36 text-center sm:pt-32 sm:pb-40"
          >
            <p
              className="section-kicker animate-fade-rise mb-6 max-w-xl text-pretty"
              style={displayFont}
            >
              {t('hero_kicker')}
            </p>
            <h1
              className="animate-fade-rise max-w-7xl text-5xl leading-[0.95] font-normal tracking-[-2.46px] sm:text-7xl md:text-8xl"
              style={displayFont}
            >
              {t('hero_title_before')}{' '}
              <em className="text-muted-foreground not-italic">
                {t('hero_title_em1')}
              </em>{' '}
              {t('hero_title_mid')}{' '}
              <em className="text-muted-foreground not-italic">
                {t('hero_title_em2')}
              </em>
            </h1>

            <div className="animate-fade-rise-delay mt-10 flex flex-col items-center gap-4 sm:mt-12 sm:flex-row sm:gap-5">
              <Button
                type="button"
                size="hero"
                className="cta-slow-animate liquid-glass liquid-glass-interactive text-foreground cursor-pointer rounded-full hover:scale-[1.03]"
                asChild
              >
                <a href="#path">{t('cta_begin')}</a>
              </Button>
              <a
                href="#journal"
                className="text-muted-foreground hover:text-foreground text-sm font-medium underline-offset-4 transition-colors hover:underline"
              >
                {t('hero_read_journal')}
              </a>
            </div>
          </section>
        </div>

        <section
          className="surface-stats border-border/50 relative z-10 border-b backdrop-blur-sm"
          aria-label={t('stats_aria')}
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-3 sm:gap-6 sm:py-16">
            {stats.map((item) => (
              <Reveal key={item.title} className="text-center sm:text-start">
                <div
                  className="text-foreground text-4xl leading-none md:text-5xl"
                  style={displayFont}
                >
                  {item.n}
                </div>
                <p className="text-foreground mt-3 text-base font-medium">
                  {item.title}
                </p>
                <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                  {item.sub}
                </p>
              </Reveal>
            ))}
          </div>
        </section>

        <main className="surface-main text-foreground relative z-10 backdrop-blur-[2px]">
          <section
            id="path"
            className="mx-auto max-w-7xl px-6 py-24 md:py-32"
            aria-labelledby="path-heading"
          >
            <Reveal>
              <p className="section-kicker">{t('path_kicker')}</p>
              <h2
                id="path-heading"
                className="mt-4 max-w-3xl text-4xl leading-tight font-normal tracking-tight text-pretty md:text-5xl"
                style={displayFont}
              >
                {t('path_h2')}
              </h2>
              <p className="text-muted-foreground mt-6 max-w-2xl text-base leading-relaxed">
                {t('path_lead')}
              </p>
            </Reveal>

            <ol className="mt-16 grid gap-6 md:grid-cols-3 md:gap-8">
              {pathItems.map((item, i) => (
                <li key={item.step} className="h-full">
                  <Reveal className="h-full" delayMs={i * 90}>
                    <div className="liquid-glass liquid-glass-interactive flex h-full flex-col rounded-2xl p-8 text-start transition-transform hover:scale-[1.01]">
                      <div className="flex items-start justify-between gap-4">
                        <span
                          className="text-muted-foreground text-sm font-medium tracking-wide"
                          aria-hidden
                        >
                          {item.step}
                        </span>
                        <span className="text-foreground/90 bg-foreground/5 inline-flex size-11 items-center justify-center rounded-xl">
                          <item.Icon className="size-5" strokeWidth={1.75} />
                        </span>
                      </div>
                      <h3
                        className="mt-5 text-2xl font-normal"
                        style={displayFont}
                      >
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </section>

          <section
            id="about"
            className="border-border/60 border-t"
            aria-labelledby="about-heading"
          >
            <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
              <div className="grid gap-14 md:grid-cols-2 md:items-start md:gap-16">
                <Reveal>
                  <p className="section-kicker">{t('about_kicker')}</p>
                  <h2
                    id="about-heading"
                    className="mt-4 text-4xl leading-tight font-normal tracking-tight text-pretty md:text-5xl"
                    style={displayFont}
                  >
                    {t('about_h2')}
                  </h2>
                  <p className="text-muted-foreground mt-6 border-foreground/15 border-s-2 ps-6 text-base leading-relaxed">
                    {t('about_lead')}
                  </p>
                </Reveal>
                <Reveal delayMs={120}>
                  <ul className="space-y-5">
                    {principles.map((row) => (
                      <li
                        key={row.title}
                        className="liquid-glass flex gap-4 rounded-xl p-5 transition-transform hover:scale-[1.01]"
                      >
                        <span className="text-foreground bg-foreground/8 mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full">
                          <Check className="size-4" strokeWidth={2} />
                        </span>
                        <p className="text-muted-foreground text-base leading-relaxed">
                          <strong className="text-foreground font-medium">
                            {row.title}
                          </strong>{' '}
                          {row.desc}
                        </p>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>
          </section>

          <section
            id="journal"
            className="border-border/60 border-t"
            aria-labelledby="journal-heading"
          >
            <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
              <Reveal>
                <p className="section-kicker">{t('journal_kicker')}</p>
                <h2
                  id="journal-heading"
                  className="mt-4 text-4xl leading-tight font-normal tracking-tight text-pretty md:text-5xl"
                  style={displayFont}
                >
                  {t('journal_h2')}
                </h2>
                <p className="text-muted-foreground mt-6 max-w-2xl text-base leading-relaxed">
                  {t('journal_lead')}
                </p>
              </Reveal>

              <ul className="mt-14 grid gap-6 md:grid-cols-3">
                {posts.map((post, i) => (
                  <li key={post.title}>
                    <Reveal delayMs={i * 80}>
                      <a
                        href="#journal"
                        className="liquid-glass liquid-glass-interactive group flex h-full flex-col rounded-2xl p-8 text-start transition-transform hover:scale-[1.02]"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <h3
                            className="text-foreground text-xl font-normal group-hover:text-foreground"
                            style={displayFont}
                          >
                            {post.title}
                          </h3>
                          <ArrowIcon
                            className={cnIconMotion(lang)}
                            strokeWidth={1.5}
                          />
                        </div>
                        <p className="text-muted-foreground mt-4 text-sm">
                          {post.hint}
                        </p>
                      </a>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section
            id="contact"
            className="border-border/60 border-t"
            aria-labelledby="contact-heading"
          >
            <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
              <Reveal>
                <div className="liquid-glass liquid-glass-interactive mx-auto max-w-xl rounded-3xl px-8 py-12 text-center sm:px-12 sm:py-14">
                  <p className="section-kicker justify-center">{t('contact_kicker')}</p>
                  <h2
                    id="contact-heading"
                    className="mt-4 text-4xl leading-tight font-normal tracking-tight text-pretty md:text-[2.75rem]"
                    style={displayFont}
                  >
                    {t('contact_h2')}
                  </h2>
                  <p className="text-muted-foreground mx-auto mt-6 max-w-md text-base leading-relaxed">
                    {t('contact_lead')}
                  </p>

                  <div className="text-muted-foreground mt-8 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm">
                    <span className="border-border/60 bg-foreground/5 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5">
                      <Clock3 className="size-3.5" />
                      {t('contact_badge1')}
                    </span>
                    <span className="border-border/60 bg-foreground/5 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5">
                      <Mail className="size-3.5" />
                      {t('contact_badge2')}
                    </span>
                  </div>

                  <Button
                    type="button"
                    size="hero"
                    className="cta-slow-animate liquid-glass liquid-glass-interactive text-foreground mt-10 cursor-pointer rounded-full hover:scale-[1.03]"
                    asChild
                  >
                    <a
                      href="mailto:hello@sakin.studio"
                      className="inline-flex items-center gap-2"
                    >
                      <Mail className="size-4" />
                      {t('contact_cta')}
                    </a>
                  </Button>
                </div>
              </Reveal>
            </div>
          </section>
        </main>

        <footer className="surface-footer border-border/60 relative z-10 border-t py-14 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col items-center justify-between gap-10 md:flex-row md:items-end">
              <div className="text-center md:text-start">
                <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 md:justify-start">
                  <span style={displayFont} className="text-foreground text-xl">
                    Sakin<sup className="text-xs">®</sup>
                  </span>
                  <span className="text-muted-foreground" aria-hidden>
                    ·
                  </span>
                  <span
                    className="text-muted-foreground"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {t('footer_tagline')}
                  </span>
                </p>
                <p className="text-muted-foreground mt-3 max-w-sm text-sm leading-relaxed">
                  {t('footer_blurb')}
                </p>
              </div>

              <nav
                className="text-muted-foreground flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm"
                aria-label={t('footer_aria')}
              >
                <a
                  href="#hero"
                  className="hover:text-foreground transition-colors duration-200"
                >
                  {t('nav_home')}
                </a>
                <a
                  href="#path"
                  className="hover:text-foreground transition-colors duration-200"
                >
                  {t('nav_path')}
                </a>
                <a
                  href="#journal"
                  className="hover:text-foreground transition-colors duration-200"
                >
                  {t('nav_journal')}
                </a>
                <a
                  href="#contact"
                  className="hover:text-foreground transition-colors duration-200"
                >
                  {t('nav_contact')}
                </a>
              </nav>
            </div>

            <div className="border-border/40 text-muted-foreground mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 text-xs md:flex-row">
              <span>{t('footer_copy')}</span>
              <span className="opacity-80">{t('footer_motto')}</span>
            </div>

            <div className="designer-credit" dir="ltr">
              <span className="designer-credit__label">Designed by</span>
              <a
                className="designer-credit__link"
                href="https://www.linkedin.com/in/ziad-al-husseiny-79581132b/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BfaVLOuB9Tyiy9Ta5NLFc8g%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ziad Al-Husseiny on LinkedIn"
              >
                Ziad Al-Husseiny
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}

function cnIconMotion(lang: 'ar' | 'en'): string {
  if (lang === 'ar') {
    return 'text-muted-foreground size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:rotate-90'
  }
  return 'text-muted-foreground size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
}

export default App
