import { useEffect, useState } from 'react';
import { useProgress } from './progress';
import { Alert, Box, Button, Paper, Stack, Typography } from '@mui/material';
import { motion, useReducedMotion } from 'motion/react';
import Network from './graphics/Network';
import FacilityScene from './scenes/FacilityScene';
import AuthorizationScene from './scenes/AuthorizationScene';
import AuthenticationScene from './scenes/AuthenticationScene';
import SqlScene from './scenes/SqlScene';
import IdorScene from './scenes/IdorScene';
import BruteBattle from './scenes/BruteBattle';
import Packet from './graphics/Packet';
import type { Point } from './graphics/Packet';
import { simulate } from './engine';
import type { Example, Mode, Stage } from './engine';

const routes: Record<Stage, [Point, Point]> = {
  request: [
    [55, 145],
    [180, 180],
  ],
  check: [
    [180, 180],
    [180, 180],
  ],
  database: [
    [180, 180],
    [305, 145],
  ],
  databaseResponse: [
    [305, 145],
    [180, 180],
  ],
  response: [
    [180, 180],
    [55, 145],
  ],
};
const stageLabels: Record<Stage, string> = {
  request: 'ブラウザ → サーバー',
  check: 'サーバーの判定',
  database: 'サーバー → DB',
  databaseResponse: 'DB → サーバー',
  response: 'サーバー → ブラウザ',
};
const networkStatuses: Record<Stage, string> = {
  request: 'ブラウザ → サーバー：要求を送信中',
  check: 'サーバーで判定中',
  database: 'サーバー → DB：データを確認中',
  databaseResponse: 'DB → サーバー：確認結果を返送中',
  response: 'サーバー → ブラウザ：応答を返送中',
};
const defenseLabels: Record<string, string> = {
  authentication: 'パスワード照合',
  authorization: '権限確認',
  brute: '回数制限',
  idor: '所有者確認',
  sql: 'パラメータ化',
};

function getNetworkStatus(stage: Stage | undefined, done: boolean) {
  if (done) return '応答完了';
  if (!stage) return '通信シミュレーション';
  return networkStatuses[stage];
}

export default function VisualMission({
  cases,
  question,
  cause,
  protection,
  kind,
}: {
  cases: Record<Mode, Example>;
  question: string;
  cause: string;
  protection: string;
  kind: string;
}) {
  const complete = useProgress((state) => state.complete);
  const [mode, setMode] = useState<Mode>('normal');
  const [defense, setDefense] = useState(false);
  const [index, setIndex] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [run, setRun] = useState(0);
  const reducedMotion = useReducedMotion();
  const actual = mode === 'normal' ? 'normal' : defense ? 'defended' : 'problem';
  const events = simulate(cases[actual], {
    skipDatabase: kind === 'authorization' && actual === 'defended',
    checkAfterDatabase: kind === 'authentication',
  });
  const event = events[index];
  const done = index >= events.length;
  const networkStatus = getNetworkStatus(event?.stage, done);
  const color = actual === 'problem' ? '#fb7185' : actual === 'defended' ? '#4ade80' : '#38bdf8';
  const databaseStage = event?.stage === 'database' || event?.stage === 'databaseResponse';
  function reset() {
    setIndex(-1);
    setPlaying(false);
  }
  function advance() {
    setIndex((i) => i + 1);
    if (index + 1 >= events.length) setPlaying(false);
  }
  useEffect(() => {
    if (
      !['brute', 'idor', 'authentication', 'authorization', 'sql'].includes(kind) ||
      !playing ||
      index < 0 ||
      index >= events.length
    )
      return;
    const timer = window.setTimeout(
      () => {
        const next = index + 1;
        setIndex(next);
        if (next >= events.length) setPlaying(false);
      },
      reducedMotion ? 0 : 800,
    );
    return () => window.clearTimeout(timer);
  }, [kind, playing, index, events.length, reducedMotion, run]);
  const network = (
    <Network status={networkStatus}>
      {databaseStage && (
        <path
          d="M180 180 L305 145"
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.8"
        />
      )}
      {event?.stage === 'check' && !playing && (
        <circle cx="180" cy="130" r="38" fill="none" stroke={color} strokeWidth="3" />
      )}
      {event?.stage === 'check' && playing && (
        <motion.circle
          key={run + ':' + index}
          cx="180"
          cy="130"
          fill="none"
          stroke={color}
          strokeWidth="3"
          initial={{ r: 12, opacity: 0.4 }}
          animate={{ r: 38, opacity: 1 }}
          transition={{ duration: reducedMotion ? 0 : 0.8 }}
          onAnimationComplete={advance}
        />
      )}
      {playing && event && event.stage !== 'check' && (
        <Packet
          key={run + ':' + index}
          from={routes[event.stage][0]}
          to={routes[event.stage][1]}
          color={color}
          onComplete={advance}
        />
      )}
    </Network>
  );
  return (
    <Stack
      spacing={1}
      sx={{ minWidth: 0, '& button': { minHeight: 44 }, overflowWrap: 'anywhere' }}
    >
      <Paper
        sx={{
          p: 1,
          minWidth: 0,
          '& > svg': {
            display: 'block',
            maxWidth: 560,
            maxHeight: 'min(38vh, 320px)',
            mx: 'auto',
          },
        }}
      >
        {kind === 'brute' ? (
          <>
            <BruteBattle
              mode={actual}
              stage={event?.stage}
              playing={playing}
              status={networkStatus}
              fallback={
                <Typography>3D表示を利用できません。下の通信ログで確認できます。</Typography>
              }
            />
            <Typography sx={{ mt: 1, fontWeight: 'bold' }}>ブラウザ → 認証サーバー → DB</Typography>
            <Typography variant="body2" aria-live="polite">
              現在：{networkStatus}
            </Typography>
          </>
        ) : ['idor', 'authentication', 'authorization'].includes(kind) ? (
          <FacilityScene
            kind={kind}
            mode={actual}
            stage={event?.stage}
            done={done}
            playing={playing}
            status={networkStatus}
            result={cases[actual].response}
            fallback={
              kind === 'idor' ? (
                <IdorScene mode={actual} stage={event?.stage} done={done} status={networkStatus} />
              ) : kind === 'authentication' ? (
                <AuthenticationScene
                  mode={actual}
                  stage={event?.stage}
                  done={done}
                  status={networkStatus}
                />
              ) : (
                <AuthorizationScene
                  mode={actual}
                  stage={event?.stage}
                  done={done}
                  status={networkStatus}
                />
              )
            }
          />
        ) : kind === 'sql' ? (
          <SqlScene mode={actual} stage={event?.stage} done={done} status={networkStatus} />
        ) : (
          network
        )}
        {kind === 'brute' && index >= 0 && (
          <Stack direction="row" flexWrap="wrap" gap={2}>
            <Typography>試行：{actual === 'normal' ? 1 : 100}回</Typography>
            <Typography>
              照合：{actual === 'normal' ? 1 : actual === 'defended' ? 5 : 100}回
            </Typography>
            <Typography>制限：{actual === 'defended' ? 95 : 0}回</Typography>
          </Stack>
        )}
        {kind === 'sql' && index >= 1 && (
          <Stack direction="row" flexWrap="wrap" gap={1}>
            <Paper variant="outlined" sx={{ p: 1 }}>
              SQL命令 {actual === 'problem' ? '＋入力（混在）' : 'title = ?'}
            </Paper>
            {actual !== 'problem' && (
              <Paper variant="outlined" sx={{ p: 1 }}>
                入力値（分離）
              </Paper>
            )}
          </Stack>
        )}
        <Typography variant="caption">青：正常 / 赤：問題 / 緑：対策済み（架空通信）</Typography>
      </Paper>
      <Paper sx={{ p: 1.5 }}>
        <Stack spacing={1}>
          <Typography variant="h6">ミッション操作</Typography>
          <Typography>{question}</Typography>
          <Stack direction="row" flexWrap="wrap" gap={1}>
            <Button
              variant={mode === 'normal' ? 'contained' : 'outlined'}
              onClick={() => {
                setMode('normal');
                reset();
              }}
            >
              正常通信
            </Button>
            <Button
              variant={mode !== 'normal' ? 'contained' : 'outlined'}
              onClick={() => {
                setMode('problem');
                reset();
              }}
            >
              問題を再現
            </Button>
            <Button
              variant={defense ? 'contained' : 'outlined'}
              onClick={() => {
                setDefense((v) => !v);
                reset();
              }}
            >
              {defenseLabels[kind] ?? '対策'} {defense ? 'ON' : 'OFF'}
            </Button>
          </Stack>
          <Stack direction="row" flexWrap="wrap" gap={1}>
            <Button
              variant="contained"
              onClick={() => {
                setRun((v) => v + 1);
                setIndex(0);
                setPlaying(true);
              }}
            >
              実行 / 再実行
            </Button>
            <Button disabled={!playing} onClick={() => setPlaying(false)}>
              停止
            </Button>
            <Button disabled={playing || done || index < 0} onClick={() => setPlaying(true)}>
              再開
            </Button>
            <Button disabled={playing || done} onClick={() => setIndex((i) => i + 1)}>
              1ステップ
            </Button>
          </Stack>
        </Stack>
      </Paper>
      {kind === 'brute' && (
        <Paper sx={{ p: 1.5 }}>
          <Typography variant="body2">
            DBには保存済みのパスワード情報があります。防御時も要求はサーバーに届き、6回目以降はDBへ進みません。
          </Typography>
          <Typography variant="body2">
            光点は繰り返す要求の代表表示です。正確な回数は上の数値と下の通信ログに示します。
          </Typography>
        </Paper>
      )}
      <Paper sx={{ p: 2, overflowWrap: 'anywhere' }}>
        <Typography variant="h6">通信ログ</Typography>
        {events.slice(0, Math.min(index + 1, events.length)).map((e, i) => (
          <Typography key={i} variant="body2" sx={{ fontFamily: 'monospace', mt: 1 }}>
            {i + 1}. {stageLabels[e.stage]}：{e.text}
          </Typography>
        ))}
      </Paper>
      {done && (
        <Alert severity={actual === 'problem' ? 'warning' : 'success'}>
          {cases[actual].detail}
        </Alert>
      )}
      {done && actual === 'defended' && (
        <Button variant="contained" onClick={() => complete(kind)}>
          ミッション達成を記録
        </Button>
      )}
      <Paper sx={{ p: 2 }}>
        <Typography>{cause}</Typography>
        <Typography sx={{ mt: 1 }}>{protection}</Typography>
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
      <Paper sx={{ p: 2 }}>
        <Typography variant="h6">結果を比べる</Typography>
        {(Object.keys(cases) as Mode[]).map((key) => (
          <Typography key={key} sx={{ mt: 1 }}>
            <strong>{key === 'normal' ? '正常' : key === 'problem' ? '問題' : '防御'}：</strong>
            {cases[key].response}
          </Typography>
        ))}
      </Paper>
    </Stack>
  );
}
