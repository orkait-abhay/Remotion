import { interpolate, useCurrentFrame, spring, useVideoConfig, Easing } from "remotion";

interface ShowcaseProps {
  x: number;
  y: number;
  frame: number;
  delay: number;
  type: "array" | "tree" | "graph" | "heap";
}

export const DataStructureShowcase: React.FC<ShowcaseProps> = ({
  x,
  y,
  frame,
  delay,
  type,
}) => {
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame - delay, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scale = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12 },
  });

  const renderArray = () => (
    <g>
      {[5, 3, 8, 1, 9].map((val, i) => (
        <g key={i}>
          <rect
            x={x + i * 60}
            y={y}
            width={50}
            height={50}
            rx={8}
            fill="#8B5A3C"
            stroke="#fff"
            strokeWidth={2}
          />
          <text
            x={x + i * 60 + 25}
            y={y + 32}
            textAnchor="middle"
            fill="#fff"
            fontSize={20}
            fontWeight="bold"
          >
            {val}
          </text>
        </g>
      ))}
      <text
        x={x + 150}
        y={y + 80}
        textAnchor="middle"
        fill="#666"
        fontSize={16}
        fontWeight="600"
      >
        Array Structure
      </text>
    </g>
  );

  const renderTree = () => (
    <g>
      {/* Root */}
      <circle cx={x + 150} cy={y} r={25} fill="#2196F3" stroke="#fff" strokeWidth={2} />
      <text x={x + 150} y={y + 6} textAnchor="middle" fill="#fff" fontSize={18} fontWeight="bold">
        5
      </text>

      {/* Lines */}
      <line x1={x + 150} y1={y + 25} x2={x + 80} y2={y + 75} stroke="#999" strokeWidth={2} />
      <line x1={x + 150} y1={y + 25} x2={x + 220} y2={y + 75} stroke="#999" strokeWidth={2} />

      {/* Children */}
      <circle cx={x + 80} cy={y + 100} r={25} fill="#2196F3" stroke="#fff" strokeWidth={2} />
      <text x={x + 80} y={y + 106} textAnchor="middle" fill="#fff" fontSize={18} fontWeight="bold">
        3
      </text>

      <circle cx={x + 220} cy={y + 100} r={25} fill="#2196F3" stroke="#fff" strokeWidth={2} />
      <text x={x + 220} y={y + 106} textAnchor="middle" fill="#fff" fontSize={18} fontWeight="bold">
        8
      </text>

      <text
        x={x + 150}
        y={y + 150}
        textAnchor="middle"
        fill="#666"
        fontSize={16}
        fontWeight="600"
      >
        Binary Tree
      </text>
    </g>
  );

  const renderGraph = () => (
    <g>
      {/* Nodes */}
      {[
        { x: x + 50, y: y + 20, label: "A" },
        { x: x + 150, y: y + 20, label: "B" },
        { x: x + 250, y: y + 20, label: "C" },
        { x: x + 100, y: y + 100, label: "D" },
        { x: x + 200, y: y + 100, label: "E" },
      ].map((node, i) => (
        <g key={i}>
          <circle cx={node.x} cy={node.y} r={22} fill="#9C27B0" stroke="#fff" strokeWidth={2} />
          <text
            x={node.x}
            y={node.y + 6}
            textAnchor="middle"
            fill="#fff"
            fontSize={18}
            fontWeight="bold"
          >
            {node.label}
          </text>
        </g>
      ))}

      {/* Edges */}
      <line x1={x + 50} y1={y + 20} x2={x + 150} y2={y + 20} stroke="#999" strokeWidth={2} />
      <line x1={x + 150} y1={y + 20} x2={x + 250} y2={y + 20} stroke="#999" strokeWidth={2} />
      <line x1={x + 50} y1={y + 20} x2={x + 100} y2={y + 100} stroke="#999" strokeWidth={2} />
      <line x1={x + 250} y1={y + 20} x2={x + 200} y2={y + 100} stroke="#999" strokeWidth={2} />

      <text
        x={x + 150}
        y={y + 150}
        textAnchor="middle"
        fill="#666"
        fontSize={16}
        fontWeight="600"
      >
        Graph Structure
      </text>
    </g>
  );

  const renderHeap = () => (
    <g>
      {/* Heap visualization */}
      <circle cx={x + 150} cy={y + 20} r={25} fill="#FF9800" stroke="#fff" strokeWidth={2} />
      <text x={x + 150} y={y + 26} textAnchor="middle" fill="#fff" fontSize={18} fontWeight="bold">
        9
      </text>

      <line x1={x + 150} y1={y + 45} x2={x + 100} y2={y + 85} stroke="#999" strokeWidth={2} />
      <line x1={x + 150} y1={y + 45} x2={x + 200} y2={y + 85} stroke="#999" strokeWidth={2} />

      <circle cx={x + 100} cy={y + 110} r={25} fill="#FF9800" stroke="#fff" strokeWidth={2} />
      <text x={x + 100} y={y + 116} textAnchor="middle" fill="#fff" fontSize={18} fontWeight="bold">
        8
      </text>

      <circle cx={x + 200} cy={y + 110} r={25} fill="#FF9800" stroke="#fff" strokeWidth={2} />
      <text x={x + 200} y={y + 116} textAnchor="middle" fill="#fff" fontSize={18} fontWeight="bold">
        5
      </text>

      <text
        x={x + 150}
        y={y + 160}
        textAnchor="middle"
        fill="#666"
        fontSize={16}
        fontWeight="600"
      >
        Max Heap
      </text>
    </g>
  );

  return (
    <g opacity={opacity} transform={`scale(${scale})`} transform-origin={`${x + 150} ${y + 75}`}>
      {type === "array" && renderArray()}
      {type === "tree" && renderTree()}
      {type === "graph" && renderGraph()}
      {type === "heap" && renderHeap()}
    </g>
  );
};
