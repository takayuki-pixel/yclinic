import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router-dom'
import App from './App.tsx'
import './styles/tokens.css'
import './styles/base.css'

// 単一HTMLのスマホ確認用ビルド（--mode preview）は URL を書き換えられない環境で
// 開くため、メモリ上のルーターを使う。通常ビルドはブラウザ履歴・直接URLに対応する。
const isPreview = import.meta.env.MODE === 'preview'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isPreview ? (
      <MemoryRouter initialEntries={['/welcome']}>
        <App />
      </MemoryRouter>
    ) : (
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <App />
      </BrowserRouter>
    )}
  </StrictMode>,
)
