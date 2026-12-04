import type { Scenario } from './Simulator';
export const scenarios: Record<string, Scenario> = {};

scenarios.web = {
  kind: 'http',
  intro: 'ブラウザがサーバーに情報を求め、サーバーが必要なデータを取得します。',
  choices: ['公開ページを取得', '存在しないページを取得'],
  normal: '200 OK：公開ページが表示されました。',
  missing: '404 Not Found：ページが見つかりません。',
  cause:
    'サーバーが該当するページを見つけられなかったため、404を返します。存在しないページへの要求は攻撃ではありません。',
  explanation: '200は取得成功、404はページが見つからないことを表すHTTPの結果コードです。',
};

scenarios.idor = {
  "intro": "ユーザーAとしてログインしています。誰の情報を取得するか選びます。",
  "choices": [
    "自分の情報（ID: 1）",
    "他人の情報（ID: 2）"
  ],
  "defense": "所有者を確認する",
  "normal": "200 OK：ユーザーA / user1@example.com",
  "attack": "200 OK：ユーザーB / user2@example.com が漏えい。",
  "blocked": "403 Forbidden：本人ではないため拒否。",
  "cause": "ログイン済みでも、対象データを閲覧できるとは限りません。",
  "protection": "サーバー側で対象データの所有者とログインユーザーを照合します。"
};
