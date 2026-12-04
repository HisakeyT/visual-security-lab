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
