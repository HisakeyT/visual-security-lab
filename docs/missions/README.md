# 実画面付き教材

E2Eがすべて成功したことを確認してから `docker compose -f compose.e2e.yaml run --rm e2e npm run e2e:docs` を実行する。docs/screenshots/ に代表画像をコピーする。画像を目視確認し、教材のMarkdownから相対パスで参照する。

対象: Web通信、認証、認可、ブルートフォース、IDOR、SQL。正常・問題・防御の順に説明する。Webの404は攻撃ではない。

画像がまだ取得されていないため、現時点では画像リンクを掲載しない。取得後にREADMEと各教材へ追加する。動画と一時成果物はGit管理しない。
