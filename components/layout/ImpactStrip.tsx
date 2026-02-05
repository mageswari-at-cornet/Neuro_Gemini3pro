"use client";

import { useSimulationStore, SCENARIO_OPTIONS } from "@/lib/store/simulation";
import { ArrowRight, TrendingDown, TrendingUp, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

// Helper for the sections
function ImpactSection({ title, value, colorClass, icon: Icon }: { title: string, value: string, colorClass: string, icon?: any }) {
    return (
        <div className="flex flex-col space-y-1">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">{title}</span>
            <div className="flex items-center space-x-2">
                {Icon && <Icon size={16} className={colorClass} />}
                <span className={cn("text-base font-bold font-mono", colorClass)}>{value}</span>
            </div>
        </div>
    );
}

export function ImpactStrip() {
    const { lastAction, baseline, intervention, activeScenario, parameters } = useSimulationStore();

    // Determine what to display:
    // 1. The last explicit user action (e.g. "Transfer Time +5m")
    // 2. OR the implict impact of the current Strategy vs Baseline (if no action yet)

    let displayAction = lastAction;

    if (!displayAction) {
        // Construct a "Default" action representing the strategy's value
        const scenarioConfig = SCENARIO_OPTIONS[activeScenario];
        // Determine label based on current intervention type (primary/secondary)
        const currentLabel = parameters.interventionType === 'primary'
            ? scenarioConfig.primaryLabel
            : scenarioConfig.secondaryLabel;

        const coreDelta = intervention.finalCoreVolume - baseline.finalCoreVolume;
        const mrsDelta = intervention.mrs02Probability - baseline.mrs02Probability;

        // Sentiment: Positive if Core shrinks OR Good Outcome increases
        const isPositive = coreDelta < 0 || mrsDelta > 0;

        displayAction = {
            input: currentLabel,
            mediator: `Final Core ${coreDelta > 0 ? '+' : ''}${coreDelta} cc`,
            outcome: `mRS 0-2 ${mrsDelta > 0 ? '+' : ''}${mrsDelta}%`,
            sentiment: isPositive ? 'positive' : 'negative'
        };
    }

    // Default icon selection based on text context or generic
    const InputIcon = require("lucide-react").Clock; // Dynamic require or just import?
    // Better to use imported icons.

    return (
        <div className="w-full flex justify-center py-2 pointer-events-none">
            <div className="pointer-events-auto flex items-center justify-between w-full max-w-3xl bg-slate-950/80 backdrop-blur-md border border-slate-800 rounded-xl p-4 shadow-2xl relative overflow-hidden group">



                {/* 1. YOU CHANGED */}
                <div className="flex-1 pl-4">
                    <ImpactSection
                        title="YOU CHANGED"
                        value={displayAction.input}
                        colorClass="text-neuro-cyan"
                        icon={TrendingUp} // Generic icon for now, or could map specific icons
                    />
                </div>

                <ArrowRight className="text-slate-700 w-5 h-5 mx-4" />

                {/* 2. AFFECTS */}
                <div className="flex-1">
                    <ImpactSection
                        title="AFFECTS"
                        value={displayAction.mediator}
                        colorClass="text-red-400"
                    // Assuming Core usually red. Could parse 'mediator' to decide color?
                    // For now hardcode red as in image.
                    />
                </div>

                <ArrowRight className="text-slate-700 w-5 h-5 mx-4" />

                {/* 3. OUTCOME IMPACT */}
                <div className="flex-1">
                    <ImpactSection
                        title="OUTCOME IMPACT"
                        value={displayAction.outcome}
                        colorClass="text-amber-500"
                        icon={TrendingUp}
                    />
                </div>

            </div>
        </div>
    );
}
