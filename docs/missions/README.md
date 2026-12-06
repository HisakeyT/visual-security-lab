# 実画面付き教材

実画面は [READMEの一覧](../../README.md#実画面) と `docs/screenshots/` に掲載しています。PlaywrightのE2Eが保存した画像であり、`docs/mockups/` の設計用モックとは別です。

画像を更新するときは、同じ実行環境でE2Eと画像のコピーを続けて実行します。Playwrightは次の実行時に `test-results/` を作り直します。

```sh
docker compose -f compose.e2e.yaml run --rm e2e sh -c 'npm run e2e && npm run e2e:docs'
```

`docs/screenshots/` の差分を目視で確認し、変更に関係する代表画像だけをコミットします。動画、HTMLレポート、一時成果物はGit管理外です。

対象: Web通信、認証、認可、ブルートフォース、IDOR、SQL。正常・問題・防御の順に説明する。Webの404は攻撃ではない。

初期画面と正常・問題・防御の画像はレッスン別のフォルダにあります。Webには正常の200と存在しないページの404を掲載しています。スマートフォンのIDOR画像は `docs/screenshots/mobile/06-mobile.png` です。
