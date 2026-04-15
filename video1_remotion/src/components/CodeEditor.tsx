import { interpolate, useCurrentFrame, Easing } from "remotion";

interface CodeEditorProps {
  x: number;
  y: number;
  width: number;
  height: number;
  currentLine: number;
  frame: number;
  delay: number;
}

const codeLines = [
  { line: 1, code: "function quickSort(arr, low, high) {", indent: 0 },
  { line: 2, code: "if (low < high) {", indent: 1 },
  { line: 3, code: "let pivot = partition(arr, low, high);", indent: 2, highlight: true },
  { line: 4, code: "quickSort(arr, low, pivot - 1);", indent: 2 },
  { line: 5, code: "quickSort(arr, pivot + 1, high);", indent: 2 },
  { line: 6, code: "}", indent: 1 },
  { line: 7, code: "}", indent: 0 },
  { line: 8, code: "", indent: 0 },
  { line: 9, code: "function partition(arr, low, high) {", indent: 0 },
  { line: 10, code: "let pivot = arr[high];", indent: 1, highlight: true },
  { line: 11, code: "let i = low - 1;", indent: 1 },
  { line: 12, code: "for (let j = low; j < high; j++) {", indent: 1 },
  { line: 13, code: "if (arr[j] < pivot) {", indent: 2 },
  { line: 14, code: "i++; swap(arr, i, j);", indent: 3, highlight: true },
  { line: 15, code: "}", indent: 2 },
  { line: 16, code: "}", indent: 1 },
  { line: 17, code: "swap(arr, i + 1, high);", indent: 1 },
  { line: 18, code: "return i + 1;", indent: 1 },
  { line: 19, code: "}", indent: 0 },
];

export const CodeEditor: React.FC<CodeEditorProps> = ({
  x,
  y,
  width,
  height,
  currentLine,
  frame,
  delay,
}) => {
  const opacity = interpolate(frame - delay, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const slideIn = interpolate(frame - delay, [0, 30], [-50, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });

  return (
    <g opacity={opacity} transform={`translate(${slideIn}, 0)`}>
      {/* Editor background */}
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={12}
        fill="#1E1E1E"
        stroke="#333"
        strokeWidth={2}
      />

      {/* Header bar */}
      <rect x={x} y={y} width={width} height={40} rx={12} fill="#2D2D2D" />
      
      {/* Window controls */}
      <circle cx={x + 20} cy={y + 20} r={6} fill="#FF5F56" />
      <circle cx={x + 40} cy={y + 20} r={6} fill="#FFBD2E" />
      <circle cx={x + 60} cy={y + 20} r={6} fill="#27C93F" />

      {/* File name */}
      <text
        x={x + 90}
        y={y + 25}
        fill="#AAA"
        fontSize={14}
        fontFamily="'Fira Code', 'Courier New', monospace"
      >
        quicksort.js
      </text>

      {/* Line numbers background */}
      <rect x={x} y={y + 40} width={50} height={height - 40} fill="#252526" />

      {/* Code lines */}
      {codeLines.map((line, index) => {
        const lineY = y + 60 + index * 24;
        const isActive = line.line === currentLine;
        const isPassed = line.line < currentLine;

        return (
          <g key={line.line}>
            {/* Active line highlight */}
            {isActive && (
              <rect
                x={x}
                y={lineY - 16}
                width={width}
                height={24}
                fill="#264F78"
                opacity={0.3}
              />
            )}

            {/* Line number */}
            <text
              x={x + 25}
              y={lineY}
              textAnchor="middle"
              fill={isActive ? "#FFF" : "#858585"}
              fontSize={12}
              fontFamily="'Fira Code', 'Courier New', monospace"
            >
              {line.line}
            </text>

            {/* Code text */}
            <text
              x={x + 60 + line.indent * 20}
              y={lineY}
              fill={
                isActive
                  ? "#4EC9B0"
                  : isPassed
                  ? "#9CDCFE"
                  : line.highlight
                  ? "#DCDCAA"
                  : "#D4D4D4"
              }
              fontSize={13}
              fontFamily="'Fira Code', 'Courier New', monospace"
              fontWeight={isActive ? "bold" : "normal"}
            >
              {line.code}
            </text>

            {/* Current line indicator */}
            {isActive && (
              <rect
                x={x + 2}
                y={lineY - 14}
                width={4}
                height={20}
                fill="#4EC9B0"
                rx={2}
              />
            )}
          </g>
        );
      })}
    </g>
  );
};
