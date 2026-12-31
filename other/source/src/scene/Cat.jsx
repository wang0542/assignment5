import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Interactive } from './Interactive.jsx';

/* 房间里的蓝灰色猫：用基础几何体搭出来，不依赖外部模型。
   Cat = 坐姿（可点，关于我）；SleepingCat = 蜷着睡；StretchingCat = 伸懒腰。 */
const FUR = '#8794a1';
const FUR_LIGHT = '#aab5bf';
const FUR_DARK = '#6f7c89';
const PINK = '#d9a4a4';
const EYE = '#d9b444';

function Fur({ color = FUR, ...props }) {
  return <meshStandardMaterial color={color} roughness={0.96} metalness={0} {...props} />;
}

export function Cat(props) {
  // 尾巴：一条从背后弯出去的曲线
  const tailCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.1, -0.11),
        new THREE.Vector3(0.02, 0.1, -0.2),
        new THREE.Vector3(0.08, 0.16, -0.27),
        new THREE.Vector3(0.13, 0.26, -0.25),
        new THREE.Vector3(0.12, 0.31, -0.19),
      ]),
    [],
  );

  return (
    <Interactive id="about" hintAt={[0, 0.54, 0]} hitbox={{ size: [0.3, 0.42, 0.34], position: [0, 0.21, 0] }} {...props}>
      <group>
        {/* 身体 */}
        <mesh castShadow position={[0, 0.14, -0.02]} scale={[0.95, 1.02, 0.8]}>
          <sphereGeometry args={[0.132, 24, 18]} />
          <Fur />
        </mesh>
        {/* 胸前的浅色毛 */}
        <mesh castShadow position={[0, 0.17, 0.085]} scale={[0.78, 1.02, 0.55]}>
          <sphereGeometry args={[0.095, 20, 16]} />
          <Fur color={FUR_LIGHT} />
        </mesh>

        {/* 头 */}
        <mesh castShadow position={[0, 0.29, 0.075]} scale={[1.12, 0.98, 0.95]}>
          <sphereGeometry args={[0.118, 24, 20]} />
          <Fur />
        </mesh>
        {/* 圆脸颊 */}
        {[-1, 1].map((s) => (
          <mesh key={s} castShadow position={[s * 0.07, 0.272, 0.148]} scale={[0.92, 0.82, 0.72]}>
            <sphereGeometry args={[0.055, 18, 14]} />
            <Fur />
          </mesh>
        ))}
        {/* 耳朵 */}
        {[-1, 1].map((s) => (
          <group key={s} position={[s * 0.078, 0.385, 0.055]} rotation={[0, 0, -s * 0.22]}>
            <mesh castShadow>
              <coneGeometry args={[0.038, 0.068, 5]} />
              <Fur color={FUR_DARK} />
            </mesh>
            <mesh position={[0, -0.004, 0.01]}>
              <coneGeometry args={[0.022, 0.044, 5]} />
              <Fur color={PINK} />
            </mesh>
          </group>
        ))}

        {/* 眼睛：黄绿色虹膜 + 黑瞳 + 高光 */}
        {[-1, 1].map((s) => (
          <group key={s} position={[s * 0.046, 0.3, 0.179]}>
            <mesh>
              <sphereGeometry args={[0.026, 16, 12]} />
              <Fur color={EYE} roughness={0.35} />
            </mesh>
            <mesh position={[0, 0, 0.02]}>
              <sphereGeometry args={[0.011, 12, 10]} />
              <Fur color="#1a1a1a" roughness={0.2} />
            </mesh>
            <mesh position={[-0.007, 0.008, 0.029]}>
              <sphereGeometry args={[0.004, 8, 8]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
        ))}
        {/* 鼻子和嘴 */}
        <mesh position={[0, 0.264, 0.196]}>
          <sphereGeometry args={[0.013, 10, 8]} />
          <Fur color={PINK} />
        </mesh>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.02, 0.248, 0.183]} scale={[1, 0.7, 0.6]}>
            <sphereGeometry args={[0.024, 12, 10]} />
            <Fur color={FUR_LIGHT} />
          </mesh>
        ))}

        {/* 前爪 */}
        {[-1, 1].map((s) => (
          <mesh key={s} castShadow position={[s * 0.062, 0.04, 0.078]} scale={[1, 0.68, 1.25]}>
            <sphereGeometry args={[0.04, 16, 12]} />
            <Fur color={FUR_LIGHT} />
          </mesh>
        ))}
        {/* 尾巴 */}
        <mesh castShadow>
          <tubeGeometry args={[tailCurve, 22, 0.026, 8, false]} />
          <Fur color={FUR_DARK} />
        </mesh>
      </group>
    </Interactive>
  );
}

/* 姿势二：蜷成一团睡觉，身体会轻轻起伏。纯装饰，不占点击入口。 */
export function SleepingCat(props) {
  const bodyRef = useRef();
  useFrame(({ clock }) => {
    if (bodyRef.current) bodyRef.current.scale.y = 0.66 + Math.sin(clock.elapsedTime * 1.5) * 0.018;
  });

  const tailCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.15, 0.065, -0.11),
        new THREE.Vector3(0.23, 0.05, -0.01),
        new THREE.Vector3(0.2, 0.04, 0.1),
        new THREE.Vector3(0.12, 0.035, 0.15),
      ]),
    [],
  );

  return (
    <group {...props}>
      {/* 圆滚滚的身体 */}
      <mesh ref={bodyRef} castShadow position={[0, 0.1, 0]} scale={[1.2, 0.66, 1]}>
        <sphereGeometry args={[0.14, 24, 18]} />
        <Fur />
      </mesh>
      {/* 侧放的头 */}
      <mesh castShadow position={[-0.13, 0.085, 0.1]} rotation={[0, -0.2, 0]} scale={[1, 0.82, 0.92]}>
        <sphereGeometry args={[0.105, 24, 20]} />
        <Fur />
      </mesh>
      {/* 贴着的耳朵 */}
      {[-1, 1].map((s) => (
        <mesh key={s} castShadow position={[-0.13 + s * 0.06, 0.157, 0.072]} rotation={[0.45, 0, -s * 0.3]}>
          <coneGeometry args={[0.032, 0.055, 5]} />
          <Fur color={FUR_DARK} />
        </mesh>
      ))}
      {/* 闭着的眼睛（两条细线） */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[-0.13 + s * 0.038, 0.093, 0.189]} rotation={[0, 0, s * 0.14]} scale={[1.3, 0.22, 0.5]}>
          <sphereGeometry args={[0.018, 10, 8]} />
          <Fur color="#2b2b2b" />
        </mesh>
      ))}
      <mesh position={[-0.13, 0.061, 0.197]}>
        <sphereGeometry args={[0.012, 10, 8]} />
        <Fur color={PINK} />
      </mesh>
      {/* 抱在前面的小爪子 */}
      {[-1, 1].map((s) => (
        <mesh key={s} castShadow position={[-0.13 + s * 0.058, 0.031, 0.19]} scale={[1, 0.6, 1.2]}>
          <sphereGeometry args={[0.037, 16, 12]} />
          <Fur color={FUR_LIGHT} />
        </mesh>
      ))}
      {/* 绕在身前的尾巴 */}
      <mesh castShadow>
        <tubeGeometry args={[tailCurve, 20, 0.025, 8, false]} />
        <Fur color={FUR_DARK} />
      </mesh>
    </group>
  );
}

/* 姿势三：伸懒腰，屁股翘起、前爪向前铺开。纯装饰。 */
export function StretchingCat(props) {
  const tailCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.27, -0.24),
        new THREE.Vector3(0, 0.37, -0.31),
        new THREE.Vector3(0.03, 0.44, -0.39),
        new THREE.Vector3(0.09, 0.43, -0.44),
      ]),
    [],
  );

  return (
    <group {...props}>
      {/* 前低后高的身体 */}
      <mesh castShadow position={[0, 0.18, -0.06]} rotation={[0.3, 0, 0]} scale={[0.82, 0.8, 1.15]}>
        <sphereGeometry args={[0.13, 24, 18]} />
        <Fur />
      </mesh>
      {/* 翘起的屁股 */}
      <mesh castShadow position={[0, 0.26, -0.19]} scale={[0.92, 1, 0.9]}>
        <sphereGeometry args={[0.115, 20, 16]} />
        <Fur />
      </mesh>
      {/* 蹲着的后腿 */}
      {[-1, 1].map((s) => (
        <mesh key={s} castShadow position={[s * 0.075, 0.085, -0.17]} scale={[1, 0.9, 1.1]}>
          <sphereGeometry args={[0.06, 16, 12]} />
          <Fur color={FUR_LIGHT} />
        </mesh>
      ))}
      {/* 低垂的头 */}
      <mesh castShadow position={[0, 0.105, 0.19]} scale={[1, 0.85, 1]}>
        <sphereGeometry args={[0.095, 24, 20]} />
        <Fur />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} castShadow position={[s * 0.06, 0.175, 0.155]} rotation={[0.5, 0, -s * 0.25]}>
          <coneGeometry args={[0.03, 0.055, 5]} />
          <Fur color={FUR_DARK} />
        </mesh>
      ))}
      {/* 眯着的眼睛 */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.037, 0.115, 0.278]} rotation={[0, 0, s * 0.16]} scale={[1.3, 0.22, 0.5]}>
          <sphereGeometry args={[0.016, 10, 8]} />
          <Fur color="#2b2b2b" />
        </mesh>
      ))}
      <mesh position={[0, 0.082, 0.285]}>
        <sphereGeometry args={[0.011, 10, 8]} />
        <Fur color={PINK} />
      </mesh>
      {/* 向前伸出的两只前爪 */}
      {[-1, 1].map((s) => (
        <mesh key={s} castShadow position={[s * 0.055, 0.035, 0.32]} scale={[0.72, 0.55, 1.8]}>
          <sphereGeometry args={[0.04, 16, 12]} />
          <Fur color={FUR_LIGHT} />
        </mesh>
      ))}
      {/* 高高翘起的尾巴 */}
      <mesh castShadow>
        <tubeGeometry args={[tailCurve, 18, 0.024, 8, false]} />
        <Fur color={FUR_DARK} />
      </mesh>
    </group>
  );
}
