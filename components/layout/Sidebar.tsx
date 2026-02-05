"use client";

import { useSimulationStore, SCENARIOS, SCENARIO_OPTIONS, ScenarioId } from "@/lib/store/simulation";
import * as RadixSlider from "@radix-ui/react-slider";
import * as Switch from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";

// Simple Slider Wrapper
function ClinicalSlider({
    label,
    value,
    onChange,
    min = 0,
    max = 120,
    unit = "min"
}: {
    label: string,
    value: number,
    onChange: (v: number) => void,
    min?: number,
    max?: number,
    unit?: string
}) {
    return (
        <div className="space-y-3">
            <div className="flex justify-between items-center">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</label>
                <span className="text-xs font-bold text-neuro-cyan tabular-nums">{value} <span className="text-[10px] text-slate-500 font-normal">{unit}</span></span>
            </div>
            <RadixSlider.Root
                className="relative flex items-center select-none touch-none w-full h-5"
                value={[value]}
                max={max}
                min={min}
                step={1}
                onValueChange={(vals) => onChange(vals[0])}
            >
                <RadixSlider.Track className="bg-slate-800 relative grow rounded-full h-[3px]">
                    <RadixSlider.Range className="absolute bg-neuro-cyan rounded-full h-full" />
                </RadixSlider.Track>
                <RadixSlider.Thumb
                    className="block w-3 h-3 bg-slate-100 shadow-[0_0_10px_rgba(6,182,212,0.5)] rounded-full hover:bg-white focus:outline-none focus:ring-2 focus:ring-neuro-cyan/50 transition-transform active:scale-110"
                    aria-label={label}
                />
            </RadixSlider.Root>
        </div>
    );
}

// Strategy Toggle Radio Group
function StrategyToggle({
    scenario
}: {
    scenario: ScenarioId
}) {
    const { parameters, setParameter } = useSimulationStore();
    const options = SCENARIO_OPTIONS[scenario];

    return (
        <div className="space-y-3 pt-2">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                {scenario === 'routing' ? 'Routing Strategy' :
                    scenario === 'bridging' ? 'Treatment Strategy' :
                        scenario === 'imaging' ? 'Imaging Pathway' : 'Strategy'}
            </label>
            <div className="space-y-2">
                {/* Option 1: Primary (Usually the 'Intervention') */}
                <div
                    onClick={() => setParameter('interventionType', 'primary' as any, options.primaryLabel)}
                    className="flex items-center space-x-3 cursor-pointer group"
                >
                    <div className={cn(
                        "w-4 h-4 rounded-full border flex items-center justify-center transition-colors",
                        parameters.interventionType === 'primary' ? "border-neuro-cyan" : "border-slate-700 group-hover:border-slate-500"
                    )}>
                        {parameters.interventionType === 'primary' && <div className="w-2 h-2 rounded-full bg-neuro-cyan" />}
                    </div>
                    <span className={cn("text-sm transition-colors", parameters.interventionType === 'primary' ? "text-white" : "text-slate-400")}>{options.primaryLabel}</span>
                </div>

                {/* Option 2: Secondary */}
                <div
                    onClick={() => setParameter('interventionType', 'secondary' as any, options.secondaryLabel)}
                    className="flex items-center space-x-3 cursor-pointer group"
                >
                    <div className={cn(
                        "w-4 h-4 rounded-full border flex items-center justify-center transition-colors",
                        parameters.interventionType === 'secondary' ? "border-neuro-cyan" : "border-slate-700 group-hover:border-slate-500"
                    )}>
                        {parameters.interventionType === 'secondary' && <div className="w-2 h-2 rounded-full bg-neuro-cyan" />}
                    </div>
                    <span className={cn("text-sm transition-colors", parameters.interventionType === 'secondary' ? "text-white" : "text-slate-400")}>{options.secondaryLabel}</span>
                </div>
            </div>
        </div>
    );
}

export function Sidebar() {
    const { parameters, setParameter, activeScenario, setActiveScenario, simulationMode, toggleSimulationMode } = useSimulationStore();

    // Helper for non-numeric params
    const setStringParam = (key: string, val: string) => {
        useSimulationStore.setState(state => ({
            parameters: { ...state.parameters, [key]: val } as any
        }));
        useSimulationStore.getState().runSimulation();
    };

    return (
        <div className="flex flex-col h-full bg-slate-950 border-r border-slate-800">

            {/* Top Section: Scenario Dropdown */}
            <div className="p-6 border-b border-slate-800 bg-slate-900/10 space-y-4">
                <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 block">Protocol Scenario</label>
                    <div className="relative group">
                        <select
                            value={activeScenario}
                            onChange={(e) => setActiveScenario(e.target.value as any)}
                            className="w-full appearance-none bg-slate-950 text-neuro-cyan text-sm font-bold border border-slate-800 rounded p-3 pr-8 hover:border-neuro-cyan/50 focus:outline-none focus:border-neuro-cyan transition-colors cursor-pointer shadow-sm uppercase tracking-wide"
                        >
                            {SCENARIOS.map((s) => (
                                <option key={s.id} value={s.id}>{s.label}</option>
                            ))}
                        </select>
                        {/* Custom Arrow */}
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                            <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-neuro-cyan rotate-90" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Middle Section: Intervention Levers */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8 animate-in fade-in duration-500">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800/50">
                    <h3 className="text-sm font-bold text-slate-100">Intervention Levers</h3>
                </div>

                <div className="space-y-8">
                    {/* 1. Strategy Selector */}
                    <StrategyToggle scenario={activeScenario} />

                    {/* 2. Scenario Specific Sliders */}
                    {activeScenario === 'routing' && (
                        <section className="space-y-5 pt-2">
                            <div className="space-y-4 pt-4 border-t border-slate-800/50">
                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Transfer Delay (Min)</span>
                                <ClinicalSlider label="" value={parameters.transferTime} onChange={(v) => setParameter('transferTime', v, 'Transfer Delay')} min={0} max={120} />
                            </div>

                            <div className="space-y-4">
                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Door-to-Groin (Min)</span>
                                <ClinicalSlider label="" value={parameters.doorToGroinTime} onChange={(v) => setParameter('doorToGroinTime', v, 'Mothership D2G')} min={25} max={120} />
                            </div>

                            <div className="space-y-4">
                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">IVT Workflow Delay (Min)</span>
                                <ClinicalSlider label="" value={parameters.doorToNeedleTime} onChange={(v) => setParameter('doorToNeedleTime', v, 'IVT Delay')} min={0} max={20} />
                            </div>
                        </section>
                    )}

                    {activeScenario === 'bridging' && (
                        <section className="space-y-5 pt-2">
                            <div className="space-y-4 pt-4 border-t border-slate-800/50">
                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Door-to-Needle (Min)</span>
                                <ClinicalSlider label="" value={parameters.doorToNeedleTime} onChange={(v) => setParameter('doorToNeedleTime', v, 'IVT Delay')} min={0} max={60} />
                            </div>
                            <div className="p-3 bg-slate-900 border border-slate-800 rounded text-xs text-slate-400">
                                <span className="text-neuro-amber font-bold">Note:</span> Adjusting IVT time impacts the bridging benefit window.
                            </div>
                        </section>
                    )}

                    {activeScenario === 'imaging' && (
                        <section className="space-y-5 pt-2">
                            <div className="space-y-4 pt-4 border-t border-slate-800/50">
                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Processing Time</span>
                                <ClinicalSlider label="" value={parameters.transferTime} onChange={(v) => setParameter('transferTime', v, 'Imaging Time')} max={60} />
                            </div>
                        </section>
                    )}

                    {activeScenario === 'tandem' && (
                        <section className="space-y-5 pt-2">
                            <div className="space-y-4 pt-4 border-t border-slate-800/50">
                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Stent Deployment Time</span>
                                <ClinicalSlider label="" value={parameters.doorToGroinTime} onChange={(v) => setParameter('doorToGroinTime', v, 'Stent Time')} min={30} max={120} />
                            </div>
                        </section>
                    )}

                    {activeScenario === 'largeCore' && (
                        <section className="space-y-5 pt-2">
                            <ClinicalSlider label="Baseline Core Volume" value={parameters.coreVolume} onChange={(v) => setParameter('coreVolume', v, 'Baseline Core')} min={50} max={150} unit="cc" />
                            <ClinicalSlider label="Time from Onset" value={parameters.onsetToDoorTime} onChange={(v) => setParameter('onsetToDoorTime', v, 'Time from Onset')} max={1440} unit="min" />
                        </section>
                    )}

                    {activeScenario === 'wakeUp' && (
                        <section className="space-y-5 pt-2">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Mismatch Strength</label>
                                <div className="grid grid-cols-3 gap-2">
                                    {['Mild', 'Mod', 'Strong'].map((m) => (
                                        <button
                                            key={m}
                                            onClick={() => setStringParam('mismatch', m)}
                                            className={cn(
                                                "px-2 py-1 text-xs font-bold rounded border transition-colors",
                                                // Mock active state logic strictly for UI demo since mismatch param isn't fully wired in store yet
                                                m === 'Strong' ? "bg-neuro-cyan text-slate-900 border-neuro-cyan" : "bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-600"
                                            )}
                                        >
                                            {m}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <ClinicalSlider label="Mismatch Ratio (Proxy)" value={parameters.collateralScore} onChange={(v) => setParameter('collateralScore', v, 'Mismatch Ratio')} min={0} max={5} unit="ratio" />
                        </section>
                    )}
                </div>
            </div>

            {/* Footer Actions */}
            <div className="p-4 border-t border-slate-800 bg-slate-900/50 space-y-3">
                <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-500 uppercase">Uncertainty Mode</span>
                    <Switch.Root
                        checked={simulationMode === 'monte-carlo'}
                        onCheckedChange={toggleSimulationMode}
                        className={cn(
                            "w-[32px] h-[18px] rounded-full relative bg-slate-800 outline-none cursor-pointer data-[state='checked']:bg-neuro-cyan"
                        )}
                    >
                        <Switch.Thumb className="block w-[14px] h-[14px] bg-white rounded-full transition-transform duration-100 translate-x-0.5 will-change-transform data-[state='checked']:translate-x-[17px] mt-[2px]" />
                    </Switch.Root>
                </div>

                <button
                    onClick={() => useSimulationStore.getState().runSimulation()}
                    className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs font-bold uppercase tracking-wider transition-colors"
                >
                    Reset Parameters
                </button>
            </div>
        </div>
    );
}
