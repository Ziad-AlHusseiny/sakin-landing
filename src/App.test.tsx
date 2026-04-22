import App from '@/App.tsx'
import { LanguageProvider } from '@/i18n/language-context'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

function renderApp() {
  return render(
    <LanguageProvider>
      <App />
    </LanguageProvider>,
  )
}

describe('App', () => {
  it('renders landmark sections and hero copy in English by default', () => {
    renderApp()
    expect(document.getElementById('hero')).toBeTruthy()
    expect(document.getElementById('path')).toBeTruthy()
    expect(document.getElementById('about')).toBeTruthy()
    expect(document.getElementById('journal')).toBeTruthy()
    expect(document.getElementById('contact')).toBeTruthy()

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /Where focus rises through the stillness of mind/i,
    )
    expect(
      screen.getByRole('link', { name: 'Read latest essays' }),
    ).toHaveAttribute('href', '#journal')
  })

  it('hero video is muted autoplay for performance and autoplay policy', () => {
    renderApp()
    const video = document.querySelector('video')
    expect(video).toBeTruthy()
    expect(video).toHaveAttribute('autoplay')
    expect(video).toHaveProperty('muted', true)
    expect(video).toHaveAttribute('playsinline')
    expect(video).toHaveAttribute('loop')
  })

  it('switches UI to Arabic from the header language control', async () => {
    const user = userEvent.setup()
    renderApp()
    const header = screen.getByRole('banner')
    const switchBtn = within(header).getByRole('button', {
      name: 'التبديل إلى العربية',
    })
    await user.click(switchBtn)

    expect(document.documentElement.lang).toBe('ar')
    expect(document.documentElement.dir).toBe('rtl')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /التركيز/,
    )
    expect(
      screen.getByRole('link', { name: 'اقرأ أحدث المقالات' }),
    ).toBeInTheDocument()
  })

  it('contact mail link points to hello@sakin.studio', () => {
    renderApp()
    const mail = screen.getByRole('link', { name: /email us/i })
    expect(mail).toHaveAttribute('href', 'mailto:hello@sakin.studio')
  })

  it('footer includes designer credit link', () => {
    renderApp()
    expect(
      screen.getByRole('link', { name: 'Ziad Al-Husseiny on LinkedIn' }),
    ).toHaveAttribute('href', expect.stringContaining('linkedin.com'))
  })
})
