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

scenarios.sql = {intro:"検索欄への入力をデータベースがどう扱うか比較します。",choices:["普通の検索語","命令と誤認される特殊な入力（疑似）"],defense:"入力をパラメータとして分離する",normal:"公開データ1件。",attack:"入力が命令として解釈され、意図しないデータが表示。",blocked:"入力を文字列として扱い、一致するデータは0件。",cause:"入力とSQL命令を混ぜると、入力が命令として解釈される場合があります。",protection:"パラメータ化クエリで命令とデータを分離します。"};
