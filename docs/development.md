# ローカル開発

必要なもの: Git、Docker Desktop（または Docker Engine + Compose v2）。Node.js/npm のホストへの導入は不要。

```sh
docker compose up --build
```

http://localhost:5174 を開く。初回はイメージ取得と依存関係のインストールが必要。ソース変更はホットリロードされる。

```sh
docker compose exec web npm run lint
docker compose exec web npm run build
docker compose down
```

依存関係の追加: `docker compose exec web npm install <package>`。package.json と package-lock.json をコミットする。node_modules は名前付きボリュームに保存される。初回起動時にロックファイルが生成される場合はコミットする。

ポートは localhost のみに公開する。Docker は開発専用で、公開時は静的ファイルを配信する。

E2Eは別のCompose定義で実行する。ホストのNode.js/npmは不要。

```sh
docker compose -f compose.e2e.yaml run --rm e2e
```

実画面の更新方法は[実画面付き教材](missions/README.md)を参照する。
