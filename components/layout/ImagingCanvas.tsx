"use client";


import { Maximize2, Settings2 } from 'lucide-react';
import Image from 'next/image';
import { useSimulationStore } from '@/lib/store/simulation';


export function ImagingCanvas() {
    const { parameters, simulationMode } = useSimulationStore();

    // Mock visuals - In a real app these would be actual DICOM canvases
    // We simulate the "Core" visual growing based on simulation parameters
    const coreSize = parameters.coreVolume * 1.5; // Scale for visual

    return (
        <div className="flex-1 bg-slate-950 rounded-lg border border-slate-800 flex flex-col min-h-[400px] overflow-hidden relative group">

            {/* Toolbar */}
            <div className="h-10 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between px-3">
                <div className="flex items-center space-x-4">
                    <span className="text-xs font-bold text-slate-400">SERIES: <span className="text-slate-200">CT PERFUSION</span></span>
                    <div className="h-4 w-px bg-slate-700" />

                    <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-neuro-red rounded-full animate-pulse" />
                            <span className="text-[10px] text-slate-300 font-mono font-bold">CORE: {parameters.coreVolume}cc</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                            <span className="text-[10px] text-slate-300 font-mono font-bold">PENUMBRA: {Math.round(parameters.coreVolume * 3.2)}cc</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center space-x-2">
                    <Settings2 className="w-4 h-4 text-slate-500 hover:text-slate-300 cursor-pointer" />
                    <Maximize2 className="w-4 h-4 text-slate-500 hover:text-slate-300 cursor-pointer" />
                </div>
            </div>

            {/* Viewports Grid */}
            <div className="flex-1 bg-black relative flex items-center justify-center overflow-hidden">
                <Image
                    src="/assets/ctp_scan.jpg"
                    alt="CT Perfusion Scan"
                    fill
                    className="object-contain opacity-90"
                />
            </div>



        </div>
    );
}
