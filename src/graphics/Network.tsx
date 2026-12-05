import type { ReactNode } from 'react';

export default function Network({
  children,
  status = '待機中',
}: {
  children?: ReactNode;
  status?: string;
}) {
  return (
    <svg viewBox="0 0 360 220" width="100%" role="img" aria-label={status}>
      <path d="M10 145 L180 65 L350 145 L180 215 Z" fill="#20334f" stroke="#45617f" />
      <path d="M55 145 L180 180 L305 145" fill="none" stroke="#486480" strokeWidth="5" />
      <g stroke="#8da8cb">
        <path d="M20 70 L85 90 V130 L20 110 Z" fill="#164e63" />
        <path d="M20 110 L85 130 L100 122 L35 102 Z" fill="#7892b4" />
        <path d="M150 65 L180 48 L210 65 L180 82 Z" fill="#7898bc" />
        <path d="M150 65 L180 82 V165 L150 148 Z" fill="#456a90" />
        <path d="M180 82 L210 65 V148 L180 165 Z" fill="#203a5b" />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M155 ${83 + i * 20} l20 11 v8 l-20 -11 Z`} fill="#142740" />
        ))}
        <path d="M280 75 V130 C280 150 330 150 330 130 V75" fill="#26739b" />
        <ellipse cx="305" cy="75" rx="25" ry="12" fill="#7dd3fc" />
        <path d="M280 95 C280 115 330 115 330 95 M280 112 C280 132 330 132 330 112" fill="none" />
      </g>
      <g fill="#e2e8f0" fontSize="12" textAnchor="middle">
        <text x="55" y="55">
          ブラウザ
        </text>
        <text x="180" y="35">
          サーバー
        </text>
        <text x="305" y="50">
          DB
        </text>
        <text x="180" y="207">
          {status}
        </text>
      </g>
      {children}
    </svg>
  );
}
