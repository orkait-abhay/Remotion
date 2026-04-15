import React from 'react';
import { interpolate, useCurrentFrame, AbsoluteFill } from 'remotion';

export const GlitchEffect: React.FC<{ active: boolean }> = ({ active }) => {
    const frame = useCurrentFrame();

    if (!active) return null;

    const glitchX = (Math.random() - 0.5) * 50;
    const glitchY = (Math.random() - 0.5) * 20;
    const glitchScale = 1 + Math.random() * 0.05;
    const glitchOpacity = 0.1 + Math.random() * 0.3;

    return (
        <AbsoluteFill
            style={{
                transform: `translate(${glitchX}px, ${glitchY}px) scale(${glitchScale})`,
                opacity: glitchOpacity,
                background: 'rgba(139, 90, 60, 0.2)',
                mixBlendMode: 'overlay',
                pointerEvents: 'none',
            }}
        >
             <div style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.15) 0px, rgba(0,0,0,0.15) 1px, transparent 1px, transparent 2px)',
                backgroundSize: '100% 2px'
             }} />
        </AbsoluteFill>
    );
};
