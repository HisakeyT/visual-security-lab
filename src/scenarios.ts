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

scenarios.brute = {
  "intro": "架空のログイン試行を比較します。実際のパスワードは使用しません。",
  "choices": [
    "正しい情報で1回ログイン",
    "誤った情報で100回試行（疑似）"
  ],
  "defense": "試行回数を制限する",
  "normal": "1回の試行でログイン成功。",
  "attack": "100回の試行を受理。推測の機会が増えます。",
  "blocked": "5回で制限。残り95回を拒否（429）。",
  "cause": "何度でも試せるとパスワードを推測される危険が増えます。",
  "protection": "試行回数制限と多要素認証を組み合わせます。",
  "nodes": [
    "利用者",
    "ログイン処理",
    "認証情報"
  ]
};
