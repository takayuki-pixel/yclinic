import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )

test('ウェルカムから既存デモのホームへ進める', async () => {
  renderAt('/')
  expect(screen.getByRole('heading', { name: /健康資産を、/ })).toBeInTheDocument()
  await userEvent.click(screen.getByRole('link', { name: '既存のデモを開く' }))
  expect(screen.getByRole('heading', { name: 'ホーム' })).toBeInTheDocument()
})

test('下部タブ5つで画面を切り替えられ、現在地が示される', async () => {
  renderAt('/home')
  const nav = screen.getByRole('navigation', { name: 'メインナビゲーション' })
  expect(nav.querySelectorAll('a')).toHaveLength(5)
  for (const label of ['健康資産', 'プログラム', '予約', 'マイページ', 'ホーム']) {
    const tab = screen.getByRole('link', { name: label })
    await userEvent.click(tab)
    expect(tab).toHaveAttribute('aria-current', 'page')
  }
})

test('全画面にデモ表示があり、未知のURLは404になる', () => {
  renderAt('/no-such-page')
  expect(screen.getByRole('note')).toHaveTextContent('デモ版')
  expect(screen.getByRole('heading', { name: 'ページが見つかりません' })).toBeInTheDocument()
})
