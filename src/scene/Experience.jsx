import { useProgress } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { OVERVIEW } from '../sections.js';
import { usePortfolio } from '../state.jsx';
import { CameraRig } from './CameraRig.jsx';
import { Room } from './Room.jsx';

/** Shown over the canvas until room.glb and its textures are in. */
function RoomLoader() {
  const { active, progress } = useProgress();
  if (!active) return null;
  return <div className="loader">正在布置房间… {Math.round(progress)}%</div>;
}

export function Experience() {
  const { setSelected } = usePortfolio();
  return (
    <>
      <Canvas
        className="scene"
        dpr={[1, 2]}
        camera={{ position: OVERVIEW.position, fov: 40, near: 0.05, far: 60 }}
        onPointerMissed={() => setSelected(null)}
        aria-label="可交互的 3D 房间。可以用页面底部的按钮打开各个板块。"
      >
        <color attach="background" args={['#1b1d24']} />
        <fog attach="fog" args={['#1b1d24', 10, 22]} />
        <Suspense fallback={null}>
          <Room />
        </Suspense>
        <CameraRig />
      </Canvas>
      <RoomLoader />
    </>
  );
}
