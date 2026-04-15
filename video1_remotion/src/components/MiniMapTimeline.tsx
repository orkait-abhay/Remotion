import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

const PHASES = [
    { name: 'INTRO', start: 0, end: 70 },
    { name: 'FOUNDATIONS', start: 70, end: 250 },
    { name: 'COMPARISON', start: 250, end: 450 },
    { name: 'ANALYSIS', start: 450, end: 1050 },
    { name: 'FINALE', start: 1050, end: 1200 },
];

export const MiniMapTimeline: React.FC = () => {
    const frame = useCurrentFrame();
    const { width, durationInFrames } = useVideoConfig();

    return (
        <div
            style={{
                position: 'absolute',
                bottom: '40px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '80%',
                display: 'flex',
                alignItems: 'center',
                flexDirection: 'column',
                gap: '10px',
            }}
        >
            <div style={{
                width: '100%',
                height: '4px',
                background: 'rgba(139, 90, 60, 0.2)',
                borderRadius: '2px',
                position: 'relative'
            }}>
                {/* Progress fill */}
                <div style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    height: '100%',
                    width: `${(frame / durationInFrames) * 100}%`,
                    background: '#8B5A3C',
                    boxShadow: '0 0 10px #8B5A3C',
                    borderRadius: '2px',
                    transition: 'width 0.1s linear'
                }} />

                {/* Phase Markers */}
                {PHASES.map((phase, i) => {
                    const isActive = frame >= phase.start && frame < phase.end;
                    const left = (phase.start / durationInFrames) * 100;
                    return (
                        <div
                            key={i}
                            style={{
                                position: 'absolute',
                                left: `${left}%`,
                                top: '-4px',
                                width: '12px',
                                height: '12px',
                                background: isActive ? '#FFD700' : '#8B5A3C',
                                borderRadius: '50%',
                                border: '2px solid #0f172a',
                                boxShadow: isActive ? '0 0 15px #FFD700' : 'none',
                                transform: `scale(${isActive ? 1.4 : 1})`,
                                transition: 'all 0.3s ease'
                            }}
                        />
                    );
                })}
            </div>

            <div style={{
                display: 'flex',
                width: '100%',
                justifyContent: 'space-between',
                padding: '0 10px'
            }}>
                {PHASES.map((phase, i) => {
                    const isActive = frame >= phase.start && frame < phase.end;
                    return (
                        <span key={i} style={{
                            fontSize: '10px',
                            fontFamily: 'monospace',
                            color: isActive ? '#FFD700' : '#8B5A3C',
                            opacity: isActive ? 1 : 0.4,
                            fontWeight: isActive ? 'bold' : 'normal',
                            letterSpacing: '1px'
                        }}>
                            {phase.name}
                        </span>
                    );
                })}
            </div>
        </div>
    );
};
