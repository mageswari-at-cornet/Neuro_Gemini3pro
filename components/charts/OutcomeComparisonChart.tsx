"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { useSimulationStore, SCENARIO_OPTIONS } from '@/lib/store/simulation';

export function OutcomeComparisonChart() {
    const { baseline, intervention, activeScenario } = useSimulationStore();

    const labels = SCENARIO_OPTIONS[activeScenario] || SCENARIO_OPTIONS['routing'];

    const data = [
        {
            name: 'Good Outcome',
            baseline: baseline.mrs02Probability,
            intervention: intervention.mrs02Probability,
            unit: '%'
        },
        {
            name: 'Mortality',
            baseline: baseline.mortalityRisk,
            intervention: intervention.mortalityRisk,
            unit: '%'
        },
        {
            name: 'sICH Risk',
            baseline: baseline.sichRisk,
            intervention: intervention.sichRisk,
            unit: '%'
        },
    ];

    return (
        <div className="w-full h-full flex flex-col p-2">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 text-center">Outcome Comparison</h3>
            <div className="flex-1">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={data}
                        margin={{
                            top: 5,
                            right: 30,
                            left: 20,
                            bottom: 5,
                        }}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                        <XAxis dataKey="name" stroke="#64748b" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
                        <YAxis stroke="#64748b" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
                        <Tooltip
                            cursor={{ fill: '#1e293b', opacity: 0.4 }}
                            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                            formatter={(value: any, name: any) => {
                                // Map dataKey to label
                                const label = name === 'baseline' ? labels.secondaryLabel : labels.primaryLabel;
                                return [`${value}%`, label];
                            }}
                        />
                        <Legend
                            wrapperStyle={{ fontSize: '12px' }}
                            // @ts-ignore
                            payload={[
                                { value: labels.secondaryLabel, type: 'rect', id: 'baseline', color: '#64748b' },
                                { value: labels.primaryLabel, type: 'rect', id: 'intervention', color: '#06b6d4' }
                            ] as any}
                        />
                        <Bar dataKey="baseline" fill="#64748b" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="intervention" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
