"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { useSimulationStore } from '@/lib/store/simulation';

export function TissueFateChart() {
    const { intervention } = useSimulationStore();

    // Logic: 
    // Core = intervention.finalCoreVolume
    // Penumbra (Salvaged) = Base "At Risk" (e.g. 150cc) - Core. 
    // In a real app, "At Risk" comes from CTP. Here we assume 150cc Tmax>6s.
    const totalAtRisk = 150;
    const core = intervention.finalCoreVolume;
    const salvaged = Math.max(0, totalAtRisk - core);

    const data = [
        { name: 'Dead Core', value: core, color: '#ef4444' }, // neuro-red
        { name: 'Salvaged', value: salvaged, color: '#06b6d4' }, // neuro-cyan
    ];

    return (
        <div className="w-full h-full flex flex-col">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 text-center">Tissue Fate Prediction</h3>
            <div className="flex-1 relative">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                            stroke="none"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                            itemStyle={{ color: '#f8fafc' }}
                            formatter={(value: any) => [`${value} cc`, '']}
                        />
                        <Legend verticalAlign="bottom" height={36} />
                    </PieChart>
                </ResponsiveContainer>

                {/* Center Text */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none flex-col">
                    <span className="text-2xl font-bold text-slate-100">{core}cc</span>
                    <span className="text-[10px] text-slate-500 uppercase">Final Core</span>
                </div>
            </div>
        </div>
    );
}
