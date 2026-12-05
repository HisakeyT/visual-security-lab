import { useProgress } from './progress';
import { useState } from 'react';
import { Button, Paper, Stack, Typography } from '@mui/material';
import Network from './graphics/Network';
import Packet from './graphics/Packet';
export default function WebMission() {
  const complete = useProgress(s => s.complete);
  const [missing,setMissing]=useState(false);
  const [stage,setStage]=useState(0);
  const [run,setRun]=useState(0);
  return <Paper sx={{p:2}}><Stack spacing={2}>
    <Network status={stage===3?(missing?'404 Not Found':'200 OK'):stage===1?'要求を送信':stage===2?'応答を返却':'待機中'}>
      {stage===1&&<Packet key={run+':1'} from={[55,145]} to={[180,180]} color="#38bdf8" onComplete={()=>setStage(2)}/>}
      {stage===2&&<Packet key={run+':2'} from={[180,180]} to={[55,145]} color="#38bdf8" onComplete={()=>setStage(3)}/>}
    </Network>
    <Stack direction="row" flexWrap="wrap" gap={1}>
      <Button variant={!missing?'contained':'outlined'} onClick={()=>{setMissing(false);setStage(0);}}>公開ページ</Button>
      <Button variant={missing?'contained':'outlined'} onClick={()=>{setMissing(true);setStage(0);}}>存在しないページ</Button>
      <Button onClick={()=>{setRun(v=>v+1);setStage(1);}}>通信開始</Button>
    </Stack>
    {stage>0&&<Typography>GET {missing?'/missing':'/public'}</Typography>}
    {stage===3&&<Button onClick={()=>complete('web')}>学習完了を記録</Button>}
    {stage===3&&<Typography>{missing?'404：ページがない（攻撃ではありません）':'200：取得成功'}</Typography>}
  </Stack></Paper>;
}
