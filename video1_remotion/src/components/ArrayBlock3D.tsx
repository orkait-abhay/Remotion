import { interpolate, spring, useVideoConfig } from "remotion";

interface ArrayBlock3DProps {
  value: number;
  x: number;
  y: number;
  width: number;
  height: number;
  frame: number;
  delay: number;
  color: string;
  label?: string;
  labelColor?: string;
  scale?: number;
  glow?: boolean;
}

export const ArrayBlock3D: React.FC<ArrayBlock3DProps> = ({
  value,
  x,
  y,
  width,
  height,
  frame,
  delay,
  color,
  label,
  labelColor,
  scale = 1,
  glow = false,
}) => {
  const { fps } = useVideoConfig();

  const animatedScale = spring({
    frame: frame - delay,
    fps,
    config: {
      damping: 12,
      stiffness: 150,
    },
  });

  const opacity = interpolate(frame - delay, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const floatValue = Math.sin(frame / 10 + delay) * 5;
  const currentY = y + floatValue;

  const finalScale = animatedScale * scale;
  const scaledWidth = width * finalScale;
  const scaledHeight = height * finalScale;
  const offsetX = (width - scaledWidth) / 2;
  const offsetY = (height - scaledHeight) / 2;

  // Shine effect moving across
  const shineTranslate = interpolate((frame + delay * 2) % 120, [0, 40], [-width, width * 2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <g opacity={opacity} style={{ filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.2))' }}>
      {glow && (
        <rect
          x={x + offsetX - 8}
          y={currentY + offsetY - 8}
          width={scaledWidth + 16}
          height={scaledHeight + 16}
          rx={16}
          fill={color}
          opacity={0.4}
          filter="blur(12px)"
        />
      )}

      {/* 3D Depth Block */}
      <rect
        x={x + offsetX}
        y={currentY + offsetY + 6}
        width={scaledWidth}
        height={scaledHeight}
        rx={12}
        fill={color}
        opacity={0.5}
      />
      
      {/* Main Block with Gradient */}
      <defs>
        <linearGradient id={`grad-${value}-${delay}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity={1} />
            <stop offset="100%" stopColor={color} stopOpacity={0.8} />
        </linearGradient>
        
        <clipPath id={`clip-${value}-${delay}`}>
             <rect x={x + offsetX} y={currentY + offsetY} width={scaledWidth} height={scaledHeight} rx={12} />
        </clipPath>
      </defs>

      <rect
        x={x + offsetX}
        y={currentY + offsetY}
        width={scaledWidth}
        height={scaledHeight}
        rx={12}
        fill={`url(#grad-${value}-${delay})`}
        stroke="rgba(255,255,255,0.4)"
        strokeWidth={2}
      />

      {/* Glass Shine */}
      <g clipPath={`url(#clip-${value}-${delay})`}>
        <rect
            x={x + offsetX + shineTranslate}
            y={currentY + offsetY - 20}
            width={width / 2}
            height={height + 40}
            fill="rgba(255,255,255,0.2)"
            transform={`rotate(25, ${x + offsetX + shineTranslate}, ${currentY + offsetY})`}
            style={{ filter: 'blur(10px)' }}
        />
      </g>

      {/* Top Edge Highlight */}
      <rect
        x={x + offsetX + 4}
        y={currentY + offsetY + 2}
        width={scaledWidth - 8}
        height={10}
        rx={5}
        fill="rgba(255,255,255,0.3)"
      />

      {/* Value */}
      <text
        x={x + width / 2}
        y={currentY + height / 2}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#fff"
        fontSize={32}
        fontWeight="900"
        fontFamily="Outfit, sans-serif"
        style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}
      >
        {value}
      </text>

      {/* Label indicator */}
      {label && (
        <g transform={`translate(0, ${Math.sin(frame / 5) * 5})`}>
          <circle
            cx={x + width / 2}
            cy={currentY - 40}
            r={18}
            fill={labelColor || "#FFD700"}
            style={{ filter: 'drop-shadow(0 5px 10px rgba(0,0,0,0.2))' }}
          />
          <text
            x={x + width / 2}
            y={currentY - 40}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#1e293b"
            fontSize={16}
            fontWeight="bold"
            fontFamily="Outfit, sans-serif"
          >
            {label}
          </text>
          
          {/* Stem to block */}
          <line 
            x1={x + width / 2} 
            y1={currentY - 22} 
            x2={x + width / 2} 
            y2={currentY} 
            stroke={labelColor || "#FFD700"} 
            strokeWidth={3} 
            strokeDasharray="4 2"
          />
        </g>
      )}
    </g>
  );
};
