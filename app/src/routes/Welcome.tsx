import { Link } from 'react-router-dom'
import { DemoBanner } from '../components/Layout'

export function Welcome() {
  return (
    <div className="device">
      <DemoBanner />
      <main className="screen no-tabs" style={{ justifyContent: 'center' }}>
        <p className="eyebrow">yLifeStyle Clinic</p>
        <h1 style={{ fontSize: 34 }}>
          健康資産を、
          <br />
          育てる。
        </h1>
        <p className="muted">Invest in your health. Expand your life.</p>
        <p>
          金融資産を管理するように、身体・認知・生活機能の現在地を理解し、これからの選択肢を広げる行動を医師と設計します。
        </p>
        <Link className="btn" to="/onboarding">
          デモを始める
        </Link>
        <Link className="btn secondary" to="/home">
          既存のデモを開く
        </Link>
      </main>
    </div>
  )
}
