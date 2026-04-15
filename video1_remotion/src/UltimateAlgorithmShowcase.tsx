import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
  Easing,
} from "remotion";
import { CodeEditor } from "./components/CodeEditor";
import { PerformanceMetrics } from "./components/PerformanceMetrics";
import { AlgorithmComparison } from "./components/AlgorithmComparison";
import { DataStructureShowcase } from "./components/DataStructureShowcase";
import { CinematicEffects, LightRays } from "./components/CinematicEffects";
import { ArrayBlock3D } from "./components/ArrayBlock3D";
import { BackgroundGrid } from "./components/BackgroundGrid";
import { HUDOverlay } from "./components/HUDOverlay";
import { GlitchEffect } from "./components/GlitchEffect";
import { Pointer } from "./components/Pointer";
import { FloatingNodes } from "./components/FloatingNodes";
import { MiniMapTimeline } from "./components/MiniMapTimeline";
import { AudioVisualizer } from "./components/AudioVisualizer";
import { CornerTerminal } from "./components/CornerTerminal";
import { ChromaticAberration } from "./components/ChromaticAberration";

const COLORS = {
  primary: "#8B5A3C",
  secondary: "#A0522D",
  highlight: "#FFD700",
  pivot: "#FF6B35",
  sorted: "#4CAF50",
  background: "#FAFAFA",
  darkBg: "#0f172a", // More premium dark color
  text: "#1e293b",
  shadow: "rgba(0, 0, 0, 0.2)",
};

interface SwapAnimationProps {
  value1: number;
  value2: number;
  x1: number;
  x2: number;
  y: number;
  width: number;
  height: number;
  frame: number;
  delay: number;
}

const SwapAnimation: React.FC<SwapAnimationProps> = ({ 
  value1, 
  value2, 
  x1, 
  x2, 
  y, 
  width, 
  height, 
  frame, 
  delay 
}) => {
  const progress = interpolate(frame - delay, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.68, -0.55, 0.265, 1.55),
  });

  const arcHeight = 80; // More pronounced arc
  const currentX1 = x1 + (x2 - x1) * progress;
  const currentX2 = x2 + (x1 - x2) * progress;
  const arcY = y - arcHeight * Math.sin(progress * Math.PI);

  return (
    <>
      <ArrayBlock3D
        value={value1}
        x={currentX1}
        y={arcY}
        width={width}
        height={height}
        frame={frame}
        delay={delay}
        color={COLORS.secondary}
        scale={1 + 0.2 * Math.sin(progress * Math.PI)}
        glow
      />
      <ArrayBlock3D
        value={value2}
        x={currentX2}
        y={arcY}
        width={width}
        height={height}
        frame={frame}
        delay={delay}
        color={COLORS.secondary}
        scale={1 + 0.2 * Math.sin(progress * Math.PI)}
        glow
      />
    </>
  );
};

export const UltimateAlgorithmShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { width: videoWidth, height: videoHeight } = useVideoConfig();

  // Timeline (40 seconds = 1200 frames at 30fps)
  const INTRO_START = 0;
  const INTRO_END = 70; // ~2.3s
  
  const DS_SHOWCASE_START = 70;
  const DS_SHOWCASE_END = 250; // ~6s
  
  const ALGO_COMPARISON_START = 250;
  const ALGO_COMPARISON_END = 450; // ~6.6s
  
  const MAIN_ANIMATION_START = 450;
  const MAIN_ANIMATION_END = 1050; // ~20s
  
  const FINALE_START = 1050;
  const FINALE_END = 1200; // 5s

  // Main array data
  const initialArray = [8, 3, 7, 1, 9, 4, 6, 2, 5];
  const blockWidth = 70;
  const blockHeight = 70;
  const spacing = 15;
  const arrayStartX = (videoWidth - (blockWidth + spacing) * initialArray.length) / 2;
  const arrayStartY = 650;

  const getBlockX = (index: number) => arrayStartX + index * (blockWidth + spacing);

  // Phase detection
  const isIntro = frame >= INTRO_START && frame < INTRO_END;
  const isDataStructureShowcase = frame >= DS_SHOWCASE_START && frame < DS_SHOWCASE_END;
  const isAlgoComparison = frame >= ALGO_COMPARISON_START && frame < ALGO_COMPARISON_END;
  const isMainAnimation = frame >= MAIN_ANIMATION_START && frame < MAIN_ANIMATION_END;
  const isFinale = frame >= FINALE_START;

  // Animation phases within main animation (QuickSort)
  const pivotSelect = MAIN_ANIMATION_START + 40;
  const swap1 = MAIN_ANIMATION_START + 100;
  const swap2 = MAIN_ANIMATION_START + 180;
  const swap3 = MAIN_ANIMATION_START + 260;
  const pivotPlace = MAIN_ANIMATION_START + 340;
  const finalSort = MAIN_ANIMATION_START + 460;

  // Code line tracking
  let currentCodeLine = 1;
  if (frame >= pivotSelect && frame < swap1) currentCodeLine = 10;
  if (frame >= swap1 && frame < swap2) currentCodeLine = 14;
  if (frame >= swap2 && frame < swap3) currentCodeLine = 14;
  if (frame >= swap3 && frame < pivotPlace) currentCodeLine = 14;
  if (frame >= pivotPlace) currentCodeLine = 18;

  // Screen shake on swaps
  const shake = (() => {
    if ((frame >= swap1 && frame < swap1 + 10) || (frame >= swap2 && frame < swap2 + 10) || (frame >= swap3 && frame < swap3 + 10)) {
        return (Math.random() - 0.5) * 10;
    }
    return 0;
  })();

  // Background color with gradient
  const bgStyle = {
    background: isMainAnimation
      ? `radial-gradient(circle at center, #1e293b 0%, #0f172a 100%)`
      : `radial-gradient(circle at center, #ffffff 0%, #f1f5f9 100%)`,
  };

  // CAMERA LOGIC
  const cameraScale = (() => {
    if (isIntro) return interpolate(frame, [0, 70], [1.1, 1], { extrapolateRight: "clamp" });
    if (isDataStructureShowcase) return 0.95;
    if (isAlgoComparison) return 1;
    if (isMainAnimation) {
      // Zoom into the code/array during key moments
      return interpolate(frame, [MAIN_ANIMATION_START, MAIN_ANIMATION_START + 50, swap1, swap1 + 10, pivotPlace, pivotPlace + 20], [1, 1.05, 1.05, 1.1, 1.1, 1], { extrapolateRight: "clamp" });
    }
    return 1;
  })();

  const cameraTranslateY = (() => {
    if (isIntro) return interpolate(frame, [0, 70], [20, 0], { extrapolateRight: "clamp" });
    if (isMainAnimation) {
       return interpolate(frame, [MAIN_ANIMATION_START, MAIN_ANIMATION_START + 100], [0, -50], { extrapolateRight: "clamp" });
    }
    return 0;
  })();

  // Motion blur effect during swaps
  const isSwapping = (frame >= swap1 && frame < swap1 + 5) || (frame >= swap2 && frame < swap2 + 5) || (frame >= swap3 && frame < swap3 + 5);
  const motionBlur = isSwapping ? "blur(4px)" : "none";

  // Transition Glitch
  const isTransitioning = 
    (frame >= DS_SHOWCASE_START - 5 && frame < DS_SHOWCASE_START + 5) ||
    (frame >= ALGO_COMPARISON_START - 5 && frame < ALGO_COMPARISON_START + 5) ||
    (frame >= MAIN_ANIMATION_START - 5 && frame < MAIN_ANIMATION_START + 10);

  return (
    <AbsoluteFill style={bgStyle}>
        <BackgroundGrid />
        <FloatingNodes />
        
        <div style={{
            width: '100%',
            height: '100%',
            transform: `scale(${cameraScale}) translateY(${cameraTranslateY}px) translate(${shake}px, ${shake}px)`,
            filter: motionBlur,
            transition: 'filter 0.1s ease-out'
        }}>
            <svg width={videoWidth} height={videoHeight} style={{ overflow: 'visible' }}>

        <CinematicEffects frame={frame} type="glow" />

        {/* PHASE 1: INTRO */}
        {isIntro && (
          <>
            <LightRays frame={frame} delay={INTRO_START} />
            
            <g transform={`translate(0, ${interpolate(frame, [0, 30], [50, 0], { extrapolateRight: "clamp" })})`}>
              <text
                x={videoWidth / 2}
                y={300}
                textAnchor="middle"
                fill={COLORS.text}
                fontSize={84}
                fontWeight="900"
                fontFamily="Outfit, sans-serif"
                opacity={interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" })}
              >
                Data Structures & Algorithms
              </text>
            </g>

            <text
              x={videoWidth / 2}
              y={390}
              textAnchor="middle"
              fill="#475569"
              fontSize={36}
              fontFamily="Outfit, sans-serif"
              opacity={interpolate(frame, [30, 60], [0, 1], { extrapolateRight: "clamp" })}
            >
              The Master Visual Guide
            </text>

            <rect
              x={videoWidth / 2 - 300}
              y={440}
              width={interpolate(frame, [50, 80], [0, 600], { extrapolateRight: "clamp" })}
              height={6}
              rx={3}
              fill={COLORS.highlight}
            />

            <CinematicEffects frame={frame} type="particles" delay={INTRO_START} />
          </>
        )}

        {/* PHASE 2: DATA STRUCTURE SHOWCASE */}
        {isDataStructureShowcase && (
          <>
            <text
              x={videoWidth / 2}
              y={100}
              textAnchor="middle"
              fill={COLORS.text}
              fontSize={56}
              fontWeight="bold"
              fontFamily="Outfit, sans-serif"
              opacity={interpolate(frame, [DS_SHOWCASE_START, DS_SHOWCASE_START + 20], [0, 1], {
                extrapolateRight: "clamp",
              })}
            >
              Essential Foundations
            </text>

            <DataStructureShowcase
              x={200}
              y={250}
              frame={frame}
              delay={DS_SHOWCASE_START + 20}
              type="array"
            />

            <DataStructureShowcase
              x={1300}
              y={250}
              frame={frame}
              delay={DS_SHOWCASE_START + 50}
              type="tree"
            />

            <DataStructureShowcase
              x={200}
              y={600}
              frame={frame}
              delay={DS_SHOWCASE_START + 80}
              type="graph"
            />

            <DataStructureShowcase
              x={1300}
              y={600}
              frame={frame}
              delay={DS_SHOWCASE_START + 110}
              type="heap"
            />

            {/* Use cases */}
            {frame >= DS_SHOWCASE_START + 140 && (
              <g opacity={interpolate(frame, [DS_SHOWCASE_START + 140, DS_SHOWCASE_START + 160], [0, 1], {
                extrapolateRight: "clamp",
              })}>
                <rect x={550} y={850} width={820} height={160} rx={30} fill="#FFF" opacity={0.95} 
                  filter="drop-shadow(0 10px 15px rgba(0,0,0,0.1))" />
                <text
                  x={960}
                  y={905}
                  textAnchor="middle"
                  fill="#0f172a"
                  fontSize={28}
                  fontWeight="800"
                  fontFamily="Outfit, sans-serif"
                >
                  Real-World Power
                </text>
                <text
                  x={960}
                  y={950}
                  textAnchor="middle"
                  fill="#475569"
                  fontSize={20}
                  fontFamily="Outfit, sans-serif"
                >
                  Arrays: Superfast Access • Trees: Smart Hierarchy
                </text>
                <text
                  x={960}
                  y={985}
                  textAnchor="middle"
                  fill="#475569"
                  fontSize={20}
                  fontFamily="Outfit, sans-serif"
                >
                  Graphs: Global Networks • Heaps: Perfect Priority
                </text>
              </g>
            )}
          </>
        )}

        {/* PHASE 3: ALGORITHM COMPARISON */}
        {isAlgoComparison && (
          <>
            <AlgorithmComparison
              x={400}
              y={200}
              frame={frame}
              delay={ALGO_COMPARISON_START}
            />

            {frame >= ALGO_COMPARISON_START + 100 && (
              <g opacity={interpolate(frame, [ALGO_COMPARISON_START + 100, ALGO_COMPARISON_START + 130], [0, 1], {
                extrapolateRight: "clamp",
              })}>
                <rect x={350} y={630} width={1220} height={180} rx={30} fill="#FFF" opacity={0.95}
                  filter="drop-shadow(0 10px 15px rgba(0,0,0,0.1))" />
                <text
                  x={960}
                  y={685}
                  textAnchor="middle"
                  fill="#0f172a"
                  fontSize={32}
                  fontWeight="800"
                  fontFamily="Outfit, sans-serif"
                >
                  Why QuickSort Dominates?
                </text>
                <text
                  x={960}
                  y={735}
                  textAnchor="middle"
                  fill="#475569"
                  fontSize={22}
                  fontFamily="Outfit, sans-serif"
                >
                  ✓ Lightning Average Speed • ✓ Minimal Memory Footprint
                </text>
                <text
                  x={960}
                  y={775}
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize={18}
                  fontStyle="italic"
                  fontFamily="Outfit, sans-serif"
                >
                  The engine behind modern software scalability
                </text>
              </g>
            )}
          </>
        )}

        {/* PHASE 4: MAIN ANIMATION (QuickSort Live) */}
        {isMainAnimation && (
          <>
            {/* Title */}
            <text
              x={videoWidth / 2}
              y={160}
              textAnchor="middle"
              fill="#FFF"
              fontSize={48}
              fontWeight="900"
              fontFamily="Outfit, sans-serif"
              opacity={interpolate(frame, [MAIN_ANIMATION_START, MAIN_ANIMATION_START + 25], [0, 1], {
                extrapolateRight: "clamp",
              })}
            >
              QuickSort: Live Execution
            </text>

            {/* Code Editor */}
            <CodeEditor
              x={80}
              y={250}
              width={520}
              height={520}
              currentLine={currentCodeLine}
              frame={frame}
              delay={MAIN_ANIMATION_START + 30}
            />

            {/* Performance Metrics */}
            <PerformanceMetrics
              x={1520}
              y={550}
              operations={frame >= swap3 ? 24 : frame >= swap2 ? 16 : frame >= swap1 ? 8 : 0}
              comparisons={frame >= swap3 ? 18 : frame >= swap2 ? 12 : frame >= swap1 ? 6 : 0}
              swaps={frame >= swap3 ? 3 : frame >= swap2 ? 2 : frame >= swap1 ? 1 : 0}
              timeComplexity="O(n log n)"
              spaceComplexity="O(log n)"
              frame={frame}
              delay={MAIN_ANIMATION_START + 50}
            />

            {/* Phase indicator */}
            {frame >= pivotSelect && frame < finalSort && (
              <text
                x={videoWidth / 2}
                y={450}
                textAnchor="middle"
                fill={COLORS.highlight}
                fontSize={24}
                fontWeight="700"
                fontFamily="Outfit, sans-serif"
                opacity={interpolate(frame, [pivotSelect, pivotSelect + 15], [0, 1], {
                  extrapolateRight: "clamp",
                })}
              >
                {frame < swap1 && "→ Selecting Pivot (Value: 9)"}
                {frame >= swap1 && frame < swap2 && "→ Partitioning: Swap 1"}
                {frame >= swap2 && frame < swap3 && "→ Partitioning: Swap 2"}
                {frame >= swap3 && frame < pivotPlace && "→ Final Partitioning Swap"}
                {frame >= pivotPlace && frame < finalSort && "→ Pivot in position! Recursing..."}
              </text>
            )}

            {/* Array states */}
            {frame >= MAIN_ANIMATION_START + 60 && frame < swap1 && (
              <>
                {initialArray.map((value, index) => {
                  const isPivot = frame >= pivotSelect && index === 4;
                  return (
                    <ArrayBlock3D
                      key={`initial-${index}`}
                      value={value}
                      x={getBlockX(index)}
                      y={arrayStartY}
                      width={blockWidth}
                      height={blockHeight}
                      frame={frame}
                      delay={MAIN_ANIMATION_START + 60 + index * 5}
                      color={isPivot ? COLORS.pivot : COLORS.primary}
                      label={isPivot ? "P" : undefined}
                      labelColor={COLORS.pivot}
                      scale={isPivot ? 1.2 : 1}
                      glow={isPivot}
                    />
                  );
                })}

                {/* Index Pointers */}
                <Pointer
                  x={getBlockX(interpolate(frame, [MAIN_ANIMATION_START + 80, swap1], [0, 4], { extrapolateRight: "clamp" })) + blockWidth / 2}
                  y={arrayStartY + blockHeight + 60}
                  label="i"
                  color="#EF4444"
                  frame={frame}
                  delay={MAIN_ANIMATION_START + 80}
                />
                <Pointer
                  x={getBlockX(interpolate(frame, [MAIN_ANIMATION_START + 80, swap1], [0, 1], { extrapolateRight: "clamp" })) + blockWidth / 2}
                  y={arrayStartY + blockHeight + 120}
                  label="j"
                  color="#3B82F6"
                  frame={frame}
                  delay={MAIN_ANIMATION_START + 80}
                />
              </>
            )}

            {/* Swap 1 */}
            {frame >= swap1 && frame < swap1 + 25 && (
              <SwapAnimation
                value1={8}
                value2={3}
                x1={getBlockX(0)}
                x2={getBlockX(1)}
                y={arrayStartY}
                width={blockWidth}
                height={blockHeight}
                frame={frame}
                delay={swap1}
              />
            )}

            {frame >= swap1 + 25 && frame < swap2 && (
              <>
                {[3, 8, 7, 1, 9, 4, 6, 2, 5].map((value, index) => (
                  <ArrayBlock3D
                    key={`swap1-${index}`}
                    value={value}
                    x={getBlockX(index)}
                    y={arrayStartY}
                    width={blockWidth}
                    height={blockHeight}
                    frame={frame}
                    delay={swap1 + 25}
                    color={index === 4 ? COLORS.pivot : COLORS.primary}
                    label={index === 4 ? "P" : undefined}
                    labelColor={COLORS.pivot}
                    glow={index === 4}
                  />
                ))}

                <Pointer
                  x={getBlockX(interpolate(frame, [swap1, swap2], [1, 3], { extrapolateRight: "clamp" })) + blockWidth / 2}
                  y={arrayStartY + blockHeight + 60}
                  label="i"
                  color="#EF4444"
                  frame={frame}
                  delay={swap1}
                />
                 <Pointer
                  x={getBlockX(interpolate(frame, [swap1, swap2], [1, 3], { extrapolateRight: "clamp" })) + blockWidth / 2}
                  y={arrayStartY + blockHeight + 120}
                  label="j"
                  color="#3B82F6"
                  frame={frame}
                  delay={swap1}
                />
              </>
            )}

            {/* Swap 2 */}
            {frame >= swap2 && frame < swap2 + 25 && (
              <SwapAnimation
                value1={8}
                value2={1}
                x1={getBlockX(1)}
                x2={getBlockX(3)}
                y={arrayStartY}
                width={blockWidth}
                height={blockHeight}
                frame={frame}
                delay={swap2}
              />
            )}

            {frame >= swap2 + 25 && frame < swap3 && (
              <>
                {[3, 1, 7, 8, 9, 4, 6, 2, 5].map((value, index) => (
                  <ArrayBlock3D
                    key={`swap2-${index}`}
                    value={value}
                    x={getBlockX(index)}
                    y={arrayStartY}
                    width={blockWidth}
                    height={blockHeight}
                    frame={frame}
                    delay={swap2 + 25}
                    color={index === 4 ? COLORS.pivot : COLORS.primary}
                    label={index === 4 ? "P" : undefined}
                    labelColor={COLORS.pivot}
                    glow={index === 4}
                  />
                ))}

                <Pointer
                  x={getBlockX(interpolate(frame, [swap2, swap3], [3, 5], { extrapolateRight: "clamp" })) + blockWidth / 2}
                  y={arrayStartY + blockHeight + 60}
                  label="i"
                  color="#EF4444"
                  frame={frame}
                  delay={swap2}
                />
                 <Pointer
                  x={getBlockX(interpolate(frame, [swap2, swap3], [3, 8], { extrapolateRight: "clamp" })) + blockWidth / 2}
                  y={arrayStartY + blockHeight + 120}
                  label="j"
                  color="#3B82F6"
                  frame={frame}
                  delay={swap2}
                />
              </>
            )}

            {/* Swap 3 */}
            {frame >= swap3 && frame < swap3 + 25 && (
              <SwapAnimation
                value1={7}
                value2={4}
                x1={getBlockX(2)}
                x2={getBlockX(5)}
                y={arrayStartY}
                width={blockWidth}
                height={blockHeight}
                frame={frame}
                delay={swap3}
              />
            )}

            {frame >= swap3 + 25 && frame < finalSort && (
              <>
                {[3, 1, 4, 2, 5, 6, 7, 8, 9].map((value, index) => {
                  const isSorted = frame >= pivotPlace && index === 4;
                  return (
                    <ArrayBlock3D
                      key={`swap3-${index}`}
                      value={value}
                      x={getBlockX(index)}
                      y={arrayStartY}
                      width={blockWidth}
                      height={blockHeight}
                      frame={frame}
                      delay={swap3 + 25}
                      color={isSorted ? COLORS.sorted : COLORS.primary}
                      label={isSorted ? "✓" : undefined}
                      labelColor={COLORS.sorted}
                      glow={isSorted}
                    />
                  );
                })}
              </>
            )}

            {/* Final sorted array */}
            {frame >= finalSort && (
              <>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((value, index) => (
                  <ArrayBlock3D
                    key={`final-${index}`}
                    value={value}
                    x={getBlockX(index)}
                    y={arrayStartY}
                    width={blockWidth}
                    height={blockHeight}
                    frame={frame}
                    delay={finalSort + index * 4}
                    color={COLORS.sorted}
                    label="✓"
                    labelColor={COLORS.sorted}
                    glow
                  />
                ))}
              </>
            )}

            {/* Recursion indicators */}
            {frame >= pivotPlace + 60 && frame < finalSort && (
              <g opacity={interpolate(frame, [pivotPlace + 60, pivotPlace + 80], [0, 1], { extrapolateRight: "clamp" })}>
                <path
                  d={`M ${getBlockX(0) - 10} ${arrayStartY + blockHeight + 20}
                      L ${getBlockX(0) - 10} ${arrayStartY + blockHeight + 50}
                      L ${getBlockX(3) + blockWidth + 10} ${arrayStartY + blockHeight + 50}
                      L ${getBlockX(3) + blockWidth + 10} ${arrayStartY + blockHeight + 20}`}
                  stroke={COLORS.highlight}
                  strokeWidth={4}
                  fill="none"
                />
                <text
                  x={(getBlockX(0) + getBlockX(3) + blockWidth) / 2}
                  y={arrayStartY + blockHeight + 90}
                  textAnchor="middle"
                  fill="#FFF"
                  fontSize={20}
                  fontWeight="bold"
                  fontFamily="Outfit, sans-serif"
                >
                  Recurse Left
                </text>

                <path
                  d={`M ${getBlockX(5) - 10} ${arrayStartY + blockHeight + 20}
                      L ${getBlockX(5) - 10} ${arrayStartY + blockHeight + 50}
                      L ${getBlockX(8) + blockWidth + 10} ${arrayStartY + blockHeight + 50}
                      L ${getBlockX(8) + blockWidth + 10} ${arrayStartY + blockHeight + 20}`}
                  stroke={COLORS.highlight}
                  strokeWidth={4}
                  fill="none"
                />
                <text
                  x={(getBlockX(5) + getBlockX(8) + blockWidth) / 2}
                  y={arrayStartY + blockHeight + 90}
                  textAnchor="middle"
                  fill="#FFF"
                  fontSize={20}
                  fontWeight="bold"
                  fontFamily="Outfit, sans-serif"
                >
                  Recurse Right
                </text>
              </g>
            )}
          </>
        )}

        {/* PHASE 5: FINALE */}
        {isFinale && (
          <>
            <CinematicEffects frame={frame} type="particles" delay={FINALE_START} />
            <LightRays frame={frame} delay={FINALE_START} />

            <rect
              x={videoWidth / 2 - 500}
              y={280}
              width={1000}
              height={440}
              rx={40}
              fill="#10b981"
              opacity={interpolate(frame, [FINALE_START, FINALE_START + 25], [0, 0.98], {
                extrapolateRight: "clamp",
              })}
              filter="drop-shadow(0 20px 25px rgba(0,0,0,0.2))"
            />

            <text
              x={videoWidth / 2}
              y={390}
              textAnchor="middle"
              fill="#FFF"
              fontSize={72}
              fontWeight="900"
              fontFamily="Outfit, sans-serif"
              opacity={interpolate(frame, [FINALE_START + 15, FINALE_START + 40], [0, 1], {
                extrapolateRight: "clamp",
              })}
            >
              🎉 Success!
            </text>

            <text
              x={videoWidth / 2}
              y={470}
              textAnchor="middle"
              fill="#FFF"
              fontSize={32}
              fontWeight="600"
              fontFamily="Outfit, sans-serif"
              opacity={interpolate(frame, [FINALE_START + 30, FINALE_START + 55], [0, 1], {
                extrapolateRight: "clamp",
              })}
            >
              Data Processed & Sorted Optimized
            </text>

            <rect
              x={videoWidth / 2 - 150}
              y={510}
              width={300}
              height={4}
              rx={2}
              fill="#FFF"
              opacity={0.5}
            />

            <text
              x={videoWidth / 2}
              y={580}
              textAnchor="middle"
              fill="#FFF"
              fontSize={24}
              fontFamily="Outfit, sans-serif"
              opacity={interpolate(frame, [FINALE_START + 50, FINALE_START + 75], [0, 1], {
                extrapolateRight: "clamp",
              })}
            >
              Complexity: O(n log n) • 24 Operations
            </text>

            <text
              x={videoWidth / 2}
              y={670}
              textAnchor="middle"
              fill="#ecfdf5"
              fontSize={20}
              fontStyle="italic"
              fontFamily="Outfit, sans-serif"
              opacity={interpolate(frame, [FINALE_START + 70, FINALE_START + 95], [0, 1], {
                extrapolateRight: "clamp",
              })}
            >
              Master the algorithms that power the world.
            </text>
          </>
        )}
      </svg>
      </div>

      <HUDOverlay />
      <MiniMapTimeline />
      <AudioVisualizer />
      <CornerTerminal />
      <ChromaticAberration active={isSwapping} />
      <GlitchEffect active={isTransitioning} />
    </AbsoluteFill>
  );
};
