import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Stack, Typography } from '@mui/material';
import { useReducedMotion } from 'motion/react';
import type { Group } from 'three';
import type { Mode, Stage } from '../engine';
import SceneCanvas from '../graphics/SceneCanvas';
import type { ReactNode } from 'react';

type Props = {
  kind: string;
  mode: Mode;
  stage?: Stage;
  done: boolean;
  playing: boolean;
  status: string;
  fallback: ReactNode;
  result: string;
};

function Moving({
  target,
  children,
  playing,
}: {
  target: [number, number, number];
  children: ReactNode;
  playing: boolean;
}) {
  const ref = useRef<Group>(null);
  const reduced = useReducedMotion();
  useFrame((_, dt) => {
    if (!ref.current) return;
    const p = ref.current.position;
    const t = reduced || !playing ? 1 : 1 - Math.exp(-dt * 7);
    p.set(p.x + (target[0] - p.x) * t, p.y + (target[1] - p.y) * t, p.z + (target[2] - p.z) * t);
  });
  return <group ref={ref}>{children}</group>;
}

function Block({
  position,
  size,
  color = '#29435c',
}: {
  position: [number, number, number];
  size: [number, number, number];
  color?: string;
}) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} metalness={0.45} roughness={0.38} />
    </mesh>
  );
}

export default function FacilityScene({
  kind,
  mode,
  stage,
  done,
  playing,
  status,
  fallback,
  result,
}: Props) {
  const color = mode === 'problem' ? '#fb7185' : mode === 'defended' ? '#4ade80' : '#38bdf8';
  const resolved = done || stage === 'response';
  const allowed = resolved && mode !== 'defended';
  const target = mode === 'normal' ? 0 : 1;
  return (
    <div>
      <SceneCanvas status={status} fallback={fallback}>
        <Block position={[0, -0.25, 0]} size={[10, 0.5, 7]} color="#14273c" />
        <gridHelper args={[10, 20, '#36536b', '#20354b']} position={[0, 0.02, 0]} />
        {kind === 'idor' ? (
          <>
            <Block position={[-3, 0.6, 1]} size={[1.3, 1.2, 1.2]} />
            <Block position={[-0.8, 0.7, 1]} size={[1, 1.4, 1]} />
            {[0, 1].map((i) => (
              <group key={i} position={[1 + i * 2.7, 0, -0.7]}>
                <Block
                  position={[0, 1, 0]}
                  size={[1.8, 2, 2]}
                  color={i === target ? '#36536e' : '#24374b'}
                />
                <Moving
                  target={[
                    allowed && i === target ? 1.2 : 0.96,
                    1,
                    allowed && i === target ? 1.1 : 0,
                  ]}
                  playing={playing}
                >
                  <Block
                    position={[0, 0, 0]}
                    size={[0.16, 1.75, 1.75]}
                    color={i === target ? color : '#64748b'}
                  />
                  <mesh position={[0.12, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                    <torusGeometry args={[0.28, 0.045, 8, 24]} />
                    <meshStandardMaterial color="#cbd5e1" />
                  </mesh>
                </Moving>
              </group>
            ))}
            <Moving
              target={
                stage === 'request'
                  ? [-2, 0.4, 1]
                  : stage === 'database' || stage === 'databaseResponse'
                    ? [1 + target * 2.7, 0.4, -0.7]
                    : [-0.8, 0.4, 1]
              }
              playing={playing}
            >
              <Block position={[0, 0, 0]} size={[0.4, 0.15, 0.6]} color={color} />
            </Moving>
          </>
        ) : kind === 'authentication' ? (
          <>
            <Block position={[-3, 0.6, 0]} size={[1.4, 1.2, 1.4]} />
            {[-1.2, 1.2].map((z) => (
              <Block key={z} position={[0, 1.4, z]} size={[0.5, 2.8, 0.45]} />
            ))}
            <Block position={[0, 2.8, 0]} size={[0.6, 0.4, 2.8]} color={color} />
            <Moving target={[0, allowed ? 3.6 : 1.25, 0]} playing={playing}>
              <Block position={[0, 0, 0]} size={[0.18, 2.4, 2]} color={color} />
            </Moving>
            <Moving
              target={[allowed ? 2 : stage === 'request' ? -1.5 : -0.7, 0.7, 0]}
              playing={playing}
            >
              <Block position={[0, 0, 0]} size={[0.65, 0.12, 0.9]} color="#fbbf24" />
            </Moving>
            <Block position={[3, 0.45, 0]} size={[1.6, 0.9, 1.6]} />
          </>
        ) : (
          <>
            {[0, 1, 2].map((i) => (
              <group key={i} position={[1, i * 1.4, 0]}>
                <Block
                  position={[0, 0.1, 0]}
                  size={[4, 0.2, 3.4]}
                  color={i === 2 ? '#71354b' : '#29435c'}
                />
              </group>
            ))}
            <Block position={[-2, 1.8, -0.8]} size={[0.12, 3.6, 0.12]} />
            <Moving
              target={[-2, allowed ? (mode === 'problem' ? 3 : 1.75) : 0.5, 0]}
              playing={playing}
            >
              <Block position={[0, 0, 0]} size={[1, 0.85, 1.1]} color={color} />
            </Moving>
          </>
        )}
      </SceneCanvas>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={1}
        sx={{ maxWidth: 800, mx: 'auto', mt: 1 }}
      >
        {(kind === 'idor'
          ? [
              '利用者：alice（ID 1）',
              `サーバー：${mode === 'problem' ? '所有者確認なし' : '所有者確認'}`,
              '金庫：左 ID 1 alice / 右 ID 2 bob',
            ]
          : kind === 'authentication'
            ? [
                `入力：${mode === 'normal' ? '正しい' : '誤った'}パスワード`,
                `ゲート：${mode === 'problem' ? '照合省略' : '本人確認'}`,
                `セッション：${allowed ? '発行' : '未発行'}`,
              ]
            : [
                '利用者：alice（一般ユーザー）',
                `判定：${mode === 'problem' ? '権限確認なし' : '権限確認あり'}`,
                `到達先：${allowed ? (mode === 'problem' ? '3F 管理者' : '2F 本人') : '1F 公開'}`,
              ]
        ).map((label) => (
          <Box key={label} sx={{ flex: 1, px: 1.5, py: 1, bgcolor: '#101b2e', borderRadius: 1 }}>
            <Typography sx={{ fontSize: '0.95rem', lineHeight: 1.4 }}>{label}</Typography>
          </Box>
        ))}
      </Stack>
      <Typography
        aria-live="polite"
        sx={{ textAlign: 'center', p: 1, color, fontSize: '1rem', fontWeight: 600 }}
      >
        {resolved ? result : status}
      </Typography>
    </div>
  );
}
