import { LanguageProvider, useLanguage } from '@/i18n/language-context'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'

function LangProbe() {
  const { lang, t } = useLanguage()
  return (
    <div>
      <span data-testid="lang">{lang}</span>
      <span data-testid="kicker">{t('hero_kicker')}</span>
    </div>
  )
}

describe('LanguageProvider', () => {
  afterEach(() => {
    document.documentElement.lang = ''
    document.documentElement.removeAttribute('dir')
  })

  it('defaults to English when localStorage is empty', () => {
    render(
      <LanguageProvider>
        <LangProbe />
      </LanguageProvider>,
    )
    expect(screen.getByTestId('lang')).toHaveTextContent('en')
    expect(screen.getByTestId('kicker')).toHaveTextContent('Focus · Study · Calm')
    expect(document.documentElement.lang).toBe('en')
    expect(document.documentElement.dir).toBe('ltr')
  })

  it('reads saved language from localStorage', () => {
    localStorage.setItem('sakin-lang', 'ar')
    render(
      <LanguageProvider>
        <LangProbe />
      </LanguageProvider>,
    )
    expect(screen.getByTestId('lang')).toHaveTextContent('ar')
    expect(screen.getByTestId('kicker')).toHaveTextContent('تركيز · مذاكرة · هدوء')
    expect(document.documentElement.lang).toBe('ar')
    expect(document.documentElement.dir).toBe('rtl')
  })

  it('persists language when changed', async () => {
    const user = userEvent.setup()
    function Switcher() {
      const { lang, setLang } = useLanguage()
      return (
        <div>
          <span data-testid="lang">{lang}</span>
          <button type="button" onClick={() => setLang('ar')}>
            to-ar
          </button>
        </div>
      )
    }
    render(
      <LanguageProvider>
        <Switcher />
      </LanguageProvider>,
    )
    await user.click(screen.getByRole('button', { name: 'to-ar' }))
    expect(localStorage.getItem('sakin-lang')).toBe('ar')
  })

  it('ignores invalid localStorage values', () => {
    localStorage.setItem('sakin-lang', 'fr')
    render(
      <LanguageProvider>
        <LangProbe />
      </LanguageProvider>,
    )
    expect(screen.getByTestId('lang')).toHaveTextContent('en')
  })
})
