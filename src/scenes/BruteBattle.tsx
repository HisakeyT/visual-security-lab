import { type ReactNode } from 'react';
import { Text } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { useReducedMotion } from 'motion/react';
import SceneCanvas from '../graphics/SceneCanvas';
import AttackStream from '../graphics/AttackStream';
import type { Mode, Stage } from '../engine';

export default function BruteBattle({
  mode,
  stage,
  playing,
  status,
  fallback,
}: {
  mode: Mode;
  stage?: Stage;
  playing: boolean;
  status: string;
  fallback: ReactNode;
}) {
  const reduced = useReducedMotion();
  const defended = mode === 'defended';
  const color = mode === 'normal' ? '#38bdf8' : '#ff365d';
  const active = playing && !reduced && stage === 'request';
  return (
    <SceneCanvas status={status} fallback={fallback}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#101b30" metalness={0.5} roughness={0.65} />
      </mesh>
      <gridHelper args={[30, 30, '#284c66', '#172d45']} position={[0, 0.02, 0]} />
      <group position={[2, 0, 0]}>
        <mesh position={[0, 0.2, 0]} castShadow>
          <boxGeometry args={[3.8, 0.4, 4]} />
          <meshStandardMaterial color="#253c57" metalness={0.7} />
        </mesh>
        {[-1, 0, 1].map((z) => (
          <group key={z} position={[0, 0.4, z]}>
            <mesh position={[0, 1.5, 0]} castShadow>
              <boxGeometry args={[1.7, 3, 0.8]} />
              <meshStandardMaterial color="#24364f" metalness={0.8} roughness={0.3} />
            </mesh>
            {Array.from({ length: 8 }, (_, i) => (
              <mesh key={i} position={[-0.86, 0.35 + i * 0.3, 0]}>
                <boxGeometry args={[0.025, 0.09, 0.58]} />
                <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={2} />
              </mesh>
            ))}
          </group>
        ))}
        <Text position={[0, 4, 0]} fontSize={0.28} color="#7dd3fc">
          AUTH SERVER
        </Text>
      </group>
      {(mode === 'normal' ? [0] : [-2, -1, 0, 1, 2]).map((z) => (
        <group key={z} position={[-5, 0, z]}>
          <mesh position={[0, 0.4, 0]} castShadow>
            <boxGeometry args={[0.85, 0.8, 0.7]} />
            <meshStandardMaterial color="#26334a" metalness={0.7} />
          </mesh>
          <mesh position={[0, 0.85, 0]}>
            <boxGeometry args={[0.65, 0.08, 0.5]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
          </mesh>
        </group>
      ))}
      <Text position={[-5, 1.5, 0]} fontSize={0.24} color={color}>
        {mode === 'normal' ? 'CLIENT' : 'LOGIN ATTEMPTS'}
      </Text>
      {defended && (
        <group position={[-1.8, 1.2, 0]}>
          <mesh>
            <boxGeometry args={[0.12, 2.4, 5]} />
            <meshStandardMaterial
              color="#34d399"
              emissive="#34d399"
              emissiveIntensity={0.8}
              transparent
              opacity={0.23}
              depthWrite={false}
            />
          </mesh>
          {[-2.5, 2.5].map((z) => (
            <mesh key={z} position={[0, 0, z]}>
              <boxGeometry args={[0.18, 2.5, 0.18]} />
              <meshStandardMaterial color="#34d399" emissive="#34d399" emissiveIntensity={3} />
            </mesh>
          ))}
          <Text position={[0, 1.6, 0]} fontSize={0.23} color="#6ee7b7">
            RATE LIMIT
          </Text>
        </group>
      )}
      {stage === 'request' && (
        <AttackStream
          count={mode === 'normal' ? 1 : 100}
          blocked={defended}
          active={active}
          color={color}
        />
      )}
      {stage === 'check' && (
        <mesh position={[defended ? -1.8 : 2, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.5, 1.65, 48]} />
          <meshBasicMaterial color={defended ? '#34d399' : color} />
        </mesh>
      )}
      <EffectComposer>
        <Bloom intensity={0.8} luminanceThreshold={0.7} mipmapBlur />
      </EffectComposer>
    </SceneCanvas>
  );
}
