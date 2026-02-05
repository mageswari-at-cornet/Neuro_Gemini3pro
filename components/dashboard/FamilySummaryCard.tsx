import { useState } from "react";
import { useSimulationStore } from "@/lib/store/simulation";
import { Bot, Sparkles, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

export function FamilySummaryCard() {
    const { parameters, intervention, baseline } = useSimulationStore();
    const [isOpen, setIsOpen] = useState(false);

    const isMothership = parameters.interventionType === 'primary';
    const strategyName = isMothership ? "Direct to Mothership" : "Drip & Ship";

    const coreSaved = intervention.penumbraSalvaged;
    const mrsImprovement = intervention.mrs02Probability - baseline.mrs02Probability;

    return (
        <div className={cn(
            "rounded-lg border overflow-hidden transition-all duration-300 ease-in-out",
            isOpen ? "bg-slate-900/80 border-indigo-500/30 shadow-lg shadow-indigo-900/10" : "bg-slate-900/40 border-slate-800 hover:border-slate-700"
        )}>

            {/* Header (Clickable) */}
            <div
                onClick={() => setIsOpen(!isOpen)}
                className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-800/50 transition-colors group"
            >
                <div className="flex items-center space-x-3">
                    <div className={cn(
                        "h-8 w-8 rounded-full flex items-center justify-center transition-colors",
                        isOpen ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/20" : "bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500/20"
                    )}>
                        <Bot size={18} />
                    </div>
                    <div>
                        <h2 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                            AI Family Summary
                        </h2>
                        {!isOpen && <p className="text-[10px] text-slate-400">Click to expand analysis</p>}
                    </div>
                </div>
                <div className="text-slate-500 group-hover:text-slate-300">
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
            </div>

            {/* Content (Collapsible) */}
            <div className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                isOpen ? "max-h-[500px] opacity-100 border-t border-slate-800/50" : "max-h-0 opacity-0"
            )}>
                <div className="p-4 pt-2 space-y-3 bg-slate-950/30">
                    <p className="text-sm text-slate-300 leading-relaxed">
                        Based on the patient&apos;s severe stroke (NIHSS {parameters.nihssScore}) and large occlusion,
                        switching to the <strong className="text-indigo-400">{strategyName}</strong> strategy appears effectively superior.
                    </p>
                    <p className="text-sm text-slate-300 leading-relaxed">
                        This approach is projected to save an additional <strong className="text-emerald-400">{coreSaved}cc of brain tissue</strong> compared
                        to the natural history. This significantly improves the chance of the patient returning to independent living
                        by <strong className="text-emerald-400">{mrsImprovement}%</strong>.
                    </p>

                    {/* Footer - Nice Look at Ending */}
                    <div className="bg-indigo-950/20 rounded-md p-3 mt-2 border border-indigo-500/10 flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <Sparkles size={14} className="text-indigo-400" />
                            <span className="text-xs font-medium text-indigo-200">AI Confidence: High</span>
                        </div>
                        <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">NeuroSim AI</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
