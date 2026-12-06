import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Object3D, type InstancedMesh } from 'three';

export default function AttackStream({
  count,
  active,
  color,
  from,
  to,
}: {
  count: number;
  active: boolean;
  color: string;
  from: [number, number, number];
  to: [number, number, number];
}) {
  const mesh = useRef<InstancedMesh>(null);
  const time = useRef(0);
  const dummy = useRef(new Object3D());
  const visibleCount = Math.min(count, 5);
  useFrame((_, delta) => {
    if (!mesh.current) return;
    if (active) time.current += Math.min(delta, 0.05);
    for (let i = 0; i < visibleCount; i++) {
      const p = (time.current * 0.9 + i / visibleCount) % 1;
      const lane = (i % 5) - 2;
      dummy.current.position.set(
        from[0] + (to[0] - from[0]) * p,
        from[1] + (to[1] - from[1]) * p + Math.sin(p * Math.PI) * 0.45,
        from[2] + (to[2] - from[2]) * p + lane * (1 - p) * 0.45,
      );
      dummy.current.scale.set(0.12, 0.12, 0.12);
      dummy.current.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.current.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, visibleCount]} frustumCulled={false}>
      <sphereGeometry args={[1, 8, 6]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
    </instancedMesh>
  );
}
