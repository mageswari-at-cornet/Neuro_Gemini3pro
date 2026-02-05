import { ReactNode } from "react";
import { Header } from "./Header";
import { cn } from "@/lib/utils";

interface ShellProps {
    sidebar: ReactNode;
    impactStrip: ReactNode;
    causalPanel: ReactNode;
    children: ReactNode; // The Main Clinical Canvas
}

export function Shell({ sidebar, impactStrip, causalPanel, children }: ShellProps) {
    return (
        <div className="min-h-screen w-screen bg-slate-950 text-slate-50 flex flex-col">
            {/* Zone A: Header (Sticky) */}
            <div className="sticky top-0 z-50">
                <Header />
            </div>

            {/* Main Content Grid (3 Columns) - No fixed height */}
            <main className="flex-1 grid grid-cols-1 lg:grid-cols-[280px_1fr_320px] pt-16">

                {/* Zone B: Sidebar (Left) */}
                <aside className="border-r border-slate-800 bg-slate-950 hidden lg:block z-20 min-h-[calc(100vh-64px)]">
                    {sidebar}
                </aside>

                {/* Center Zone */}
                <div className="flex flex-col min-w-0 z-10 w-full">
                    {/* Zone C: Impact Strip (Top of Center) */}
                    <div className="flex-none w-full relative z-30 pointer-events-none">
                        {impactStrip}
                    </div>

                    {/* Zone D: Clinical Canvas */}
                    <section className="flex-1 p-4 pb-4">
                        {children}
                    </section>
                </div>

                {/* Zone E: Causal Panel (Right) */}
                <aside className="border-l border-slate-800 bg-slate-900/50 backdrop-blur-sm hidden lg:block z-20 min-h-[calc(100vh-64px)]">
                    {causalPanel}
                </aside>
            </main>
        </div>
    );
}
