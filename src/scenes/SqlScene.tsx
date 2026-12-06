import { motion, useReducedMotion } from 'motion/react';
import type { Mode, Stage } from '../engine';

export default function SqlScene({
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
        {[80, 180].map((y) => (
          <g key={y}>
            <path d={`M35 ${y + 30} H255 l15 10 H50 Z`} fill="#39516a" />
            <path d={`M50 ${y + 40} H270 v10 H50 Z`} fill="#17283d" />
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} d={`M${55 + i * 25} ${y + 32} l12 8`} stroke="#7890a5" />
            ))}
          </g>
        ))}
        <path d="M265 85 l20 -14 h115 l-20 14 Z" fill="#47647e" />
        <path d="M380 85 l20 -14 v100 l-20 14 Z" fill="#15283d" />
        <rect x="25" y="45" width="180" height="70" rx="8" fill="#17466a" />
        <text x="115" y="72">
          SQL 命令
        </text>
        <text x="115" y="98">
          {mode === 'problem' ? '入力を連結' : 'title = ?'}
        </text>
        <rect x="25" y="145" width="180" height="70" rx="8" fill="#78551e" />
        <text x="115" y="172">
          入力データ
        </text>
        <text x="115" y="198">
          {mode === 'normal' ? '旅行' : '特殊な検索語'}
        </text>
        <path d="M205 80 L265 125 M205 180 L265 135" stroke={color} strokeWidth="4" />
        <rect x="265" y="85" width="115" height="100" rx="10" fill="#26364c" stroke={color} />
        <text x="322" y="115">
          DB処理
        </text>
        <text x="322" y="145">
          {mode === 'problem' ? '条件が変化' : '値として検索'}
        </text>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect
              x="410"
              y={45 + i * 65}
              width="85"
              height="50"
              rx="6"
              fill={
                done && i < (mode === 'problem' ? 3 : mode === 'normal' ? 1 : 0) ? color : '#25344b'
              }
            />
            <text x="452" y={75 + i * 65}>
              記事 {i + 1}
            </text>
          </g>
        ))}
        <text x="260" y="270">
          {done
            ? mode === 'problem'
              ? '意図しない3件'
              : mode === 'normal'
                ? '一致する1件'
                : '一致なし：0件'
            : '命令と値の境界を確認'}
        </text>
        {stage === 'database' && !done && (
          <motion.g
            initial={{ x: 0 }}
            animate={{ x: 95 }}
            transition={{ duration: reduced ? 0 : 0.65 }}
          >
            <rect x="160" y="118" width="32" height="15" rx="3" fill="#38bdf8" />
            <rect
              x="160"
              y={mode === 'problem' ? 118 : 218}
              width="32"
              height="15"
              rx="3"
              fill="#fbbf24"
              opacity="0.85"
            />
          </motion.g>
        )}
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
