import { motion, useReducedMotion } from 'motion/react';
import type { Mode, Stage } from '../engine';

export default function AuthenticationScene({
  mode,
  stage,
  done,
  status,
}: {
  mode: Mode;
  stage?: Stage;
  done: boolean;
  status: string;
}) {
  const reduced = useReducedMotion();
  const color = mode === 'problem' ? '#fb7185' : mode === 'defended' ? '#4ade80' : '#38bdf8';
  return (
    <svg
      role="img"
      aria-label={status}
      viewBox="0 0 520 300"
      style={{ width: '100%', display: 'block', background: '#091426', borderRadius: 12 }}
    >
      <g fill="#e2e8f0" fontSize="13" textAnchor="middle">
        <rect x="30" y="65" width="150" height="145" rx="12" fill="#203a55" stroke="#38bdf8" />
        <circle cx="105" cy="100" r="18" fill="#7dd3fc" />
        <text x="105" y="145">
          alice のID
        </text>
        <text x="105" y="180">
          {mode === 'normal' ? '正しいパスワード' : '誤ったパスワード'}
        </text>
        <path d="M180 135 H230" stroke={color} strokeWidth="4" />
        <rect
          x="230"
          y="35"
          width="115"
          height="190"
          rx="12"
          fill="#29394e"
          stroke={color}
          strokeWidth="3"
        />
        <text x="287" y="70">
          本人確認
        </text>
        <rect
          x="250"
          y="95"
          width="75"
          height="100"
          fill={done && mode !== 'defended' ? '#14532d' : '#101827'}
          stroke={color}
        />
        <text x="287" y="150">
          {done ? (mode === 'defended' ? '拒否' : '通過') : '照合'}
        </text>
        <rect x="375" y="90" width="115" height="90" rx="10" fill="#23364e" />
        <text x="432" y="120">
          セッション
        </text>
        <text x="432" y="150">
          {done && mode !== 'defended' ? '発行' : '未発行'}
        </text>
        <text x="260" y="270">
          {done
            ? mode === 'problem'
              ? '照合省略：誤って発行'
              : mode === 'defended'
                ? '401：本人確認失敗'
                : '200：本人確認成功'
            : 'IDとパスワードを確認'}
        </text>
        {stage && !done && (
          <motion.circle
            key={stage}
            cx="260"
            cy="15"
            r="5"
            fill={color}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: reduced ? 0 : 0.8 }}
          />
        )}
      </g>
    </svg>
  );
}
