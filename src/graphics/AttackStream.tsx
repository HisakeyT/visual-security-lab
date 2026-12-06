import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Object3D, type InstancedMesh } from 'three';

export default function AttackStream({
  count,
  blocked,
  active,
  color,
}: {
  count: number;
  blocked: boolean;
  active: boolean;
  color: string;
}) {
  const mesh = useRef<InstancedMesh>(null);
  const time = useRef(0);
  const dummy = useRef(new Object3D());
  useFrame((_, delta) => {
    if (!mesh.current) return;
    if (active) time.current += Math.min(delta, 0.05);
    for (let i = 0; i < count; i++) {
      const p = (time.current * 0.7 + i / count) % 1;
      const lane = (i % 5) - 2;
      const end = blocked && i >= 5 ? -1.8 : 2;
      dummy.current.position.set(
        -5 + (end + 5) * p,
        0.65 + Math.sin(p * Math.PI) * 0.45,
        lane * (1 - p) * 0.9,
      );
      dummy.current.scale.set(0.25, 0.08, 0.08);
      dummy.current.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.current.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
      <sphereGeometry args={[1, 8, 6]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
    </instancedMesh>
  );
}
