"use client";

import { Clock, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useSimulationStore } from "@/lib/store/simulation";

export function Header() {
    const { parameters } = useSimulationStore();

    return (
        <header className="fixed top-0 left-0 right-0 h-16 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-6 z-50">
            {/* Left: Branding & Patient ID */}
            <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-3">
                    <div className="h-8 w-8 rounded-full bg-neuro-cyan/20 flex items-center justify-center text-neuro-cyan">
                        <User size={18} />
                    </div>
                    <div className="flex items-center space-x-4">
                        <h1 className="text-xl font-bold text-slate-100 leading-none tracking-tight">NeuroSim</h1>
                        <div className="h-4 w-px bg-slate-800" />
                        <div className="flex items-center space-x-3">
                            <span className="text-sm text-slate-400 font-mono tracking-wide">PT-2026-X89</span>
                            <span className="text-[10px] bg-slate-800 text-slate-500 px-1.5 py-0.5 rounded uppercase font-bold">
                                {parameters.patientAge}{parameters.patientSex}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Center: System Status or Impact Strip Placeholder */}
            <div className="flex-1 flex justify-center">
                {/* Impact Strip will anchor here */}
            </div>

            {/* Right: Timer & Tools */}
            <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-neuro-amber">
                    <Clock size={18} />
                    <span className="font-mono text-xl font-bold tracking-wider">02:14:00</span>
                    <span className="text-xs text-slate-500 font-medium">SINCE ONSET</span>
                </div>
                <div className="h-4 w-px bg-slate-800" />
                <div className="flex items-center space-x-2">
                    <ThemeToggle />
                </div>
            </div>
        </header>
    );
}
