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
