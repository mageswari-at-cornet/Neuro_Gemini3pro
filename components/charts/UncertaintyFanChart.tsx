"use client";

import { useSimulationStore } from '@/lib/store/simulation';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

export function UncertaintyFanChart() {
    const { uncertainty, simulationMode } = useSimulationStore();

    if (simulationMode !== 'monte-carlo' || !uncertainty.intervention) {
        return (
            <div className="flex h-full items-center justify-center">
                <span className="text-slate-500 text-xs uppercase tracking-widest">Uncertainty Mode Disabled</span>
            </div>
        );
    }

    // Transform data for Recharts
    // Structure: { time: number, range: [p5, p95], median: p50 }
    const data = uncertainty.intervention.timePoints.map((t, i) => ({
        time: t,
        range: [
            uncertainty.intervention!.p5[i],
            uncertainty.intervention!.p95[i]
        ],
        median: uncertainty.intervention!.p50[i],
        baselineRange: [
            uncertainty.baseline!.p5[i],
            uncertainty.baseline!.p95[i]
        ],
        baselineMedian: uncertainty.baseline!.p50[i]
    }));

    return (
        <div className="w-full h-full flex flex-col">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 text-center">Outcome Probability (5th-95th Percentile)</h3>
            <div className="flex-1">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="splitColor" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="baselineColor" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#64748b" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#64748b" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                        <XAxis
                            dataKey="time"
                            stroke="#64748b"
                            tick={{ fontSize: 10 }}
                            tickFormatter={(v) => `${v}h`}
                            axisLine={false}
                            tickLine={false}
                        />
                        <YAxis
                            stroke="#64748b"
                            tick={{ fontSize: 10 }}
                            axisLine={false}
                            tickLine={false}
                            domain={[0, 100]}
                            unit="%"
                        />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                            labelFormatter={(v) => `${v} hours`}
                        />

                        {/* Baseline (Medical Mgmt) */}
                        <Area
                            type="monotone"
                            dataKey="baselineRange"
                            stroke="none"
                            fill="url(#baselineColor)"
                            isAnimationActive={false}
                        />
                        <Area
                            type="monotone"
                            dataKey="baselineMedian"
                            stroke="#64748b"
                            strokeWidth={2}
                            strokeDasharray="4 4"
                            fill="none"
                            isAnimationActive={false}
                        />

                        {/* Intervention (Selected) */}
                        <Area
                            type="monotone"
                            dataKey="range"
                            stroke="none"
                            fill="url(#splitColor)"
                            isAnimationActive={false}
                        />
                        <Area
                            type="monotone"
                            dataKey="median"
                            stroke="#06b6d4"
                            strokeWidth={2}
                            fill="none"
                            activeDot={{ r: 6 }}
                            isAnimationActive={false}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
