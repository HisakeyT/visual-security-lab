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
type HttpScenario = {
  kind: 'http';
  intro: string;
  choices: [string, string];
  normal: string;
  missing: string;
  cause: string;
  explanation: string;
};

export type Scenario = HttpScenario;

function HttpSimulator({ scenario: s }: { scenario: HttpScenario }) {
  const [choice, setChoice] = useState('normal');
  const [ran, setRan] = useState(false);
  const missing = choice === 'missing';
  const result = missing ? s.missing : s.normal;

  return (
    <Stack spacing={2}>
      <Typography>{s.intro}</Typography>
      <Paper variant="outlined" sx={{ p: 2 }}>
        <Typography component="h2" variant="h6">
          1. 操作を選ぶ
        </Typography>
        <RadioGroup
          aria-label="操作"
          value={choice}
          onChange={(e) => {
            setChoice(e.target.value);
            setRan(false);
          }}
        >
          <FormControlLabel value="normal" control={<Radio />} label={s.choices[0]} />
          <FormControlLabel value="missing" control={<Radio />} label={s.choices[1]} />
        </RadioGroup>
        <Button fullWidth sx={{ minHeight: 48 }} variant="contained" onClick={() => setRan(true)}>
          通信を実行
        </Button>
      </Paper>
      <Paper variant="outlined" sx={{ p: 2 }}>
        <Typography component="h2" variant="h6">
          2. 通信の流れ
        </Typography>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: 'center',
            gap: 1,
            py: 2,
          }}
        >
          {(['ブラウザ', 'サーバー', 'データベース'] as const).map((node, i) => (
            <Box key={node} sx={{ display: 'contents' }}>
              {i > 0 && (
                <Typography aria-label="要求・検索の方向">
                  <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
                    ↓
                  </Box>
                  <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                    →
                  </Box>
                </Typography>
              )}
              <Paper
                variant="outlined"
                sx={{ p: 2, textAlign: 'center', flex: 1, width: { xs: '100%', sm: 'auto' } }}
              >
                {node}
                <Typography variant="body2">
                  {!ran
                    ? '待機中'
                    : i === 2
                      ? missing
                        ? '該当データなし'
                        : 'ページのデータあり'
                      : i === 1
                        ? missing
                          ? '404を返す'
                          : '200を返す'
                        : '結果を受け取る'}
                </Typography>
              </Paper>
            </Box>
          ))}
        </Box>
        <Typography aria-live="polite">
          {ran ? `サーバー → ブラウザ：${result}` : '実行ボタンを押すと結果が表示されます。'}
        </Typography>
      </Paper>
      {ran && (
        <Alert severity={missing ? 'info' : 'success'}>
          {missing ? 'ページなし：' : '取得成功：'}
          {result}
        </Alert>
      )}
      <Paper variant="outlined" sx={{ p: 2 }}>
        <Typography component="h2" variant="h6">
          3. 結果の意味
        </Typography>
        <Typography>{s.cause}</Typography>
        <Typography sx={{ mt: 1 }}>{s.explanation}</Typography>
      </Paper>
      <Typography variant="caption">
        架空データによるシミュレーションです。実際の通信は行いません。
      </Typography>
    </Stack>
  );
}

export default function Simulator({ scenario }: { scenario: Scenario }) {
  return <HttpSimulator scenario={scenario} />;
}
