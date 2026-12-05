import { Link, NavLink, Outlet } from 'react-router-dom'

const TABS = [
  { to: '/home', label: 'ホーム', icon: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z' },
  { to: '/assets', label: '健康資産', icon: 'M4 20V10m5 10V4m5 16v-8m5 8V7' },
  { to: '/programs', label: 'プログラム', icon: 'M5 4h14v16H5zM9 9h6M9 13h6' },
  { to: '/bookings', label: '予約', icon: 'M5 6h14v14H5zM5 10h14M9 3v4m6-4v4' },
  { to: '/profile', label: 'マイページ', icon: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1-4 4-6 8-6s7 2 8 6' },
]

export function DemoBanner() {
  return (
    <p className="demo-banner" role="note">
      デモ版｜架空データ・実予約や診断ではありません
    </p>
  )
}

export function Layout() {
  return (
    <div className="device">
      <DemoBanner />
      <header className="app-header">
        <span className="brand">My Health Assets</span>
        <span style={{ display: 'flex', gap: 8 }}>
          <span className="chip-link" aria-label="拠点：横浜">
            横浜
          </span>
          <Link className="chip-link" to="/notifications">
            通知
          </Link>
        </span>
      </header>
      <main className="screen">
        <Outlet />
      </main>
      <nav className="tabbar" aria-label="メインナビゲーション">
        {TABS.map((t) => (
          <NavLink key={t.to} to={t.to}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={t.icon} />
            </svg>
            {t.label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
