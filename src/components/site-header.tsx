import { Button } from '@/components/ui/button'
import { useLanguage } from '@/i18n/language-context'
import type { MessageKey } from '@/i18n/strings'
import { cn } from '@/lib/utils'
import { Menu, X } from 'lucide-react'
import * as React from 'react'

const navLinkClass =
  'text-muted-foreground hover:text-foreground text-sm transition-colors duration-200'

const NAV: { href: string; key: MessageKey }[] = [
  { href: '#hero', key: 'nav_home' },
  { href: '#path', key: 'nav_path' },
  { href: '#about', key: 'nav_about' },
  { href: '#journal', key: 'nav_journal' },
  { href: '#contact', key: 'nav_contact' },
]

export function SiteHeader() {
  const { t, lang, setLang } = useLanguage()
  const [open, setOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        ticking = false
        setScrolled(window.scrollY > 20)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  React.useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-30 border-b transition-[background-color,box-shadow,border-color] duration-300',
          scrolled
            ? 'border-border/70 nav-surface-scrolled shadow-[0_12px_40px_rgba(0,0,0,0.22)] backdrop-blur-xl'
            : 'border-border/40 nav-surface-top backdrop-blur-md',
        )}
      >
        <div className="mx-auto flex max-w-7xl flex-row items-center justify-between gap-3 px-5 py-4 sm:gap-4 sm:px-8 sm:py-6">
          <a
            href="#hero"
            className="text-foreground shrink-0 text-2xl tracking-tight sm:text-3xl"
            style={{ fontFamily: "'Instrument Serif', serif" }}
            onClick={() => setOpen(false)}
          >
            Sakin
            <sup className="text-xs">®</sup>
          </a>

          <nav
            className="hidden items-center gap-6 md:flex lg:gap-10"
            aria-label={t('header_nav_aria')}
          >
            {NAV.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={
                  l.href === '#hero'
                    ? 'text-foreground text-sm transition-colors'
                    : navLinkClass
                }
              >
                {t(l.key)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Button
              type="button"
              className="liquid-glass text-foreground hidden cursor-pointer rounded-full px-4 py-2 text-xs font-medium hover:scale-[1.03] sm:inline-flex"
              aria-label={lang === 'ar' ? t('lang_aria') : t('lang_aria_en')}
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
            >
              {lang === 'ar' ? t('lang_switch_to_en') : t('lang_switch_to_ar')}
            </Button>

            <Button
              type="button"
              className="cta-slow-animate liquid-glass text-foreground hidden cursor-pointer rounded-full hover:scale-[1.03] sm:inline-flex"
              asChild
            >
              <a href="#path">{t('cta_begin')}</a>
            </Button>

            <Button
              type="button"
              variant="ghost"
              className="liquid-glass text-foreground inline-flex size-11 cursor-pointer rounded-full p-0 hover:scale-[1.03] md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? t('header_menu_close') : t('header_menu_open')}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>
        </div>
      </header>

      <div
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label={t('mobile_dialog_aria')}
        className={cn(
          'border-border/50 mobile-nav-surface fixed inset-0 z-20 flex flex-col px-6 pt-24 backdrop-blur-xl transition-[opacity,visibility] duration-300 md:hidden',
          open
            ? 'visible opacity-100'
            : 'pointer-events-none invisible opacity-0',
        )}
      >
        <div className="mb-6 flex gap-2">
          <Button
            type="button"
            className="liquid-glass text-foreground w-full cursor-pointer rounded-full py-3 text-sm font-medium hover:scale-[1.02]"
            aria-label={lang === 'ar' ? t('lang_aria') : t('lang_aria_en')}
            onClick={() => {
              setLang(lang === 'ar' ? 'en' : 'ar')
            }}
          >
            {lang === 'ar' ? t('lang_switch_to_en') : t('lang_switch_to_ar')}
          </Button>
        </div>

        <nav className="flex flex-col gap-1" aria-label={t('mobile_nav_aria')}>
          {NAV.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                'border-border/40 border-b py-4 text-lg transition-colors',
                l.href === '#hero'
                  ? 'text-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
              style={{
                fontFamily: "'Instrument Serif', serif",
                transitionDelay: open ? `${i * 40}ms` : '0ms',
              }}
              onClick={() => setOpen(false)}
            >
              {t(l.key)}
            </a>
          ))}
        </nav>
        <Button
          type="button"
          size="hero"
          className="cta-slow-animate liquid-glass text-foreground mt-10 w-full cursor-pointer rounded-full hover:scale-[1.02]"
          asChild
        >
          <a href="#path" onClick={() => setOpen(false)}>
            {t('cta_begin')}
          </a>
        </Button>
      </div>
    </>
  )
}
