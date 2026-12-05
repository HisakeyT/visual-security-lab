import { useProgress } from './progress';
import { useState } from 'react';
import { Alert, Button, Paper, Stack, Typography } from '@mui/material';
import Network from './graphics/Network';
import Packet from './graphics/Packet';
import type { Point } from './graphics/Packet';
import { simulate } from './engine';
import type { Example, Mode, Stage } from './engine';

const routes: Record<Stage, [Point, Point]> = {
  request: [[55,145],[180,180]],
  check: [[180,180],[180,180]],
  database: [[180,180],[305,145]],
  response: [[180,180],[55,145]],
};
export default function VisualMission({ cases, cause, protection, kind }: { cases: Record<Mode, Example>; cause: string; protection: string; kind: string }) {
  const complete = useProgress(s => s.complete);
  const [mode, setMode] = useState<Mode>('normal');
  const [defense, setDefense] = useState(false);
  const [index, setIndex] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [run, setRun] = useState(0);
  const actual = mode === 'normal' ? 'normal' : defense ? 'defended' : 'problem';
  const events = simulate(cases[actual], kind === 'authorization' && actual === 'defended');
  const event = events[index];
  const done = index >= events.length;
  const color = actual === 'problem' ? '#fb7185' : actual === 'defended' ? '#4ade80' : '#38bdf8';
  function reset() { setIndex(-1); setPlaying(false); }
  return <Stack spacing={2} sx={{minWidth:0, '& button': {minHeight:44}, overflowWrap:'anywhere'}}>
    <Paper sx={{p:{xs:1,sm:2},minWidth:0}}>
      <Network status={event?.stage === 'check' ? 'サーバーで判定中' : done ? '応答完了' : '通信シミュレーション'}>
        {event?.stage === 'check' && <circle cx="180" cy="130" r="38" fill="none" stroke={color} strokeWidth="3" />}
        {playing && event && <Packet key={run + ':' + index} from={routes[event.stage][0]} to={routes[event.stage][1]} color={color} onComplete={() => {setIndex(i => i+1); if(index+1 >= events.length) setPlaying(false);}} />}
      </Network>
      {kind==='brute' && index>=1 && <Stack direction="row" flexWrap="wrap" gap={2}><Typography>試行: {actual==='normal'?1:100}</Typography><Typography>照合: {actual==='normal'?1:actual==='defended'?5:100}</Typography><Typography>制限: {actual==='defended'?95:0}</Typography></Stack>}
      {kind==='sql' && index>=1 && <Stack direction="row" flexWrap="wrap" gap={1}><Paper variant="outlined" sx={{p:1}}>SQL命令 {actual==='problem'?'＋入力（混在）':'title = ?'}</Paper>{actual!=='problem'&&<Paper variant="outlined" sx={{p:1}}>入力値（分離）</Paper>}</Stack>}
      <Typography variant="caption">青：正常 / 赤：問題 / 緑：対策済み（架空通信）</Typography>
    </Paper>
    <Paper sx={{p:2}}><Stack spacing={1}>
      <Typography variant="h6">ミッション操作</Typography>
      <Stack direction="row" flexWrap="wrap" gap={1}>
        <Button variant={mode==='normal'?'contained':'outlined'} onClick={()=>{setMode('normal');reset();}}>正常通信</Button>
        <Button variant={mode!=='normal'?'contained':'outlined'} onClick={()=>{setMode('problem');reset();}}>問題を再現</Button>
        <Button variant={defense?'contained':'outlined'} onClick={()=>{setDefense(v=>!v);reset();}}>{kind==='authentication'?'パスワード照合':kind==='authorization'?'権限確認':kind==='brute'?'回数制限':kind==='sql'?'パラメータ化':'所有者確認'} {defense?'ON':'OFF'}</Button>
      </Stack>
      <Stack direction="row" flexWrap="wrap" gap={1}>
        <Button variant="contained" onClick={()=>{setRun(v=>v+1);setIndex(0);setPlaying(true);}}>実行 / 再実行</Button>
        <Button disabled={!playing} onClick={()=>setPlaying(false)}>停止</Button>
        <Button disabled={playing||done||index<0} onClick={()=>setPlaying(true)}>再開</Button>
        <Button disabled={playing||done} onClick={()=>setIndex(i=>i+1)}>1ステップ</Button>
      </Stack>
    </Stack></Paper>
    <Paper sx={{p:2,overflowWrap:'anywhere'}}><Typography variant="h6">通信ログ</Typography>
      {events.slice(0,Math.min(index+1,events.length)).map((e,i)=><Typography key={i} variant="body2" sx={{fontFamily:'monospace',mt:1}}>{i+1}. {e.stage}: {e.text}</Typography>)}
    </Paper>
    {done && actual==='defended' && <Button variant="contained" onClick={()=>complete(kind)}>ミッション達成を記録</Button>}
    {done && <Alert severity={actual==='problem'?'warning':'success'}>{cases[actual].detail}</Alert>}
    <Paper sx={{p:2}}><Typography>{cause}</Typography><Typography sx={{mt:1}}>{protection}</Typography></Paper>
  </Stack>;
}
