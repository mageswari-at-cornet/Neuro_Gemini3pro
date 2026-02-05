"use client";

import { Shell } from "@/components/layout/Shell";
import { Sidebar } from "@/components/layout/Sidebar";
import { ImpactStrip } from "@/components/layout/ImpactStrip";
import { CausalPanel } from "@/components/layout/CausalPanel";
import { TissueFateChart } from "@/components/charts/TissueFateChart";
import { OutcomeComparisonChart } from "@/components/charts/OutcomeComparisonChart";
import { UncertaintyFanChart } from "@/components/charts/UncertaintyFanChart";
import { ImagingCanvas } from "@/components/layout/ImagingCanvas";
import { FamilySummaryCard } from "@/components/dashboard/FamilySummaryCard";

import { useSimulationStore } from "@/lib/store/simulation";

export default function Home() {
  const { simulationMode } = useSimulationStore();

  return (
    <Shell
      sidebar={<Sidebar />}
      impactStrip={<ImpactStrip />}
      causalPanel={<CausalPanel />}
    >
      <div className="min-h-full flex flex-col space-y-4">
        {/* Imaging Canvas */}
        <div className="flex-1 min-h-[400px]">
          <ImagingCanvas />
        </div>

        {/* Real Data Viz */}
        <div className="h-[300px] grid grid-cols-2 gap-4">
          <div className="bg-slate-900/50 rounded-lg border flex flex-col border-slate-800 p-4">
            <TissueFateChart />
          </div>
          <div className="bg-slate-900/50 rounded-lg border flex flex-col border-slate-800 p-4">
            {simulationMode === 'monte-carlo' ? (
              <UncertaintyFanChart />
            ) : (
              <OutcomeComparisonChart />
            )}
          </div>
        </div>

        {/* Outcomes & AI Summary */}
        <div className="grid grid-cols-1 gap-4">
          <FamilySummaryCard />
        </div>

      </div>
    </Shell>
  );
}

