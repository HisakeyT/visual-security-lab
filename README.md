# Visual Security Lab

目で見て、操作して学ぶWebセキュリティ教材です。架空の通信を再生し、正常な処理、問題の発生、原因、対策、結果の違いを日本語で確認できます。

## レッスン

| レッスン | 学べること |
| --- | --- |
| Web通信の基本 | ブラウザ → サーバー → DBの往復と、200 / 404の違い。404は攻撃ではありません |
| 認証 | パスワード照合と、ログイン状態を表すセッションの発行 |
| 認可 | ログイン後も操作ごとの権限確認が必要な理由 |
| ブルートフォース | パスワードの連続試行と回数制限 |
| IDOR | データごとの所有者確認 |
| SQLインジェクション | データベースへの命令と検索語を分ける理由 |

[公開版を開く](https://hisakeyt.github.io/visual-security-lab/)

## ローカルで動かす

GitとDocker Desktop、またはDocker EngineとCompose v2を用意します。ホストへのNode.js/npmの導入は不要です。

```sh
docker compose up --build
```

[http://localhost:5174](http://localhost:5174) を開きます。終了するときは `docker compose down` を実行します。詳しくは[開発手順](docs/development.md)を参照してください。

## 操作方法

レッスンを選び、「正常通信」→「問題を再現」→「対策 ON」の順に実行します。通信ログと結果を見比べてください。停止、再開、1ステップずつの確認もできます。Web通信のレッスンでは公開ページの200と、存在しないページの404を比較します。

3D表示を使うのはブルートフォース、認証、認可、IDORです。SQLは搬送路の図、Web通信はブラウザ・サーバー・DBの図で示します。WebGLが使えない環境では、3Dの代わりに図または説明を表示します。

## 実画面

以下はPlaywrightのE2Eで取得した**実画面**です。設計用のモックとは異なります。

| レッスン | 実画面 |
| --- | --- |
| Web通信 | [200 OK](docs/screenshots/web/02-normal.png) / [404 Not Found](docs/screenshots/web/03-missing.png) |
| 認証 | [正常](docs/screenshots/authentication/02-normal.png) / [問題](docs/screenshots/authentication/03-attack.png) / [防御](docs/screenshots/authentication/04-defense.png) |
| 認可 | [正常](docs/screenshots/authorization/02-normal.png) / [問題](docs/screenshots/authorization/03-attack.png) / [防御](docs/screenshots/authorization/04-defense.png) |
| ブルートフォース | [正常](docs/screenshots/brute/02-normal.png) / [問題](docs/screenshots/brute/03-attack.png) / [防御](docs/screenshots/brute/04-defense.png) |
| IDOR | [正常](docs/screenshots/idor/02-normal.png) / [問題](docs/screenshots/idor/03-attack.png) / [防御](docs/screenshots/idor/04-defense.png) |
| SQLインジェクション | [正常](docs/screenshots/sql/02-normal.png) / [問題](docs/screenshots/sql/03-attack.png) / [防御](docs/screenshots/sql/04-defense.png) |

[スマートフォンでのIDOR](docs/screenshots/mobile/06-mobile.png)と[スクリーンショットの更新手順](docs/missions/README.md)も参照できます。

## 検証と技術構成

React、TypeScript、Vite、MUI、Three.js、React Three Fiber、SVG、Motionを使用しています。判定処理はTypeScriptで行い、学習の進捗はブラウザに保存します。バックエンドと実際のDBは使いません。

```sh
docker compose exec web npm run lint
docker compose exec web npm run build
docker compose -f compose.e2e.yaml run --rm e2e
```

PRではGitHub Actionsがlint、ビルド、E2Eを実行します。mainの更新時はビルド成功後にGitHub Pagesへ公開します。[動作確認チェックリスト](docs/qa.md)も参照してください。

## 安全性

架空のデータを使ったブラウザ内シミュレーションです。外部サイトへの攻撃通信や実際の認証情報の収集は行いません。
