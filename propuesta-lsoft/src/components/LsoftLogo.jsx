import React from 'react';

export default function LsoftLogo({ variant = 'light', width = 166 }) {
  const isDark = variant === 'dark';
  const height = Math.round((width / 292) * 82);
  const gradMarkId = `markGrad-${variant}`;
  const gradWordId = `wordGrad-${variant}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 292 82"
      width={width}
      height={height}
      role="img"
      aria-label="LSOFT Servicios Informáticos"
    >
      <defs>
        <linearGradient id={gradMarkId} x1="8" y1="64" x2="58" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#00b7d8" />
          <stop offset="1" stopColor={isDark ? '#3898ec' : '#0b65c2'} />
        </linearGradient>
        <linearGradient id={gradWordId} x1="82" y1="16" x2="270" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={isDark ? '#ffffff' : '#0b65c2'} />
          <stop offset="1" stopColor={isDark ? '#bfe8ff' : '#169bd5'} />
        </linearGradient>
      </defs>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M12 12h24v10H22v28h28V36h10v24H12V12Z"
          stroke={`url(#${gradMarkId})`}
          strokeWidth="5"
        />
        <path d="M34 22h26v26H44V38h6v-6H34V22Z" stroke="#12c7dd" strokeWidth="5" />
        <path
          d="M22 50h-8m46-14h8M34 22V12"
          stroke={isDark ? '#3898ec' : '#0b65c2'}
          strokeWidth="4"
        />
        <circle cx="14" cy="50" r="3.5" fill="#00b7d8" stroke="none" />
        <circle cx="68" cy="36" r="3.5" fill="#169bd5" stroke="none" />
        <circle cx="34" cy="12" r="3.5" fill={isDark ? '#3898ec' : '#0b65c2'} stroke="none" />
      </g>
      <text
        x="84"
        y="46"
        fill={`url(#${gradWordId})`}
        fontFamily="Plus Jakarta Sans, Inter, Segoe UI, Arial, sans-serif"
        fontSize="42"
        fontWeight="800"
        letterSpacing="-1"
      >
        LSOFT
      </text>
      <text
        x="86"
        y="66"
        fill={isDark ? '#9ec0e4' : '#40566f'}
        fontFamily="Inter, Segoe UI, Arial, sans-serif"
        fontSize="13"
        fontWeight="700"
        letterSpacing=".9"
      >
        Servicios Informáticos
      </text>
    </svg>
  );
}
