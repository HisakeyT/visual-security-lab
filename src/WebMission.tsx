import { useState } from 'react';
import { useProgress } from './progress';
import { Alert, Button, Paper, Stack, Typography } from '@mui/material';
import Network from './graphics/Network';
import WebDelivery from './scenes/WebDelivery';
import { Box } from '@mui/material';
import Packet from './graphics/Packet';
import type { Point } from './graphics/Packet';
import type { Scenario } from './Simulator';

const routes: Record<number, [Point, Point]> = {
  1: [
    [55, 145],
    [180, 180],
  ],
  2: [
    [180, 180],
    [305, 145],
  ],
  3: [
    [305, 145],
    [180, 180],
  ],
  4: [
    [180, 180],
    [55, 145],
  ],
};
const statuses = [
  '待機中',
  '要求を送信中',
  'DBを検索中',
  'DBから返送中',
  '応答を返送中',
  '応答完了',
];

export default function WebMission({ scenario }: { scenario: Scenario }) {
  const complete = useProgress((state) => state.complete);
  const [missing, setMissing] = useState(false);
  const [stage, setStage] = useState(0);
  const [run, setRun] = useState(0);
  const steps = [
    `ブラウザ → サーバー：GET ${missing ? '/missing' : '/public'}`,
    `サーバー → DB：${missing ? '存在しないページを探す' : '公開ページを探す'}`,
    `DB → サーバー：${missing ? '該当データなし' : '公開ページのデータあり'}`,
    `サーバー → ブラウザ：${missing ? scenario.missing : scenario.normal}`,
  ];
  const status = statuses[stage];

  function select(value: boolean) {
    setMissing(value);
    setStage(0);
  }

  return (
    <Stack spacing={2}>
      <Typography>{scenario.intro}</Typography>
      <Paper sx={{ p: 2 }}>
        <WebDelivery stage={stage} missing={missing} status={status} />
        <Box sx={{ height: 1, overflow: 'hidden' }} aria-hidden="true">
          <Network status={status}>
            <g fill="#183b55" stroke="#38bdf8" strokeWidth="0.7">
              {[55, 180, 305].map((x, i) => (
                <g key={x}>
                  <path d={`M${x - 38} 190 l38 -18 38 18 -38 18 Z`} fill="#25465d" />
                  <path d={`M${x - 38} 190 v8 l38 18 v-8 Z`} fill="#14283d" />
                  <path d={`M${x + 38} 190 v8 l-38 18 v-8 Z`} fill="#20374c" />
                  <text x={x} y="204" fill="#e2e8f0" stroke="none" fontSize="8" textAnchor="middle">
                    {['CLIENT', 'API', 'DATA'][i]}
                  </text>
                </g>
              ))}
            </g>
            {stage > 0 && stage <= 4 && (
              <Packet
                key={`${run}:${stage}`}
                from={routes[stage][0]}
                to={routes[stage][1]}
                color="#38bdf8"
                onComplete={() => setStage((current) => current + 1)}
              />
            )}
          </Network>
        </Box>
        <Typography variant="caption">青い点は架空の通信を表します。</Typography>
      </Paper>
      <Paper sx={{ p: 2 }}>
        <Stack spacing={1}>
          <Typography variant="h6">ミッション操作</Typography>
          <Typography>
            公開ページと存在しないページでは、返ってくる結果がどう変わるでしょうか。
          </Typography>
          <Stack direction="row" flexWrap="wrap" gap={1}>
            <Button variant={!missing ? 'contained' : 'outlined'} onClick={() => select(false)}>
              {scenario.choices[0]}
            </Button>
            <Button variant={missing ? 'contained' : 'outlined'} onClick={() => select(true)}>
              {scenario.choices[1]}
            </Button>
            <Button
              variant="contained"
              onClick={() => {
                setRun((current) => current + 1);
                setStage(1);
              }}
            >
              通信開始 / 再実行
            </Button>
          </Stack>
        </Stack>
      </Paper>
      <Paper sx={{ p: 2, overflowWrap: 'anywhere' }}>
        <Typography variant="h6">通信ログ</Typography>
        {steps.slice(0, Math.min(stage, 4)).map((step, index) => (
          <Typography key={index} variant="body2" sx={{ mt: 1 }}>
            {index + 1}. {step}
          </Typography>
        ))}
      </Paper>
      {stage > 4 && (
        <Alert severity={missing ? 'info' : 'success'}>
          {missing ? scenario.missing : scenario.normal}
        </Alert>
      )}
      {stage > 4 && (
        <Button variant="contained" onClick={() => complete('web')}>
          学習完了を記録
        </Button>
      )}
      <Paper sx={{ p: 2 }}>
        <Typography variant="h6">結果の意味</Typography>
        <Typography sx={{ mt: 1 }}>{scenario.cause}</Typography>
        <Typography sx={{ mt: 1 }}>{scenario.explanation}</Typography>
      </Paper>
      <Paper sx={{ p: 2 }}>
        <Typography variant="h6">結果を比べる</Typography>
        <Typography sx={{ mt: 1 }}>公開ページ：{scenario.normal}</Typography>
        <Typography sx={{ mt: 1 }}>存在しないページ：{scenario.missing}</Typography>
      </Paper>
      <Typography variant="caption">
        架空データによるブラウザ内シミュレーションです。実際の通信は行いません。
      </Typography>
    </Stack>
  );
}
