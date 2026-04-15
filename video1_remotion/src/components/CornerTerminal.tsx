import React from 'react';
import { useCurrentFrame } from 'remotion';

const LOGS = [
    { frame: 0, msg: ">> [SYSTEM] INITIALIZING CORE_KERNEL" },
    { frame: 30, msg: ">> LOAD_MODULE: INTRO_RENDERER" },
    { frame: 70, msg: ">> LOAD_MODULE: DATA_STRUCT_VIZ" },
    { frame: 450, msg: ">> START_ALGO: QUICKSORT_PARTITION" },
    { frame: 490, msg: ">> PIVOT_SELECTED: INDEX_4_VAL_9" },
    { frame: 550, msg: ">> SWAP_EXEC: IDX_0 <=> IDX_1" },
    { frame: 630, msg: ">> SWAP_EXEC: IDX_1 <=> IDX_3" },
    { frame: 710, msg: ">> SWAP_EXEC: IDX_2 <=> IDX_5" },
    { frame: 1050, msg: ">> [SUCCESS] SORT_COMPLETE_VERIFIED" },
];

export const CornerTerminal: React.FC = () => {
    const frame = useCurrentFrame();
    
    // Get last 5 logs before current frame
    const activeLogs = LOGS.filter(l => l.frame <= frame).slice(-5);

    return (
        <div
            style={{
                position: 'absolute',
                top: '100px',
                right: '40px',
                width: '300px',
                background: 'rgba(15, 23, 42, 0.8)',
                borderLeft: '2px solid #8B5A3C',
                padding: '15px',
                fontFamily: 'monospace',
                fontSize: '11px',
                color: '#8B5A3C',
                backdropFilter: 'blur(5px)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
            }}
        >
            <div style={{ borderBottom: '1px solid rgba(139, 90, 60, 0.3)', paddingBottom: '5px', marginBottom: '5px', fontWeight: 'bold' }}>
                TERMINAL_LOG.EXE
            </div>
            {activeLogs.map((log, i) => (
                <div key={i} style={{ opacity: 1 - ((activeLogs.length - 1 - i) * 0.2) }}>
                    <span style={{ color: '#FFD700' }}>[{log.frame.toString().padStart(4, '0')}]</span> {log.msg}
                </div>
            ))}
            <div style={{ animation: 'pulse 1s infinite', opacity: 0.8 }}>
                _
            </div>
            <style>{`
                @keyframes pulse {
                    0% { opacity: 0 }
                    50% { opacity: 1 }
                    100% { opacity: 0 }
                }
            `}</style>
        </div>
    );
};
