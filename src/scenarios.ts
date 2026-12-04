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
