/**
 * Decorative dotted world map (no external assets — dot grid masked by
 * stylized continent shapes). Used in the Goals / "work abroad" section.
 */
export default function DottedWorldMap({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 160"
      role="img"
      aria-label="Dotted world map"
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <pattern id="map-dots" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.5" fill="currentColor" opacity="0.85" />
        </pattern>
        <mask id="continents">
          <rect x="0" y="0" width="360" height="160" fill="black" />
          {/* North America */}
          <path d="M8,28 L50,16 L92,12 L118,10 L142,14 L156,26 L150,34 L134,40 L122,44 L128,60 L106,64 L102,80 L92,82 L82,70 L70,58 L56,50 L36,38 Z" fill="white" />
          {/* Greenland */}
          <path d="M138,8 L162,6 L172,16 L164,28 L148,30 L138,20 Z" fill="white" />
          {/* South America */}
          <path d="M104,82 L124,86 L146,94 L142,110 L126,132 L120,148 L112,150 L106,132 L98,110 L96,94 Z" fill="white" />
          {/* Africa */}
          <path d="M164,58 L200,52 L222,58 L224,72 L206,80 L206,92 L200,116 L192,122 L186,108 L180,90 L170,72 Z" fill="white" />
          {/* Europe */}
          <path d="M168,50 L176,40 L190,22 L210,16 L222,26 L220,42 L228,46 L224,54 L200,58 L180,56 Z" fill="white" />
          {/* Asia */}
          <path d="M226,50 L234,32 L254,18 L298,12 L330,16 L350,24 L342,38 L328,46 L310,58 L306,64 L308,76 L296,82 L282,72 L266,78 L256,82 L250,68 L240,66 Z" fill="white" />
          {/* Australia */}
          <path d="M296,110 L322,112 L332,120 L320,130 L302,128 L292,120 Z" fill="white" />
          {/* Japan (accent) */}
          <circle cx="322" cy="52" r="5" fill="white" />
          <circle cx="330" cy="58" r="3" fill="white" />
          {/* Indonesia (accent) */}
          <circle cx="280" cy="94" r="6" fill="white" />
          <circle cx="294" cy="96" r="4" fill="white" />
        </mask>
      </defs>

      <rect x="0" y="0" width="360" height="160" fill="url(#map-dots)" mask="url(#continents)" className="text-neon" />

      {/* connection nodes */}
      <g filter="url(#none)">
        <circle cx="118" cy="40" r="2.5" fill="#67e8f9" className="animate-pulse" />
        <circle cx="210" cy="58" r="2.5" fill="#67e8f9" className="animate-pulse" />
        <circle cx="310" cy="30" r="2.5" fill="#67e8f9" className="animate-pulse" />
      </g>
    </svg>
  );
}
