import { motion, useReducedMotion } from 'motion/react';
import type { Mode, Stage } from '../engine';

export default function AuthorizationScene({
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
        <rect x="210" y="20" width="270" height="230" rx="12" fill="#15263c" stroke="#64748b" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect
              x="230"
              y={35 + i * 70}
              width="230"
              height="60"
              rx="6"
              fill={i === 0 ? '#51283b' : '#203d53'}
            />
            <text x="345" y={70 + i * 70}>
              {['3F 管理者レポート', '2F 本人レポート', '1F 公開エリア'][i]}
            </text>
          </g>
        ))}
        <rect x="30" y="110" width="130" height="90" rx="10" fill="#24445e" />
        <text x="95" y="140">
          alice
        </text>
        <text x="95" y="170">
          一般ユーザー
        </text>
        <motion.rect
          animate={{ y: done ? (mode === 'problem' ? 42 : mode === 'normal' ? 112 : 182) : 182 }}
          x="180"
          width="42"
          height="48"
          rx="5"
          fill={color}
          transition={{ duration: reduced ? 0 : 0.4 }}
        />
        <text x="100" y="235">
          {mode === 'problem' ? '権限確認なし' : '権限確認あり'}
        </text>
        <text x="260" y="280">
          {done
            ? mode === 'defended'
              ? '403：管理者階への移動を拒否'
              : mode === 'problem'
                ? '200：管理者階へ不正アクセス'
                : '200：本人レポート'
            : 'ログイン済みでも権限は別'}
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
