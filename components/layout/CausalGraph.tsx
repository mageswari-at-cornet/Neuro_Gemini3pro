"use client";

import { useSimulationStore } from '@/lib/store/simulation';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export function CausalGraph() {
    // Logic: 
    // We use SVG for precise drawing.
    // Coordinates are 0-100 (relative %).

    const { causalGraph } = useSimulationStore();
    const { nodes, edges } = causalGraph;

    // Helpers
    const toPixels = (pct: number, max: number) => (pct / 100) * max;

    return (
        <div className="w-full h-full relative">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 text-center absolute top-2 w-full">Causal Mechanism (DAG)</h3>

            <svg className="w-full h-full" viewBox="0 0 400 300">
                <defs>
                    <marker
                        id="arrowhead"
                        markerWidth="10"
                        markerHeight="7"
                        refX="9"
                        refY="3.5"
                        orient="auto"
                    >
                        <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
                    </marker>
                    <marker
                        id="arrowhead-active"
                        markerWidth="10"
                        markerHeight="7"
                        refX="9"
                        refY="3.5"
                        orient="auto"
                    >
                        <polygon points="0 0, 10 3.5, 0 7" fill="#06b6d4" />
                    </marker>
                </defs>

                {/* Edges */}
                {edges.map(edge => {
                    const start = nodes.find(n => n.id === edge.source);
                    const end = nodes.find(n => n.id === edge.target);
                    if (!start || !end) return null;

                    // Map relative 0-100 to svg 0-400/0-300
                    const x1 = (start.x / 100) * 400;
                    const y1 = (start.y / 100) * 300;
                    const x2 = (end.x / 100) * 400;
                    const y2 = (end.y / 100) * 300;

                    const isStrong = edge.active;
                    const strokeColor = isStrong ? "#06b6d4" : "#334155";
                    const strokeWidth = edge.strength === 'strong' ? 3 : 1;

                    return (
                        <g key={edge.id}>
                            <line
                                x1={x1} y1={y1}
                                x2={x2} y2={y2}
                                stroke={strokeColor}
                                strokeWidth={strokeWidth}
                                markerEnd={`url(#${isStrong ? 'arrowhead-active' : 'arrowhead'})`}
                                opacity={isStrong ? 1 : 0.4}
                            />
                            {/* Flow Animation (if active) */}
                            {edge.active && (
                                <circle r="3" fill="#bef264">
                                    <animateMotion
                                        dur="1.5s"
                                        repeatCount="indefinite"
                                        path={`M${x1},${y1} L${x2},${y2}`}
                                    />
                                </circle>
                            )}
                        </g>
                    )
                })}

                {/* Nodes */}
                {nodes.map(node => {
                    const x = (node.x / 100) * 400;
                    const y = (node.y / 100) * 300;

                    let Shape = <circle r="15" fill="#1e293b" stroke="#475569" strokeWidth="2" />;
                    if (node.type === 'action') {
                        Shape = <rect x={x - 20} y={y - 15} width="40" height="30" rx="4" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" />;
                    } else if (node.type === 'outcome') {
                        Shape = <polygon points={`${x},${y - 18} ${x + 18},${y} ${x},${y + 18} ${x - 18},${y}`} fill="#0f172a" stroke="#bef264" strokeWidth="2" />
                    } else if (node.status === 'critical') {
                        Shape = <circle r="18" fill="#450a0a" stroke="#ef4444" strokeWidth="2" />;
                    }

                    return (
                        <g key={node.id} className="cursor-default group">
                            {Shape}
                            <text
                                x={x}
                                y={y + 35}
                                textAnchor="middle"
                                fill="#94a3b8"
                                fontSize="10"
                                fontWeight="bold"
                                className="uppercase tracking-tighter"
                            >
                                {node.label}
                            </text>

                            {/* Value Badge */}
                            {node.value && (
                                <g transform={`translate(${x + 10}, ${y - 20})`}>
                                    <rect x="0" y="0" width="36" height="14" rx="2" fill="#1e293b" stroke="#334155" />
                                    <text x="18" y="10" textAnchor="middle" fill="white" fontSize="9" fontWeight="bold">{node.value}</text>
                                </g>
                            )}
                        </g>
                    );
                })}

            </svg>

            {/* Legend / Info Overlay */}
            <div className="absolute bottom-2 right-2 text-[10px] text-slate-500 bg-slate-900/80 p-1 rounded border border-slate-800">
                <div className="flex items-center space-x-1"><div className="w-2 h-2 bg-neuro-cyan rounded-full"></div><span>Active Path</span></div>
                <div className="flex items-center space-x-1"><div className="w-2 h-2 bg-neuro-red rounded-full"></div><span>Critical Factor</span></div>
            </div>
        </div>
    );
}
