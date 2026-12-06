import { Component, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { Box } from '@mui/material';

class SceneBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default function SceneCanvas({
  children,
  fallback,
  status,
}: {
  children: ReactNode;
  fallback: ReactNode;
  status: string;
}) {
  return (
    <SceneBoundary fallback={fallback}>
      <Box
        role="img"
        aria-label={status}
        sx={{ height: { xs: 250, sm: 360 }, maxWidth: 800, mx: 'auto', bgcolor: '#070d1b' }}
      >
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ position: [8, 7, 10], fov: 38 }}
          fallback={fallback}
        >
          <color attach="background" args={['#070d1b']} />
          <fog attach="fog" args={['#070d1b', 18, 38]} />
          <ambientLight intensity={0.65} />
          <directionalLight position={[5, 9, 4]} intensity={2.4} castShadow />
          <pointLight position={[-5, 3, -3]} color="#38bdf8" intensity={35} />
          {children}
        </Canvas>
      </Box>
    </SceneBoundary>
  );
}
