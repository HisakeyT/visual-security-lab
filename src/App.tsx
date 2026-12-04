import Simulator from './Simulator';
import { scenarios } from './scenarios';
import { AppBar, Toolbar, Container, Typography, Paper, Stack, Chip, Button, Box } from '@mui/material';
import { useState } from 'react';
const lessons = [
  ['web','Web通信の基本','ブラウザとサーバーのやり取り'],
  ['auth','認証と認可','本人確認と権限確認の違い'],
  ['brute','ブルートフォース','繰り返しのログイン試行'],
  ['idor','他人の情報へのアクセス','所有者確認の重要性'],
  ['sql','SQLインジェクション','入力と命令を区別する']
];
export default function App() {
  const [selected,setSelected] = useState<string | null>(null);
  return <><AppBar position="static"><Toolbar><Typography component="div" variant="h6">Visual Security Lab</Typography></Toolbar></AppBar>
  <Container maxWidth="md" sx={{py:4}}>
  {selected ? <Stack spacing={2}><Button onClick={()=>setSelected(null)} sx={{alignSelf:'flex-start'}}>← レッスン一覧</Button><Typography variant="h4" component="h1">{lessons.find(l=>l[0]===selected)?.[1]}</Typography>{scenarios[selected] ? <Simulator key={selected} scenario={scenarios[selected]}/> : <Typography>このレッスンは準備中です。</Typography>}</Stack> :
  <Stack spacing={3}><Box><Typography variant="h4" component="h1">目で見て学ぶWebセキュリティ</Typography><Typography sx={{mt:2}}>プログラミング不要。通信の仕組みと防御の効果を操作して学びましょう。</Typography></Box>
  {lessons.map(([id,title,description],i)=><Paper key={id} variant="outlined" sx={{p:2}}><Stack spacing={1}><Chip label={`Lesson ${i+1} · ${scenarios[id]?'体験可能':'準備中'}`} sx={{alignSelf:'flex-start'}}/><Typography variant="h6" component="h2">{title}</Typography><Typography>{description}</Typography><Button onClick={()=>setSelected(id)} sx={{alignSelf:'flex-start'}}>詳細を見る</Button></Stack></Paper>)}</Stack>}
  </Container></>;
}
