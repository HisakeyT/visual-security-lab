# Visual Security Lab

目で見て、操作して学ぶWebセキュリティ。

Web開発を学び始めた人向けに、HTTPリクエスト、サーバー側の判定、防御の効果を図解と操作で学べる日本語の教材です。

## MVP

- Web通信の基本
- 認証（パスワード照合とセッション）
- 認可（ログイン後の権限確認）
- ブルートフォース
- IDOR（認可不備）
- SQLインジェクション

## 技術構成

React / TypeScript / Vite / MUI / SVG・CSS。バックエンド・DB不要。GitHub Pagesではビルド済みの静的ファイルを配信します。

## 公開

`main` への更新時に GitHub Actions が lint・ビルドを実行し、成功した静的ファイルを GitHub Pages へ公開します。PR では lint・ビルドのみ実行します。公開元は **Settings → Pages → Build and deployment → Source: GitHub Actions** に設定済みです。

公開URL: https://hisakeyt.github.io/visual-security-lab/

公開後の操作と通信確認は [動作確認チェックリスト](docs/qa.md) を参照してください。

## 安全性

架空のデータを使うブラウザ内シミュレーションのみ。外部サイトへの攻撃通信や実際の認証情報の収集は行いません。

## 開発方針

Issue単位でブランチを作成し、PRでレビューする。1コミット1目的。初学者向けの平易な説明とアクセシビリティを重視する。

## E2E・実画面教材

`docker compose -f compose.e2e.yaml run --rm e2e` で実行。画像の更新手順は [実画面付き教材](docs/missions/README.md) を参照。実画像は取得後に掲載します。
