import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

export const FloatingNodes: React.FC = () => {
    const frame = useCurrentFrame();
    const { width, height } = useVideoConfig();

    const nodes = Array.from({ length: 15 }).map((_, i) => {
        const angle = (i / 15) * Math.PI * 2;
        const radius = 200 + Math.sin(frame / 60 + i) * 50;
        const x = width / 2 + Math.cos(angle + frame / 200) * radius * 2;
        const y = height / 2 + Math.sin(angle + frame / 150) * radius;
        return { x, y, id: i };
    });

    return (
        <svg
            style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                opacity: 0.15,
                pointerEvents: 'none',
            }}
        >
            <defs>
                <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
            {nodes.map((node, i) => {
                const nextNode = nodes[(i + 1) % nodes.length];
                const farNode = nodes[(i + 5) % nodes.length];
                return (
                    <React.Fragment key={i}>
                        <line
                            x1={node.x}
                            y1={node.y}
                            x2={nextNode.x}
                            y2={nextNode.y}
                            stroke="#8B5A3C"
                            strokeWidth="1"
                        />
                        <line
                            x1={node.x}
                            y1={node.y}
                            x2={farNode.x}
                            y2={farNode.y}
                            stroke="#8B5A3C"
                            strokeWidth="0.5"
                            strokeDasharray="5,5"
                        />
                        <circle
                            cx={node.x}
                            cy={node.y}
                            r="4"
                            fill="#8B5A3C"
                            filter="url(#glow)"
                        />
                    </React.Fragment>
                );
            })}
        </svg>
    );
};
