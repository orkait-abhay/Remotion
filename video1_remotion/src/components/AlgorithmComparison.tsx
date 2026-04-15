import { interpolate, useCurrentFrame, spring, useVideoConfig } from "remotion";

interface ComparisonProps {
  x: number;
  y: number;
  frame: number;
  delay: number;
}

const algorithms = [
  { name: "QuickSort", time: "O(n log n)", speed: 95, color: "#4CAF50" },
  { name: "MergeSort", time: "O(n log n)", speed: 85, color: "#2196F3" },
  { name: "BubbleSort", time: "O(n²)", speed: 25, color: "#FF5722" },
];

export const AlgorithmComparison: React.FC<ComparisonProps> = ({
  x,
  y,
  frame,
  delay,
}) => {
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame - delay, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <g opacity={opacity}>
      {/* Title */}
      <text
        x={x}
        y={y}
        fill="#2C2C2C"
        fontSize={24}
        fontWeight="bold"
        fontFamily="Inter, system-ui, sans-serif"
      >
        Algorithm Comparison
      </text>

      {/* Comparison bars */}
      {algorithms.map((algo, index) => {
        const barY = y + 40 + index * 80;
        const barDelay = delay + index * 15;

        const barWidth = interpolate(frame - barDelay, [0, 40], [0, algo.speed * 4], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        const scale = spring({
          frame: frame - barDelay,
          fps,
          config: { damping: 12 },
        });

        return (
          <g key={algo.name} opacity={scale}>
            {/* Algorithm name */}
            <text
              x={x}
              y={barY}
              fill="#666"
              fontSize={16}
              fontWeight="600"
              fontFamily="Inter, system-ui, sans-serif"
            >
              {algo.name}
            </text>

            {/* Complexity */}
            <text
              x={x}
              y={barY + 20}
              fill="#999"
              fontSize={13}
              fontFamily="'Fira Code', monospace"
            >
              {algo.time}
            </text>

            {/* Bar background */}
            <rect
              x={x + 150}
              y={barY - 15}
              width={400}
              height={30}
              rx={15}
              fill="#F0F0F0"
            />

            {/* Bar fill */}
            <rect
              x={x + 150}
              y={barY - 15}
              width={barWidth}
              height={30}
              rx={15}
              fill={algo.color}
            />

            {/* Speed percentage */}
            <text
              x={x + 560}
              y={barY + 5}
              fill={algo.color}
              fontSize={18}
              fontWeight="bold"
              fontFamily="Inter, system-ui, sans-serif"
            >
              {Math.floor(interpolate(frame - barDelay, [0, 40], [0, algo.speed], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }))}%
            </text>

            {/* Winner badge */}
            {index === 0 && frame >= barDelay + 50 && (
              <g>
                <circle cx={x + 120} cy={barY} r={18} fill="#FFD700" />
                <text
                  x={x + 120}
                  y={barY + 6}
                  textAnchor="middle"
                  fill="#FFF"
                  fontSize={16}
                >
                  👑
                </text>
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};
