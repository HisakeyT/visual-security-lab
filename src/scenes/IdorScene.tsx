import { motion, useReducedMotion } from 'motion/react';
import type { Mode, Stage } from '../engine';

export default function IdorScene({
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
        <rect x="20" y="75" width="105" height="130" rx="12" fill="#18324c" stroke="#38bdf8" />
        <text x="72" y="105">
          利用者 alice
        </text>
        <text x="72" y="140">
          {mode === 'normal' ? 'GET ID 1' : 'GET ID 2'}
        </text>
        <path d="M125 140 H195" stroke={color} strokeWidth="4" strokeDasharray="8 5" />
        <rect x="195" y="100" width="100" height="80" rx="8" fill="#23344b" stroke={color} />
        <text x="245" y="130">
          サーバー
        </text>
        <text x="245" y="155">
          {mode === 'problem' ? '照合なし' : '所有者確認'}
        </text>
        {[1, 2].map((id) => (
          <g key={id}>
            <rect
              x="345"
              y={id === 1 ? 35 : 155}
              width="145"
              height="100"
              rx="10"
              fill="#25344e"
              stroke={id === (mode === 'normal' ? 1 : 2) ? color : '#64748b'}
              strokeWidth="3"
            />
            <text x="417" y={id === 1 ? 65 : 185}>
              ID {id} / {id === 1 ? 'alice' : 'bob'}
            </text>
            <text x="417" y={id === 1 ? 105 : 225}>
              {done && id === (mode === 'normal' ? 1 : 2) && mode !== 'defended'
                ? '公開された情報'
                : '保管中'}
            </text>
          </g>
        ))}
        <path
          d={mode === 'normal' ? 'M295 140 L345 85' : 'M295 140 L345 205'}
          stroke={color}
          strokeWidth="3"
          fill="none"
        />
        <text x="255" y="270">
          {done
            ? mode === 'defended'
              ? '403：他人の情報は返さない'
              : mode === 'problem'
                ? '200：他人の情報が漏洩'
                : '200：本人の情報'
            : '要求先と所有者を比較'}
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
