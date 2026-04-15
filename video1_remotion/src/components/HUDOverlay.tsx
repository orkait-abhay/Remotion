import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig, AbsoluteFill } from 'remotion';

export const HUDOverlay: React.FC = () => {
    const frame = useCurrentFrame();
    const { width, height, durationInFrames } = useVideoConfig();

    // Progress bar
    const progressPercent = Math.round((frame / durationInFrames) * 100);

    // Scanning line
    const scanlineY = interpolate(frame % 120, [0, 120], [-100, height + 100]);

    return (
        <AbsoluteFill style={{ pointerEvents: 'none' }}>
            {/* Vignette */}
            <div
                style={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    boxShadow: 'inset 0 0 200px rgba(0,0,0,0.5)',
                    background: 'radial-gradient(circle, transparent 60%, rgba(0,0,0,0.4) 100%)',
                }}
            />

            {/* Scanning Line */}
            <div
                style={{
                    position: 'absolute',
                    top: scanlineY,
                    width: '100%',
                    height: '2px',
                    background: 'linear-gradient(to right, transparent, #FFD700, transparent)',
                    opacity: 0.1,
                    boxShadow: '0 0 10px #FFD700',
                }}
            />

            {/* Bottom Progress Bar */}
            <div
                style={{
                    position: 'absolute',
                    bottom: 0,
                    width: '100%',
                    height: '10px',
                    background: 'rgba(255, 255, 255, 0.1)',
                }}
            >
                <div
                    style={{
                        width: `${(frame / durationInFrames) * 100}%`,
                        height: '100%',
                        background: '#8B5A3C',
                        boxShadow: '0 0 15px #8B5A3C',
                    }}
                />
            </div>

            {/* HUD Status Text */}
            <div
                style={{
                    position: 'absolute',
                    bottom: '25px',
                    right: '40px',
                    color: '#8B5A3C',
                    fontFamily: 'monospace',
                    fontSize: '14px',
                    letterSpacing: '2px',
                    opacity: 0.6,
                }}
            >
                SYSTEM_STABLE // PROG: {progressPercent}% // FRM: {frame}
            </div>
            
            <div
                style={{
                    position: 'absolute',
                    top: '100px',
                    left: '40px',
                    color: '#8B5A3C',
                    fontFamily: 'monospace',
                    fontSize: '12px',
                    opacity: 0.4,
                }}
            >
                REC_CORE_V1.2.0 <br />
                BUFFER_ACTIVE_SYNC
            </div>
        </AbsoluteFill>
    );
};

