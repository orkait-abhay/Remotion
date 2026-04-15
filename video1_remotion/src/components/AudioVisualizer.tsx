import React from 'react';
import { useCurrentFrame } from 'remotion';

export const AudioVisualizer: React.FC = () => {
    const frame = useCurrentFrame();
    const bars = 20;

    return (
        <div
            style={{
                position: 'absolute',
                bottom: '80px',
                left: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'flex-end',
                gap: '2px',
                opacity: 0.5
            }}
        >
            {Array.from({ length: bars }).map((_, i) => {
                // Mock frequency movement
                const height = 10 + Math.abs(Math.sin((frame / 5) + (i * 0.5))) * 30 + (Math.random() * 5);
                return (
                    <div
                        key={i}
                        style={{
                            width: '4px',
                            height: `${height}px`,
                            background: i > 15 ? '#FFD700' : '#8B5A3C',
                            borderRadius: '1px'
                        }}
                    />
                );
            })}
            <div style={{
                position: 'absolute',
                top: '-20px',
                left: 0,
                fontSize: '10px',
                fontFamily: 'monospace',
                color: '#8B5A3C',
                letterSpacing: '1px'
            }}>
                AUDIO_SPECTRIUM_V3
            </div>
        </div>
    );
};
