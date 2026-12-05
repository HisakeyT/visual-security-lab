import { useProgress } from './progress';
import WebMission from './WebMission';
import {
  AppBar,
  Box,
  Button,
  Chip,
  Container,
  Paper,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material';
import Simulator from './Simulator';
import SecurityLesson from './SecurityLesson';
import { scenarios } from './scenarios';

const lessons = [
  ['web', 'Web通信の基本', 'ブラウザとサーバーのやり取り'],
  ['authentication', '認証', 'パスワード照合とログイン状態の作成'],
  ['authorization', '認可', 'ログイン後に操作の権限を確認する'],
  ['brute', 'ブルートフォース', 'パスワードの連続試行と回数制限'],
  ['idor', '他人の情報へのアクセス', 'データごとの所有者確認'],
  ['sql', 'SQLインジェクション', '入力と命令を区別する'],
];

function selectedLessonFromUrl() {
  const lessonId = new URLSearchParams(window.location.search).get('lesson');
  if (lessonId === 'auth') return 'authentication';
  return lessons.some(([id]) => id === lessonId) ? lessonId : null;
}

export default function App() {
  const completed = useProgress(s => s.completed);
  const selected = selectedLessonFromUrl();
  const selectedLesson = lessons.find(([id]) => id === selected);
  const scenario = selected ? scenarios[selected] : undefined;

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography component="div" variant="h6">
            Visual Security Lab
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: { xs: 2, sm: 4 }, overflowWrap: 'anywhere' }}>
        {selectedLesson ? (
          <Stack spacing={2}>
            <Button href="?" sx={{ alignSelf: 'flex-start' }}>
              ← レッスン一覧
            </Button>
            <Typography variant="h4" component="h1">
              {selectedLesson[1]}
            </Typography>
            {selected === 'authentication' ||
            selected === 'authorization' ||
            selected === 'brute' ||
            selected === 'idor' ||
            selected === 'sql' ? (
              <SecurityLesson key={selected} kind={selected} />
            ) : scenario ? (
              <><WebMission /><Simulator key={selected} scenario={scenario} /></>
            ) : (
              <Typography>このレッスンは準備中です。</Typography>
            )}
          </Stack>
        ) : (
          <Stack spacing={3}>
            <Box>
              <Typography variant="h4" component="h1">
                SECURITY OPERATIONS / ミッション一覧
              </Typography>
              <Typography sx={{ mt: 2 }}>
                新米エンジニアとして、サービスを守るミッションに挑戦しよう。
              </Typography>
            </Box>
            <Typography>進捗 {completed.length} / {lessons.length} · {completed.length * 100} XP</Typography>
            {lessons.map(([id, title, description], i) => (
              <Paper key={id} variant="outlined" sx={{ p: 2 }}>
                <Stack spacing={1}>
                  <Chip
                    label={`MISSION ${String(i + 1).padStart(2, '0')} · ${scenarios[id] || id === 'authentication' || id === 'authorization' || id === 'brute' || id === 'idor' || id === 'sql' ? '体験可能' : '準備中'}`}
                    sx={{ alignSelf: 'flex-start' }}
                  />
                  <Typography variant="h6" component="h2">
                    {title}
                  </Typography>
                  <Typography>{description}</Typography>
                  {completed.includes(id) && <Chip label="達成済み" color="success" />}
                  <Button href={`?lesson=${id}`} sx={{ alignSelf: 'flex-start' }}>
                    ミッション開始
                  </Button>
                </Stack>
              </Paper>
            ))}
          </Stack>
        )}
      </Container>
    </>
  );
}
