import { useSimulationStore } from "@/lib/store/simulation";
import { cn } from "@/lib/utils";
import { OutcomeMetricsCard } from "@/components/dashboard/OutcomeMetricsCard";

// Progress Bar Helper
function InsightProgress({ label, value, colorClass }: { label: string, value: number, colorClass: string }) {
    return (
        <div className="space-y-1">
            <div className="flex justify-between text-[10px] uppercase text-slate-500 font-bold tracking-wider">
                <span>{label}</span>
            </div>
            <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div
                    className={cn("h-full rounded-full", colorClass)}
                    style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
                />
            </div>
        </div>
    );
}

// Badge Helper
function PhenotypeBadge({ label, value, variant = 'default' }: { label?: string, value: string | number, variant?: 'default' | 'outline' | 'accent' }) {
    return (
        <div className={cn(
            "px-3 py-1.5 rounded-full text-xs font-medium border flex items-center justify-center space-x-2",
            variant === 'default' && "bg-slate-800 border-slate-700 text-slate-200",
            variant === 'outline' && "bg-transparent border-slate-700 text-slate-400",
            variant === 'accent' && "bg-indigo-900/30 border-indigo-800 text-indigo-300"
        )}>
            {label && <span className="text-slate-500 mr-1">{label}</span>}
            <span>{value}</span>
        </div>
    );
}

export function CausalPanel() {
    const { parameters, baseline, intervention } = useSimulationStore();

    // Derived visualization values (mocked for demo visuals based on params)
    const coreGrowthSpeed = (5 - parameters.collateralScore) * 20; // 0-100 scale rough
    const reperfusionDiff = 60; // Fixed for demo
    const hemorrhageRisk = 40; // Fixed for demo

    return (
        <div className="h-full flex flex-col glass-panel border-t border-t-slate-800 lg:border-t-0 lg:border-l lg:border-l-slate-800 bg-slate-950 relative">

            <div className="flex-1 p-4 flex flex-col space-y-4 overflow-y-auto">

                {/* 1. Patient Phenotype Panel */}
                <div className="rounded-xl bg-slate-900/50 border border-slate-800 p-5 space-y-6">
                    <h3 className="text-sm font-bold text-slate-100">Patient Phenotype</h3>

                    {/* Badges Grid */}
                    <div className="flex flex-wrap gap-2">
                        <PhenotypeBadge value={`Age ${parameters.patientAge}`} />
                        <PhenotypeBadge value={`Sex ${parameters.patientSex}`} />
                        <PhenotypeBadge value={`NIHSS ${parameters.nihssScore}`} />

                        <PhenotypeBadge value={`Occlusion ${parameters.occlusionLocation}`} />
                        <PhenotypeBadge value={`Collateral ${parameters.collateralScore}`} variant="accent" />

                        <PhenotypeBadge value={`Core ${parameters.coreVolume} cc`} variant="accent" />
                        <PhenotypeBadge value={`At Risk ${parameters.penumbraVolume} cc`} />

                        <PhenotypeBadge value={`SBP ${parameters.systolicBP}`} />
                        <PhenotypeBadge value={`Onset 2h 14m`} />
                    </div>

                    {/* Progress Bars */}
                    <div className="space-y-4 pt-2">
                        <InsightProgress label="Core Growth Speed" value={coreGrowthSpeed} colorClass="bg-neuro-cyan" />
                        <InsightProgress label="Reperfusion Difficulty" value={reperfusionDiff} colorClass="bg-cyan-600" />
                        <InsightProgress label="Hemorrhage Vulnerability" value={hemorrhageRisk} colorClass="bg-cyan-400" />
                    </div>

                    {/* Alerts */}
                    <div className="space-y-2">
                        {parameters.coreVolume > 70 && (
                            <div className="bg-amber-950/40 border border-amber-900/50 rounded p-2 flex items-center justify-center text-amber-500 text-xs font-bold">
                                Large core phenotype risk flagged
                            </div>
                        )}
                        {parameters.collateralScore < 2 && (
                            <div className="bg-amber-950/40 border border-amber-900/50 rounded p-2 flex items-center justify-center text-amber-500 text-xs font-bold">
                                Poor collateral status: time sensitive
                            </div>
                        )}
                    </div>
                </div>

                {/* 2. Outcome Metrics Panel (Replaces AI Summary) */}
                <div className="flex-1">
                    <OutcomeMetricsCard />
                </div>
            </div>
        </div>
    );
}
