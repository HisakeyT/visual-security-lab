import VisualMission from './VisualMission';
import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  FormControlLabel,
  Paper,
  Radio,
  RadioGroup,
  Stack,
  Typography,
} from '@mui/material';

type Kind = 'authentication' | 'authorization' | 'brute' | 'idor' | 'sql';
type Case = 'normal' | 'problem' | 'defended';

const examples = {
  authentication: {
    intro:
      '認証は「この人は誰か」を確かめる処理です。架空の利用者 alice@example.test のログインを試します。',
    question: 'パスワードの照合を省くと、何が起きるでしょうか。',
    cause:
      '問題の原因：サーバーが保存済みのパスワード情報と照合せず、メールアドレスだけでログインを許可したためです。画面で入力を制限しても、サーバーが照合しなければ防げません。',
    protection:
      '防御：サーバーでパスワードを照合し、一致した場合だけセッション（ログイン状態を表す情報）を発行します。実際のサービスではパスワードを平文で保存せず、安全な方法でハッシュ化して照合します。',
    cases: {
      normal: {
        label: '正常：正しいパスワードでログイン',
        request: 'POST /login  メール: alice@example.test / パスワード: demo-correct',
        check: 'パスワードを照合 → 一致',
        db: 'alice の保存済みパスワード情報を取得',
        response: '200 OK：alice のセッションを発行',
        detail: '本人確認が成功し、以後の要求で使うログイン状態を作成します。',
      },
      problem: {
        label: '問題：照合を省いて誤ったパスワードを送る',
        request: 'POST /login  メール: alice@example.test / パスワード: demo-wrong',
        check: 'パスワードの照合を省略',
        db: 'alice のアカウントだけを検索',
        response: '200 OK：alice のセッションを誤って発行',
        detail: '本人ではないのにログイン状態が作られてしまいます。',
      },
      defended: {
        label: '防御：照合して誤ったパスワードを拒否',
        request: 'POST /login  メール: alice@example.test / パスワード: demo-wrong',
        check: 'パスワードを照合 → 不一致',
        db: 'alice の保存済みパスワード情報を取得',
        response: '401 Unauthorized：ログイン失敗、セッションなし',
        detail: '401 は本人確認に失敗したときの応答です。',
      },
    },
  },
  authorization: {
    intro:
      '認可は「ログインした人に、その操作を許すか」を決める処理です。alice はログイン済みの一般ユーザーです。',
    question: '管理者権限の確認を省くと、何が起きるでしょうか。',
    cause:
      '問題の原因：サーバーがログイン状態だけを見て、要求された管理者向け操作に必要な権限を確認しなかったためです。画面のリンクを隠すだけでは、直接URLを指定した要求を防げません。',
    protection:
      '防御：サーバーで毎回セッションを確認し、対象の操作に必要な権限と利用者の権限を比べます。権限が足りなければ、管理者データを読む前に拒否します。',
    cases: {
      normal: {
        label: '正常：一般ユーザーが自分のレポートを見る',
        request: 'GET /reports/mine  Cookie: session=alice（一般ユーザー）',
        check: 'セッション有効 → 自分のレポートは閲覧可',
        db: 'alice のレポートだけを取得',
        response: '200 OK：alice のレポートを表示',
        detail: 'ログイン中の本人に許されたデータだけを返します。',
      },
      problem: {
        label: '問題：権限確認を省いて管理者ページを要求',
        request: 'GET /admin/reports  Cookie: session=alice（一般ユーザー）',
        check: 'セッション有効 → 管理者権限の確認を省略',
        db: '管理者向けレポートを取得してしまう',
        response: '200 OK：管理者向けレポートが見えてしまう',
        detail: 'ログイン済みでも、その操作を許されているとは限りません。',
      },
      defended: {
        label: '防御：管理者権限を確認して拒否',
        request: 'GET /admin/reports  Cookie: session=alice（一般ユーザー）',
        check: 'セッション有効 → 管理者権限なし → 拒否',
        db: '管理者向けレポートは取得しない',
        response: '403 Forbidden：閲覧を拒否',
        detail: '403 は本人が分かっていても、その操作を許されていないときの応答です。',
      },
    },
  },
  brute: {
    intro:
      'ブルートフォースは、パスワードの候補を何度も試す攻撃です。架空の alice@example.test に対するログイン要求を、ブラウザ内で再現します。',
    question: '誤ったパスワードを100回送ったとき、サーバーに回数制限がないとどうなるでしょうか。',
    cause:
      '問題の原因：サーバーが失敗回数を記録せず、同じアカウントへのログイン要求を毎回照合するためです。各回が401でも、100回の推測の機会を与えます。',
    protection:
      '防御：サーバーがアカウントごとの失敗回数を記録し、この例では5回失敗した後の要求を照合前に制限します。実際のサービスではIPアドレスなども考慮し、多要素認証（パスワード以外の確認）も組み合わせます。',
    cases: {
      normal: {
        label: '正常：正しいパスワードで1回ログイン',
        request: 'POST /login × 1回  メール: alice@example.test / パスワード: demo-correct',
        check: '失敗回数 0 → パスワード一致',
        db: 'alice の保存済みパスワード情報を1回取得',
        response: '200 OK × 1回：セッションを発行',
        detail: '1回の照合で本人確認に成功します。',
      },
      problem: {
        label: '問題：誤ったパスワードを100回試す',
        request: 'POST /login × 100回  メール: alice@example.test / 異なる候補100個',
        check: '回数制限なし → 100回すべて照合',
        db: 'alice の保存済みパスワード情報を100回取得',
        response: '401 Unauthorized × 100回：セッションなし',
        detail:
          '今回は100個とも不一致ですが、推測を100回続けられます。401は本人確認の失敗を表します。',
      },
      defended: {
        label: '防御：5回失敗したら残りを制限',
        request: 'POST /login × 100回  メール: alice@example.test / 異なる候補100個',
        check: '最初の5回は不一致 → 6回目から照合前に拒否',
        db: '最初の5回だけ保存済み情報を取得。残り95回は照合しない',
        response: '401 Unauthorized × 5回、429 Too Many Requests × 95回',
        detail: '推測できたのは5回だけです。429は要求が多すぎるため制限したことを表します。',
      },
    },
  },
  idor: {
    intro:
      'IDORは認可の不備の一種です。認可レッスンでは「その操作を許すか」を確認しました。ここでは「そのデータを見てよいか」を確かめます。ログイン済みのaliceが、架空のプロフィールを取得します。',
    question: '自分のID「1」を他人のID「2」に変えたとき、所有者を確認しないとどうなるでしょうか。',
    cause:
      '問題の原因：サーバーがログイン状態だけを確認し、要求されたプロフィールの所有者を確かめずに返したためです。IDを推測しにくくするだけでは防げません。',
    protection:
      '防御：サーバーが要求ごとにログイン中の利用者と対象データの所有者を照合します。一致しなければ、プロフィールの内容を返さずに拒否します。',
    cases: {
      normal: {
        label: '正常：aliceが自分の情報（ID: 1）を見る',
        request: 'GET /users/1  Cookie: session=alice',
        check: 'ログイン中のaliceと所有者aliceが一致',
        db: 'ID 1の所有者を確認し、aliceのプロフィールを取得',
        response: '200 OK：alice / alice@example.testを表示',
        detail: '自分が所有する情報を取得できました。',
      },
      problem: {
        label: '問題：IDを2に変え、所有者確認を省く',
        request: 'GET /users/2  Cookie: session=alice',
        check: 'ログイン状態だけ確認 → 所有者確認を省略',
        db: 'ID 2のbobのプロフィールを取得してしまう',
        response: '200 OK：bob / bob@example.testが見えてしまう',
        detail: 'aliceはログイン済みですが、bobの情報を見る権限はありません。',
      },
      defended: {
        label: '防御：IDを2に変え、所有者確認で拒否',
        request: 'GET /users/2  Cookie: session=alice',
        check: 'ログイン中のaliceと所有者bobが不一致 → 拒否',
        db: 'ID 2の所有者だけを確認。プロフィールの内容は取得しない',
        response: '403 Forbidden：bobのプロフィールは表示しない',
        detail: '403は、ログイン済みでも対象データへのアクセスが許されないことを表します。',
      },
    },
  },
  sql: {
    intro:
      'SQLインジェクションは、検索語などの入力がデータベースへの命令として扱われ、検索条件を変えてしまう問題です。架空の公開記事を検索して確かめます。',
    question: '検索語をSQLの命令に連結すると、どのような記事が返るでしょうか。',
    cause:
      '問題の原因：サーバーが検索語をSQLにそのまま連結すると、入力が検索条件を変えてしまうためです。',
    protection:
      '防御：パラメータ化クエリを使い、SQLの命令と検索語を別々に渡します。入力全体を一つの値として扱い、検索条件を変えさせません。',
    cases: {
      normal: {
        label: '正常：検索語「旅行」で公開記事を探す',
        request: 'GET /articles?title=旅行',
        check: '検索語「旅行」を検索条件の値として使用',
        db: '公開記事のタイトル「旅行」と一致 → 1件取得',
        response: '200 OK：公開記事「旅行」を1件表示',
        detail: '指定したタイトルと一致する公開記事だけが見つかります。',
      },
      problem: {
        label: '問題：特殊な検索語をSQLに連結する',
        request: "GET /articles?title=〈' OR '1'='1〉（教材用の入力）",
        check: "検索語をSQLに連結 → title = '' OR '1'='1' に変化",
        db: 'OR 条件が常に真 → 公開記事3件を取得',
        response: '200 OK：意図しない公開記事を含む3件を表示',
        detail: '検索したタイトル以外の記事まで返ってしまいます。',
      },
      defended: {
        label: '防御：同じ検索語を値として分離する',
        request: "GET /articles?title=〈' OR '1'='1〉（教材用の入力）",
        check: 'SQLは title = ? のまま。? は検索語を値として渡す場所',
        db: '入力全体をタイトルとして検索 → 一致する公開記事は0件',
        response: '200 OK：検索結果0件。ほかの記事は表示しない',
        detail: '検索語が命令にならず、検索条件は変わりません。',
      },
    },
  },
} as const;

export default function SecurityLesson({ kind }: { kind: Kind }) {
  const [selected, setSelected] = useState<Case>('normal');
  const [ran, setRan] = useState(false);
  const lesson = examples[kind];
  const current = lesson.cases[selected];

  return (
    <Stack spacing={2}>
      <Typography>{lesson.intro}</Typography>
      {kind === 'idor' && (
        <VisualMission
          kind={kind}
          cases={lesson.cases}
          question={lesson.question}
          cause={lesson.cause}
          protection={lesson.protection}
        />
      )}
      {kind !== 'idor' && (
        <>
          <Paper variant="outlined" sx={{ p: 2 }}>
            <Typography component="h2" variant="h6">
              1. 正常な通信から試す
            </Typography>
            <Typography sx={{ mt: 1 }}>{lesson.question}</Typography>
            <RadioGroup
              aria-label="試す状態"
              value={selected}
              onChange={(event) => {
                setSelected(event.target.value as Case);
                setRan(false);
              }}
            >
              {(Object.keys(lesson.cases) as Case[]).map((key) => (
                <FormControlLabel
                  key={key}
                  value={key}
                  control={<Radio />}
                  label={lesson.cases[key].label}
                />
              ))}
            </RadioGroup>
            <Button variant="contained" onClick={() => setRan(true)}>
              通信を実行
            </Button>
          </Paper>

          <Paper variant="outlined" sx={{ p: 2 }}>
            <Typography component="h2" variant="h6">
              2. リクエストとサーバーの判定
            </Typography>
            <Stack spacing={1} sx={{ mt: 2 }}>
              <Typography>
                <strong>ブラウザ → サーバー：</strong>
                {current.request}
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  gap: 1,
                  alignItems: 'stretch',
                }}
              >
                <Paper variant="outlined" sx={{ p: 2, flex: 1 }}>
                  <Typography component="h3" variant="subtitle1">
                    ブラウザ
                  </Typography>
                  <Typography variant="body2">
                    {ran ? '要求を送信し、応答を受信' : '実行待ち'}
                  </Typography>
                </Paper>
                <Typography sx={{ alignSelf: 'center' }} aria-label="ブラウザとサーバーの通信">
                  ⇄
                </Typography>
                <Paper variant="outlined" sx={{ p: 2, flex: 1 }}>
                  <Typography component="h3" variant="subtitle1">
                    サーバー
                  </Typography>
                  <Typography variant="body2">{ran ? current.check : '実行待ち'}</Typography>
                </Paper>
                <Typography
                  sx={{ alignSelf: 'center' }}
                  aria-label={
                    ran && kind === 'authorization' && selected === 'defended'
                      ? 'データベースへのアクセスを遮断'
                      : ran && kind === 'brute' && selected === 'defended'
                        ? '最初の5回だけデータベースへアクセス'
                        : 'サーバーとデータベースの通信'
                  }
                >
                  {ran && kind === 'authorization' && selected === 'defended'
                    ? '× 遮断'
                    : ran && kind === 'brute' && selected === 'defended'
                      ? '⇄ 5回'
                      : '⇄'}
                </Typography>
                <Paper variant="outlined" sx={{ p: 2, flex: 1 }}>
                  <Typography component="h3" variant="subtitle1">
                    データベース
                  </Typography>
                  <Typography variant="body2">{ran ? current.db : '実行待ち'}</Typography>
                </Paper>
              </Box>
              <Typography aria-live="polite">
                <strong>サーバー → ブラウザ：</strong>
                {ran ? current.response : '実行すると応答を表示します。'}
              </Typography>
            </Stack>
          </Paper>

          {ran && (
            <Alert severity={selected === 'problem' ? 'warning' : 'success'}>
              {current.detail}
            </Alert>
          )}

          <Paper variant="outlined" sx={{ p: 2 }}>
            <Typography component="h2" variant="h6">
              3. 原因と防御
            </Typography>
            <Typography sx={{ mt: 1 }}>{lesson.cause}</Typography>
            <Typography sx={{ mt: 1 }}>{lesson.protection}</Typography>
            {kind === 'sql' && (
              <Box component="details" sx={{ mt: 2 }}>
                <Typography component="summary" sx={{ cursor: 'pointer', fontWeight: 'bold' }}>
                  補足：SQLと特殊な検索語の意味
                </Typography>
                <Stack spacing={1} sx={{ mt: 1, pl: 2 }}>
                  <Typography>
                    SQLは、データベースに「どのデータを探すか」を伝える命令です。通常は「タイトルが旅行の記事を探す」のように条件を指定します。
                  </Typography>
                  <Typography>
                    問題の例では、入力の先頭の「&apos;」がタイトルの文字列を閉じ、条件が「title =
                    &apos;&apos; OR
                    &apos;1&apos;=&apos;1&apos;」に変わります。「&apos;1&apos;=&apos;1&apos;」は記事番号ではなく、どの記事でも成り立つ比較です。ORはどちらかが正しければよいので、タイトルが違う記事も返ります。
                  </Typography>
                  <Typography>
                    防御の「?」は、あとから検索語を渡す場所です。SQLは「title =
                    ?」のまま変えず、入力全体を一つの値として渡します。ORも命令にならず、そのタイトルの記事がないため0件です。
                  </Typography>
                </Stack>
              </Box>
            )}
          </Paper>
          <Paper variant="outlined" sx={{ p: 2 }}>
            <Typography component="h2" variant="h6">
              4. 結果を比べる
            </Typography>
            <Stack spacing={1} sx={{ mt: 1 }}>
              {(Object.keys(lesson.cases) as Case[]).map((key) => (
                <Typography key={key}>
                  <strong>{lesson.cases[key].label}：</strong>
                  {lesson.cases[key].response}
                </Typography>
              ))}
            </Stack>
          </Paper>
        </>
      )}
      <Button
        href={
          kind === 'sql'
            ? '?'
            : `?lesson=${kind === 'authentication' ? 'authorization' : kind === 'authorization' ? 'brute' : kind === 'brute' ? 'idor' : 'sql'}`
        }
        sx={{ alignSelf: 'flex-start' }}
      >
        {kind === 'authentication'
          ? '次へ：認可を学ぶ →'
          : kind === 'authorization'
            ? '次へ：ブルートフォースを学ぶ →'
            : kind === 'brute'
              ? '次へ：IDORを学ぶ →'
              : kind === 'idor'
                ? '次へ：SQLインジェクションを学ぶ →'
                : '← レッスン一覧へ戻る'}
      </Button>
      <Typography variant="caption">
        架空データによるブラウザ内シミュレーションです。実際のログインや通信は行いません。表示中のメールアドレス、パスワード、セッション、検索語は教材用の文字列です。
      </Typography>
    </Stack>
  );
}
