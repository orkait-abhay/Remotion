import { interpolate, useCurrentFrame, Easing } from "remotion";

interface CinematicProps {
  frame: number;
  type: "zoom" | "particles" | "glow" | "transition";
  delay?: number;
}

export const CinematicEffects: React.FC<CinematicProps> = ({ frame, type, delay = 0 }) => {
  if (type === "particles") {
    const particles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 1920,
      y: Math.random() * 1080,
      size: Math.random() * 4 + 2,
      speed: Math.random() * 2 + 1,
    }));

    return (
      <g opacity={0.6}>
        {particles.map((p) => {
          const y = (p.y + (frame - delay) * p.speed) % 1080;
          const opacity = interpolate(y, [0, 1080], [0.8, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <circle
              key={p.id}
              cx={p.x}
              cy={y}
              r={p.size}
              fill="#FFD700"
              opacity={opacity}
              filter="url(#glow)"
            />
          );
        })}
      </g>
    );
  }

  if (type === "glow") {
    return (
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
          <feOffset dx="2" dy="4" result="offsetblur" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.3" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
    );
  }

  if (type === "transition") {
    const wipeProgress = interpolate(frame - delay, [0, 30], [0, 1920], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.4, 0, 0.2, 1),
    });

    return (
      <rect
        x={0}
        y={0}
        width={wipeProgress}
        height={1080}
        fill="#4CAF50"
        opacity={0.9}
      />
    );
  }

  return null;
};

export const LightRays: React.FC<{ frame: number; delay: number }> = ({ frame, delay }) => {
  const opacity = interpolate(frame - delay, [0, 30], [0, 0.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rotation = ((frame - delay) * 0.5) % 360;

  return (
    <g opacity={opacity} transform={`rotate(${rotation} 960 540)`}>
      {Array.from({ length: 12 }).map((_, i) => (
        <line
          key={i}
          x1={960}
          y1={540}
          x2={960 + Math.cos((i * 30 * Math.PI) / 180) * 800}
          y2={540 + Math.sin((i * 30 * Math.PI) / 180) * 800}
          stroke="#FFD700"
          strokeWidth={2}
          opacity={0.3}
        />
      ))}
    </g>
  );
};

export const SpotLight: React.FC<{ x: number; y: number; frame: number; delay: number }> = ({
  x,
  y,
  frame,
  delay,
}) => {
  const opacity = interpolate(frame - delay, [0, 20], [0, 0.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <defs>
      <radialGradient id={`spotlight-${x}-${y}`}>
        <stop offset="0%" stopColor="#FFD700" stopOpacity={opacity} />
        <stop offset="50%" stopColor="#FFD700" stopOpacity={opacity * 0.3} />
        <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
};
