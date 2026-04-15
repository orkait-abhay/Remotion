import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

export const BackgroundGrid: React.FC = () => {
    const frame = useCurrentFrame();
    const { width, height } = useVideoConfig();

    // Create a slow moving grid effect
    const offsetX = (frame * 0.5) % 100;
    const offsetY = (frame * 0.5) % 100;

    return (
        <g opacity={0.1}>
            <defs>
                <pattern
                    id="grid"
                    width="100"
                    height="100"
                    patternUnits="userSpaceOnUse"
                    x={offsetX}
                    y={offsetY}
                >
                    <path
                        d="M 100 0 L 0 0 0 100"
                        fill="none"
                        stroke="#8B5A3C"
                        strokeWidth="1"
                    />
                </pattern>
                
                <pattern
                    id="dots"
                    width="20"
                    height="20"
                    patternUnits="userSpaceOnUse"
                    x={offsetX}
                    y={offsetY}
                >
                    <circle cx="1" cy="1" r="1" fill="#8B5A3C" opacity={0.5} />
                </pattern>
            </defs>
            <rect width={width} height={height} fill="url(#grid)" />
            <rect width={width} height={height} fill="url(#dots)" />
        </g>
    );
};
