import { motion, useReducedMotion } from 'motion/react';

export default function WebDelivery({
  stage,
  missing,
  status,
}: {
  stage: number;
  missing: boolean;
  status: string;
}) {
  const reduced = useReducedMotion();
  const points = [
    [85, 90],
    [260, 90],
    [435, 90],
  ];
  const paths = [
    [0, 1],
    [1, 2],
    [2, 1],
    [1, 0],
  ];
  const path = paths[stage - 1];
  return (
    <svg
      role="img"
      aria-label={status}
      viewBox="0 0 520 260"
      style={{ width: '100%', background: '#091426', borderRadius: 12 }}
    >
      <g fill="#e2e8f0" fontSize="14" textAnchor="middle">
        <path d="M85 90 H435" stroke="#38536e" strokeWidth="5" />
        {points.map(([x, y], i) => (
          <g key={i}>
            <rect
              x={x - 65}
              y={y - 35}
              width="130"
              height="70"
              rx="10"
              fill="#203b55"
              stroke="#38bdf8"
            />
            <text x={x} y={y + 5}>
              {['ブラウザ', 'サーバー', 'DB'][i]}
            </text>
          </g>
        ))}
        {path && (
          <motion.g
            key={stage}
            initial={{ x: points[path[0]][0] }}
            animate={{ x: points[path[1]][0] }}
            transition={{ duration: reduced ? 0 : 0.8 }}
          >
            <rect x="-25" y="132" width="50" height="24" rx="5" fill="#38bdf8" />
            <text x="0" y="149" fill="#091426">
              {stage === 1 ? 'GET' : stage === 4 ? 'HTTP' : 'DB'}
            </text>
          </motion.g>
        )}
        <text x="260" y="190">
          {stage === 0
            ? '通信開始を押してください'
            : stage === 1
              ? 'GET ' + (missing ? '/missing' : '/public')
              : stage === 2
                ? 'ページを検索'
                : stage === 3
                  ? missing
                    ? 'データなし'
                    : 'データあり'
                  : missing
                    ? '404 Not Found'
                    : '200 OK'}
        </text>
        <text x="260" y="225" fill="#94a3b8">
          {stage > 4 ? 'サーバー → ブラウザ：応答完了' : status}
        </text>
      </g>
    </svg>
  );
}
