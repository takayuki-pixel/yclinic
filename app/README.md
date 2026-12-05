# My Health Assets — 体験型プロトタイプ（デモ）

yLifeStyle Clinic 顧客向けスマートフォンアプリの社内検討用プロトタイプです。
架空データのみを使用し、外部API・認証・決済・実医療データには接続しません。

リポジトリ直下の既存資料サイト（`index.html` ほか）とは独立しており、アプリはこの `app/` 配下で完結します。

## 起動方法

```bash
npm install
npm run dev        # 開発サーバー（同一Wi-Fiのスマホから Network のURLで開ける）
npm run build      # 本番ビルド → dist/
npm run preview    # ビルド結果の確認（http://localhost:4173）
npm run test       # 単体・画面遷移テスト（Vitest）
npm run test:e2e   # 320/390/430px のE2E（Playwright）
```

## スマホでの確認方法

| 方法 | 用途 | 手順 |
|---|---|---|
| 単一HTMLプレビュー | 開発中の画面・操作感の確認（非公開） | `npm run build:preview` → `dist-preview/index.html` をClaudeのアーティファクトとして公開し、スマホのClaudeアプリで開く |
| 同一Wi-Fi | 手元のPCで開発しているとき | `npm run dev` で表示される Network のURLをスマホで開く |
| GitHub Pages | 直接URL・PWA・オフラインを含む最終確認 | `VITE_BASE=/yclinic/app/ npm run build` の成果物を Pages で配信（未設定。公開リポジトリのため誰でも閲覧できる点に注意） |

単一HTMLプレビューはURLを書き換えられない環境で開くため、メモリ上のルーターで動作します。
直接URL・ブラウザ履歴・PWA（ホーム画面追加、サービスワーカー）はこの方法では確認できません。

## 構成

```
src/routes/       画面（仕様書6章 S01〜S22）
src/components/   共通レイアウト・部品
src/features/     assets / programs / bookings / habits
src/data/         架空のシードデータ
src/store/        状態管理（localStorage、バージョン付き）
src/styles/       デザイントークン（CSS variables）
src/tests/        Vitest
e2e/              Playwright
```

## 現在の状態

Phase 1 の環境構築まで：デザイントークン、端末風フレーム、デモ表示、ヘッダー、下部タブ5つ、
全22画面のルート（S01以外は仮画面）、404、PWA manifest。
シードデータ、状態管理、各画面の本実装、サービスワーカー、英語辞書は未実装です。
