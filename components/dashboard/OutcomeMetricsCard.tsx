"use client";

import { useSimulationStore } from "@/lib/store/simulation";
import { cn } from "@/lib/utils";

// Outcome Row Helper
function OutcomeRow({ label, baseline, intervention, unit = '', inverse = false }: { label: string, baseline: number, intervention: number, unit?: string, inverse?: boolean }) {
    const delta = intervention - baseline;
    const isGood = inverse ? delta < 0 : delta > 0;
    const isNeutral = delta === 0;

    return (
        <div className="flex items-center justify-between py-2 border-b border-slate-800/50 last:border-0">
            <span className="text-xs text-slate-400 font-medium">{label}</span>
            <div className="flex items-center space-x-2">
                <span className="text-sm font-bold text-slate-200">{intervention}{unit}</span>
                {!isNeutral && (
                    <span className={cn(
                        "text-xs font-mono",
                        isGood ? "text-neuro-cyan" : "text-neuro-red"
                    )}>
                        {delta > 0 ? '+' : ''}{delta}{unit}
                    </span>
                )}
            </div>
        </div>
    );
}

export function OutcomeMetricsCard() {
    const { baseline, intervention } = useSimulationStore();

    return (
        <div className="bg-slate-900/50 rounded-lg border flex flex-col border-slate-800 p-4 h-full">
            <h3 className="text-sm font-bold text-slate-100 mb-4">Outcome Metrics</h3>

            <div className="space-y-1">
                <OutcomeRow label="mRS 0–2" baseline={baseline.mrs02Probability} intervention={intervention.mrs02Probability} unit="%" />
                <OutcomeRow label="Mortality" baseline={baseline.mortalityRisk} intervention={intervention.mortalityRisk} unit="%" inverse />
                <OutcomeRow label="sICH" baseline={baseline.sichRisk} intervention={intervention.sichRisk} unit="%" inverse />

                <div className="my-2 border-t border-slate-800/50" />

                <OutcomeRow label="Reperfusion" baseline={baseline.reperfusionRate} intervention={intervention.reperfusionRate} unit="%" />
                <OutcomeRow label="Final Core" baseline={baseline.finalCoreVolume} intervention={intervention.finalCoreVolume} unit=" cc" inverse />
                <OutcomeRow label="Penumbra Salvaged" baseline={baseline.penumbraSalvaged} intervention={intervention.penumbraSalvaged} unit=" cc" />

                <div className="my-2 border-t border-slate-800/50" />

                <OutcomeRow label="Time-to-Reperfusion" baseline={baseline.timeToReperfusion} intervention={intervention.timeToReperfusion} unit=" min" inverse />
            </div>
        </div>
    );
}
