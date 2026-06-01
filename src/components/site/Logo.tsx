import React from 'react';

interface LogoProps {
  className?: string;
  isWhite?: boolean;
}

export function Logo({ className = "h-8", isWhite = false }: LogoProps) {
  const textColor = isWhite ? "#FFFFFF" : "#06132A";
  const brandColor = "#FF4D17";

  return (
    <div className={`inline-flex items-center select-none ${className}`} style={{ height: 'inherit' }}>
      <svg
        viewBox="0 0 380 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* B */}
        <text
          x="0"
          y="80"
          fill={textColor}
          style={{ font: '800 90px Inter, system-ui, sans-serif', letterSpacing: '-2px' }}
        >
          B
        </text>

        {/* o - Circle part */}
        <circle cx="102" cy="58" r="32" fill={brandColor} />
        
        {/* o - Building/House silhouette inside */}
        <path
          d="M90 68 H114 V54 L102 44 L90 54 V68Z"
          fill="white"
        />
        <path
          d="M100 68 V62 H104 V68"
          fill={brandColor}
        />

        {/* m, e */}
        <text
          x="142"
          y="80"
          fill={textColor}
          style={{ font: '800 90px Inter, system-ui, sans-serif', letterSpacing: '-4px' }}
        >
          me
        </text>

        {/* x */}
        <text
          x="262"
          y="80"
          fill={textColor}
          style={{ font: '800 90px Inter, system-ui, sans-serif', letterSpacing: '-4px' }}
        >
          x
        </text>
        
        {/* Red stroke on x - top right leg replacement or accent */}
        <path
          d="M302 38 L318 58"
          stroke={brandColor}
          strokeWidth="16"
          strokeLinecap="butt"
        />

        {/* a */}
        <text
          x="315"
          y="80"
          fill={textColor}
          style={{ font: '800 90px Inter, system-ui, sans-serif' }}
        >
          a
        </text>

        {/* ® */}
        <text
          x="368"
          y="35"
          fill={textColor}
          style={{ font: 'bold 20px Inter, sans-serif' }}
        >
          ®
        </text>
      </svg>
    </div>
  );
}
