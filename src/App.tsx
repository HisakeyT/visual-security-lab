import { Container, Typography, Paper, Stack, Chip } from '@mui/material';

export default function App() {
  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper variant="outlined" sx={{ p: 4 }}>
        <Stack spacing={2} alignItems="flex-start">
          <Chip label="開発環境セットアップ" color="primary" />
          <Typography variant="h4" component="h1">Visual Security Lab</Typography>
          <Typography>目で見て、操作して学ぶWebセキュリティ。</Typography>
          <Typography color="text.secondary">React・TypeScript・MUI の初期画面です。</Typography>
        </Stack>
      </Paper>
    </Container>
  );
}
