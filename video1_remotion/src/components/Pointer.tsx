import React from 'react';
import { interpolate, spring, useVideoConfig } from 'remotion';

interface PointerProps {
    x: number;
    y: number;
    label: string;
    color: string;
    frame: number;
    delay: number;
}

export const Pointer: React.FC<PointerProps> = ({ x, y, label, color, frame, delay }) => {
    const { fps } = useVideoConfig();
    
    const opacity = interpolate(frame - delay, [0, 10], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    const floatY = Math.sin(frame / 5) * 10;
    
    return (
        <g opacity={opacity} transform={`translate(${x}, ${y + floatY})`}>
            {/* Arrow */}
            <path
                d="M 0 0 L 10 -20 L -10 -20 Z"
                fill={color}
                style={{ filter: 'drop-shadow(0 5px 5px rgba(0,0,0,0.3))' }}
            />
            
            {/* Label Circle */}
            <circle cx="0" cy="-45" r="20" fill={color} />
            
            {/* Label Text */}
            <text
                x="0"
                y="-45"
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#fff"
                fontSize="18"
                fontWeight="900"
                fontFamily="Outfit, sans-serif"
            >
                {label}
            </text>
            
            {/* Glow effect */}
            <circle cx="0" cy="-45" r="25" fill={color} opacity={0.2} filter="blur(10px)" />
        </g>
    );
};
