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
  Switch,
  Typography,
} from '@mui/material';
export type Scenario = {
  intro: string;
  choices: [string, string];
  defense: string;
  normal: string;
  attack: string;
  blocked: string;
  cause: string;
  protection: string;
  nodes?: [string, string, string];
};
export default function Simulator({ scenario: s }: { scenario: Scenario }) {
  const [choice, setChoice] = useState('normal');
  const [defense, setDefense] = useState(false);
  const [ran, setRan] = useState(false);
  const attack = choice === 'attack',
    blocked = attack && defense;
  const result = blocked ? s.blocked : attack ? s.attack : s.normal;
  const nodes = s.nodes ?? ['ブラウザ', 'サーバー', 'データベース'];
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
          <FormControlLabel value="attack" control={<Radio />} label={s.choices[1]} />
        </RadioGroup>
        <FormControlLabel
          control={
            <Switch
              checked={defense}
              onChange={(e) => {
                setDefense(e.target.checked);
                setRan(false);
              }}
            />
          }
          label={s.defense}
        />
        <Button fullWidth variant="contained" onClick={() => setRan(true)}>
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
            justifyContent: 'space-between',
            gap: 1,
            py: 2,
          }}
        >
          {nodes.map((node, i) => (
            <Box key={node} sx={{ display: 'contents' }}>
              {i > 0 && (
                <Typography aria-label={i === 2 && ran && blocked ? '遮断' : '通信方向'}>
                  {i === 2 && ran && blocked ? '× 遮断' : '→'}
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
                    : i === 2 && blocked
                      ? '未到達'
                      : i === 1 && blocked
                        ? '拒否'
                        : '処理済み'}
                </Typography>
              </Paper>
            </Box>
          ))}
        </Box>
        <Typography aria-live="polite">
          {ran ? result : '実行ボタンを押すと結果が表示されます。'}
        </Typography>
      </Paper>
      {ran && (
        <Alert severity={attack && !blocked ? 'warning' : 'success'}>
          {blocked ? '防御あり：' : attack ? '問題発生：' : '正常：'}
          {result}
        </Alert>
      )}
      <Paper variant="outlined" sx={{ p: 2 }}>
        <Typography component="h2" variant="h6">
          3. なぜ起きる？
        </Typography>
        <Typography>{s.cause}</Typography>
        <Typography sx={{ mt: 1 }}>
          <strong>防御：</strong>
          {s.protection}
        </Typography>
      </Paper>
      <Typography variant="caption">
        架空データによるシミュレーションです。実際の攻撃通信は行いません。
      </Typography>
    </Stack>
  );
}
