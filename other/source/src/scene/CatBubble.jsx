import { useRef, useState } from 'react';
import { Billboard } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import config from '../portfolio.config.js';
import { usePortfolio } from '../state.jsx';
import { FONT, roundRect, useCanvasTexture } from './textures.js';

/* 地上的对话气泡：刚进房间时出现，点一下给提示，再点揭晓答案。
   选中任意板块后自动隐藏，跟其他物体的提示点逻辑一致。 */
const LINES = [
  { text: '猜猜我是哪一只？', hint: '点我揭晓' },
  { text: '提示：只有我睁着眼看你', hint: '再点一次看答案' },
  { text: '答案：坐着的那只就是我！', hint: '点它看关于我' },
];

function useBubbleTexture({ text, hint }) {
  return useCanvasTexture(
    760,
    240,
    (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const top = 12;
      const bottom = h - 54;
      ctx.fillStyle = '#fffdf9';
      ctx.strokeStyle = config.accent;
      ctx.lineWidth = 6;

      // 气泡的小尖角（先画，主体会盖住它的上边）
      ctx.beginPath();
      ctx.moveTo(w / 2 - 30, bottom - 6);
      ctx.lineTo(w / 2, h - 10);
      ctx.lineTo(w / 2 + 30, bottom - 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 主体
      roundRect(ctx, 12, top, w - 24, bottom - top, 36);
      ctx.fill();
      ctx.stroke();

      // 主文字
      ctx.fillStyle = '#1b1d24';
      ctx.font = `600 44px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, w / 2, top + (bottom - top) / 2 - 8);

      // 下方小提示
      ctx.fillStyle = config.accent;
      ctx.font = `500 24px ${FONT}`;
      ctx.fillText(hint, w / 2, bottom - 22);
    },
    [text, hint],
  );
}

export function CatBubble(props) {
  const { selected } = usePortfolio();
  const [step, setStep] = useState(0);
  const [hover, setHover] = useState(false);
  const group = useRef(null);
  const texture = useBubbleTexture(LINES[step]);
  const baseY = props.position?.[1] ?? 0.3;

  useFrame((state, dt) => {
    if (!group.current) return;
    const target = hover ? 1.08 : 1;
    const k = 1 - Math.exp(-12 * dt);
    group.current.scale.x += (target - group.current.scale.x) * k;
    group.current.scale.y += (target - group.current.scale.y) * k;
    group.current.scale.z += (target - group.current.scale.z) * k;
    // 轻轻上下浮动，吸引注意
    group.current.position.y = baseY + Math.sin(state.clock.elapsedTime * 1.6) * 0.014;
  });

  if (selected) return null;

  return (
    <group ref={group} {...props}>
      <Billboard>
        <mesh
          onClick={(e) => {
            e.stopPropagation();
            setStep((s) => (s + 1) % LINES.length);
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHover(true);
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            setHover(false);
            document.body.style.cursor = '';
          }}
        >
          <planeGeometry args={[0.92, 0.29]} />
          <meshBasicMaterial map={texture} transparent toneMapped={false} depthWrite={false} />
        </mesh>
      </Billboard>
    </group>
  );
}
