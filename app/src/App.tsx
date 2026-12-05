import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { NotFound, Placeholder } from './routes/Placeholder'
import { Welcome } from './routes/Welcome'

// 仕様書 6章の画面ID・route。タブ配下の画面は順次本実装に置き換える。
const SCREENS: [path: string, id: string, title: string][] = [
  ['/onboarding', 'S02', '初期設定'],
  ['/home', 'S03', 'ホーム'],
  ['/assets', 'S04', '健康資産'],
  ['/assets/:domain', 'S05', '領域詳細'],
  ['/reports/:id', 'S06', 'レポート'],
  ['/plan', 'S07', '健康計画'],
  ['/habits', 'S08', '今日の習慣'],
  ['/programs', 'S09', 'プログラム'],
  ['/programs/:id', 'S10', 'プログラム詳細'],
  ['/compare', 'S11', '比較'],
  ['/booking/new', 'S12', '予約目的'],
  ['/booking/slots', 'S13', '日時選択'],
  ['/booking/confirm', 'S14', '予約確認'],
  ['/booking/done', 'S15', '予約完了'],
  ['/bookings', 'S16', '予約一覧'],
  ['/notifications', 'S17', '通知'],
  ['/profile', 'S18', 'マイページ'],
  ['/membership', 'S19', '会員'],
  ['/integrations', 'S20', 'データ連携'],
  ['/family', 'S21', '家族共有'],
  ['/settings', 'S22', '設定'],
]

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/welcome" replace />} />
      <Route path="/welcome" element={<Welcome />} />
      <Route element={<Layout />}>
        {SCREENS.map(([path, id, title]) => (
          <Route key={path} path={path} element={<Placeholder id={id} title={title} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
