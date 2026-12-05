import { Link } from 'react-router-dom'

/** 環境構築段階の仮画面。各フェーズで本実装に置き換える。 */
export function Placeholder({ id, title }: { id: string; title: string }) {
  return (
    <>
      <p className="eyebrow">{id}</p>
      <h1>{title}</h1>
      <div className="card">
        <p>この画面は準備中です。</p>
        <p className="muted">環境構築の確認用の仮表示です。</p>
      </div>
    </>
  )
}

export function NotFound() {
  return (
    <>
      <h1>ページが見つかりません</h1>
      <p className="muted">URLをご確認ください。</p>
      <Link className="btn" to="/home">
        ホームへ戻る
      </Link>
    </>
  )
}
