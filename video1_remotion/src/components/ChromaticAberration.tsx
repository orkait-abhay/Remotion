import React from 'react';
import { interpolate, useCurrentFrame, AbsoluteFill } from 'remotion';

export const ChromaticAberration: React.FC<{ active: boolean }> = ({ active }) => {
    const frame = useCurrentFrame();
    
    if (!active) return null;

    const shift = interpolate(frame % 5, [0, 5], [0, 2]);

    return (
        <AbsoluteFill style={{ pointerEvents: 'none' }}>
            <div style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                mixBlendMode: 'screen',
                background: `rgba(255, 0, 0, 0.05)`,
                transform: `translateX(${shift}px)`,
            }} />
            <div style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                mixBlendMode: 'screen',
                background: `rgba(0, 0, 255, 0.05)`,
                transform: `translateX(-${shift}px)`,
            }} />
        </AbsoluteFill>
    );
};
