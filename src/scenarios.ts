import type { Scenario } from './Simulator';
export const scenarios: Record<string, Scenario> = {};

scenarios.web = {
  "intro": "ブラウザがサーバーに情報を求め、サーバーが必要なデータを取得します。",
  "choices": [
    "公開ページを取得",
    "存在しないページを取得"
  ],
  "defense": "存在しないページを明示的に拒否",
  "normal": "200 OK：公開ページが表示されました。",
  "attack": "存在しないページに対して曖昧な応答が返りました。",
  "blocked": "404 Not Found：ページが見つかりません。",
  "cause": "HTTPは要求と応答の仕組みです。存在しないページの要求自体は攻撃ではありません。",
  "protection": "適切なステータスコードで結果を伝えます。"
};

scenarios.auth = {
  "intro": "ログイン済みの一般ユーザーがページを開きます。",
  "choices": [
    "自分のページ",
    "管理者専用ページ"
  ],
  "defense": "管理者権限を確認する",
  "normal": "200 OK：自分のページを表示。",
  "attack": "200 OK：管理者ページが見えてしまった。",
  "blocked": "403 Forbidden：管理者権限がないため拒否。",
  "cause": "認証は誰かを確認し、認可は何をしてよいかを確認します。",
  "protection": "サーバー側で操作ごとの権限を確認します。"
};
