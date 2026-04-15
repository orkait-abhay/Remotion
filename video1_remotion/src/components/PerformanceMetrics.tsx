import { interpolate, useCurrentFrame, spring, useVideoConfig } from "remotion";

interface MetricsProps {
  x: number;
  y: number;
  operations: number;
  comparisons: number;
  swaps: number;
  timeComplexity: string;
  spaceComplexity: string;
  frame: number;
  delay: number;
}

export const PerformanceMetrics: React.FC<MetricsProps> = ({
  x,
  y,
  operations,
  comparisons,
  swaps,
  timeComplexity,
  spaceComplexity,
  frame,
  delay,
}) => {
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame - delay, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scale = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15 },
  });

  const operationsCount = Math.floor(
    interpolate(frame - delay, [0, 40], [0, operations], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const comparisonsCount = Math.floor(
    interpolate(frame - delay, [10, 50], [0, comparisons], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const swapsCount = Math.floor(
    interpolate(frame - delay, [20, 60], [0, swaps], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <g opacity={opacity} transform={`scale(${scale})`} transform-origin={`${x + 150} ${y + 100}`}>
      {/* Background card */}
      <rect
        x={x}
        y={y}
        width={300}
        height={280}
        rx={16}
        fill="#FFFFFF"
        stroke="#E0E0E0"
        strokeWidth={2}
        filter="url(#shadow)"
      />

      {/* Header */}
      <rect x={x} y={y} width={300} height={50} rx={16} fill="#4CAF50" />
      <text
        x={x + 150}
        y={y + 32}
        textAnchor="middle"
        fill="#FFF"
        fontSize={20}
        fontWeight="bold"
        fontFamily="Inter, system-ui, sans-serif"
      >
        📊 Performance
      </text>

      {/* Metrics */}
      <g>
        {/* Operations */}
        <text
          x={x + 20}
          y={y + 80}
          fill="#666"
          fontSize={14}
          fontFamily="Inter, system-ui, sans-serif"
        >
          Operations:
        </text>
        <text
          x={x + 270}
          y={y + 80}
          textAnchor="end"
          fill="#2196F3"
          fontSize={20}
          fontWeight="bold"
          fontFamily="Inter, system-ui, sans-serif"
        >
          {operationsCount}
        </text>

        {/* Comparisons */}
        <text
          x={x + 20}
          y={y + 115}
          fill="#666"
          fontSize={14}
          fontFamily="Inter, system-ui, sans-serif"
        >
          Comparisons:
        </text>
        <text
          x={x + 270}
          y={y + 115}
          textAnchor="end"
          fill="#FF9800"
          fontSize={20}
          fontWeight="bold"
          fontFamily="Inter, system-ui, sans-serif"
        >
          {comparisonsCount}
        </text>

        {/* Swaps */}
        <text
          x={x + 20}
          y={y + 150}
          fill="#666"
          fontSize={14}
          fontFamily="Inter, system-ui, sans-serif"
        >
          Swaps:
        </text>
        <text
          x={x + 270}
          y={y + 150}
          textAnchor="end"
          fill="#E91E63"
          fontSize={20}
          fontWeight="bold"
          fontFamily="Inter, system-ui, sans-serif"
        >
          {swapsCount}
        </text>

        {/* Divider */}
        <line
          x1={x + 20}
          y1={y + 170}
          x2={x + 280}
          y2={y + 170}
          stroke="#E0E0E0"
          strokeWidth={2}
        />

        {/* Time Complexity */}
        <text
          x={x + 20}
          y={y + 200}
          fill="#666"
          fontSize={13}
          fontFamily="Inter, system-ui, sans-serif"
        >
          Time:
        </text>
        <text
          x={x + 270}
          y={y + 200}
          textAnchor="end"
          fill="#4CAF50"
          fontSize={16}
          fontWeight="bold"
          fontFamily="'Fira Code', monospace"
        >
          {timeComplexity}
        </text>

        {/* Space Complexity */}
        <text
          x={x + 20}
          y={y + 230}
          fill="#666"
          fontSize={13}
          fontFamily="Inter, system-ui, sans-serif"
        >
          Space:
        </text>
        <text
          x={x + 270}
          y={y + 230}
          textAnchor="end"
          fill="#9C27B0"
          fontSize={16}
          fontWeight="bold"
          fontFamily="'Fira Code', monospace"
        >
          {spaceComplexity}
        </text>
      </g>

      {/* Progress bar */}
      <rect
        x={x + 20}
        y={y + 255}
        width={260}
        height={8}
        rx={4}
        fill="#E0E0E0"
      />
      <rect
        x={x + 20}
        y={y + 255}
        width={interpolate(frame - delay, [0, 100], [0, 260], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
        height={8}
        rx={4}
        fill="#4CAF50"
      />
    </g>
  );
};
