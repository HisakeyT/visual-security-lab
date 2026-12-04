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

type Kind = 'authentication' | 'authorization';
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
} as const;

export default function IdentityLesson({ kind }: { kind: Kind }) {
  const [selected, setSelected] = useState<Case>('normal');
  const [ran, setRan] = useState(false);
  const lesson = examples[kind];
  const current = lesson.cases[selected];

  return (
    <Stack spacing={2}>
      <Typography>{lesson.intro}</Typography>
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
                  : 'サーバーとデータベースの通信'
              }
            >
              {ran && kind === 'authorization' && selected === 'defended' ? '× 遮断' : '⇄'}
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
        <Alert severity={selected === 'problem' ? 'warning' : 'success'}>{current.detail}</Alert>
      )}

      <Paper variant="outlined" sx={{ p: 2 }}>
        <Typography component="h2" variant="h6">
          3. 原因と防御
        </Typography>
        <Typography sx={{ mt: 1 }}>{lesson.cause}</Typography>
        <Typography sx={{ mt: 1 }}>{lesson.protection}</Typography>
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
      <Button
        href={`?lesson=${kind === 'authentication' ? 'authorization' : 'authentication'}`}
        sx={{ alignSelf: 'flex-start' }}
      >
        {kind === 'authentication' ? '次へ：認可を学ぶ →' : '← 認証を見直す'}
      </Button>
      <Typography variant="caption">
        架空データによるブラウザ内シミュレーションです。実際のログインや通信は行いません。表示中のパスワードとセッションは教材用の文字列です。
      </Typography>
    </Stack>
  );
}
