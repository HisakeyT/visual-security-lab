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
  const databaseCount = mode === 'normal' ? 1 : defended ? 5 : 100;
  const routes: Partial<
    Record<
      Stage,
      { from: [number, number, number]; to: [number, number, number]; count: number; color: string }
    >
  > = {
    request: { from: [-4, 0.8, 0], to: [1, 0.8, 0], count: mode === 'normal' ? 1 : 100, color },
    database: {
      from: [1, 0.8, 0],
      to: [4.5, 0.8, 0],
      count: databaseCount,
      color: defended ? '#34d399' : color,
    },
    databaseResponse: {
      from: [4.5, 0.8, 0],
      to: [1, 0.8, 0],
      count: databaseCount,
      color: defended ? '#34d399' : color,
    },
    response: {
      from: [1, 0.8, 0],
      to: [-4, 0.8, 0],
      count: mode === 'normal' ? 1 : 100,
      color: defended ? '#34d399' : color,
    },
  };
  const route = stage && routes[stage];
  return (
    <SceneCanvas status={status} fallback={fallback}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#101b30" metalness={0.5} roughness={0.65} />
      </mesh>
      <gridHelper args={[30, 30, '#284c66', '#172d45']} position={[0, 0.02, 0]} />
      <mesh position={[-1.5, 0.08, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.035, 0.035, 5, 8]} />
        <meshStandardMaterial color="#486480" />
      </mesh>
      <mesh position={[2.75, 0.08, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.035, 0.035, 3.5, 8]} />
        <meshStandardMaterial color="#486480" />
      </mesh>
      <group position={[1, 0, 0]}>
        <mesh position={[0, 0.2, 0]} castShadow>
          <boxGeometry args={[3.8, 0.4, 4]} />
          <meshStandardMaterial color="#253c57" metalness={0.7} />
        </mesh>
        {[-1, 0, 1].map((z) => (
          <group key={z} position={[0, 0.4, z]}>
            <mesh position={[0, 1.5, 0]} castShadow>
              <boxGeometry args={[1.7, 3, 0.8]} />
              <meshStandardMaterial color="#416081" metalness={0.3} roughness={0.65} />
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
      <group position={[4.5, 0, 0]}>
        <mesh position={[0, 1.05, 0]} castShadow>
          <cylinderGeometry args={[0.8, 0.8, 2.1, 32]} />
          <meshStandardMaterial color="#20506a" metalness={0.65} roughness={0.35} />
        </mesh>
        {[0.35, 1.05, 1.75].map((y) => (
          <mesh key={y} position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.81, 0.035, 8, 32]} />
            <meshStandardMaterial color="#7dd3fc" emissive="#38bdf8" emissiveIntensity={1.4} />
          </mesh>
        ))}
        <Text position={[0, 2.65, 0]} fontSize={0.35} color="#7dd3fc">
          DB
        </Text>
      </group>
      {(mode === 'normal' ? [0] : [-2, -1, 0, 1, 2]).map((z) => (
        <group key={z} position={[-4, 0, z]}>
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
      <Text position={[-4, 1.5, 0]} fontSize={0.24} color={color}>
        BROWSER
      </Text>
      {defended && (
        <group position={[1, 1.2, 0]}>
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
      {route && (
        <AttackStream
          key={stage}
          count={route.count}
          from={route.from}
          to={route.to}
          active={playing && !reduced}
          color={route.color}
        />
      )}
      {stage === 'check' && (
        <mesh position={[1, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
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
