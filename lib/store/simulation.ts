import { create } from 'zustand';

// --- Types ---

export type ScenarioId =
    | 'routing'      // Drip-and-Ship vs Mothership
    | 'bridging'     // IVT + EVT vs EVT Alone
    | 'imaging'      // Full vs Direct-to-Angio
    | 'tandem'       // Stent vs Balloon
    | 'largeCore'
    | 'wakeUp';

export const SCENARIOS: { id: ScenarioId; label: string; description: string }[] = [
    { id: 'routing', label: 'Routing Strategy', description: 'Drip-and-Ship vs. Mothership for LVO' },
    { id: 'bridging', label: 'Bridging Therapy', description: 'IV Thrombolysis + EVT vs. EVT Alone' },
    { id: 'imaging', label: 'Imaging Protocol', description: 'Full perfusion Imaging vs. Direct-to-Angio' },
    { id: 'tandem', label: 'Tandem Lesions', description: 'Acute Stenting vs. Balloon Angioplasty' },
    { id: 'largeCore', label: 'Large Core', description: 'EVT in large ischemic core (ASPECTS 3-5)' },
    { id: 'wakeUp', label: 'Wake-Up Stroke', description: 'Unknown onset time management' }
];

export interface SimulationParams {
    transferTime: number;          // Minutes
    doorToNeedleTime: number;      // Minutes
    doorToGroinTime: number;       // Minutes
    onsetToDoorTime: number;       // Minutes
    collateralScore: number;       // 0-5 (Good to Bad or ASITN)
    coreVolume: number;            // cc
    penumbraVolume: number;        // cc (At Risk)

    // Patient Specifics
    patientAge: number;
    patientSex: 'M' | 'F';
    nihssScore: number;
    systolicBP: number;            // mmHg
    occlusionLocation: string;     // e.g. M1, M2

    // Scenario Specifics
    interventionType: 'primary' | 'secondary'; // e.g. Drip&Ship vs Mothership
}

export const SCENARIO_OPTIONS: Record<ScenarioId, { primary: string; secondary: string; primaryLabel: string; secondaryLabel: string }> = {
    routing: { primary: 'mothership', secondary: 'dripShip', primaryLabel: 'Direct to Mothership', secondaryLabel: 'Drip & Ship' },
    bridging: { primary: 'bridging', secondary: 'evtAlone', primaryLabel: 'IVT + EVT', secondaryLabel: 'EVT Alone' },
    imaging: { primary: 'full', secondary: 'direct', primaryLabel: 'Full Perfusion', secondaryLabel: 'Direct to Angio' },
    tandem: { primary: 'stent', secondary: 'balloon', primaryLabel: 'Acute Stenting', secondaryLabel: 'Balloon Only' },
    largeCore: { primary: 'evt', secondary: 'medical', primaryLabel: 'Thrombectomy', secondaryLabel: 'Medical Mgmt' },
    wakeUp: { primary: 'treat', secondary: 'noTreat', primaryLabel: 'Intervention', secondaryLabel: 'No Intervention' }
};

export interface SimulationOutcomes {
    timeToReperfusion: number;     // Minutes
    finalCoreVolume: number;       // cc
    penumbraSalvaged: number;      // cc
    mrs02Probability: number;      // % Good Outcome
    mortalityRisk: number;         // %
    sichRisk: number;              // % (Bleed)
    reperfusionRate: number;       // %
}

export interface UncertaintyBands {
    timePoints: number[]; // Hours from onset
    p5: number[];   // 5th percentile (Worst case)
    p50: number[];  // Median
    p95: number[];  // 95th percentile (Best case)
}

// --- Causal System Types ---
export interface CausalNode {
    id: string;
    label: string;
    type: 'action' | 'mediator' | 'outcome';
    status: 'active' | 'neutral' | 'critical'; // active=selected path, critical=danger
    value?: string; // e.g. "+60min"
    x: number; // 0-100 relative pos
    y: number; // 0-100 relative pos
}

export interface CausalEdge {
    id: string;
    source: string;
    target: string;
    strength: 'strong' | 'medium' | 'weak';
    active: boolean;
}

export interface CausalGraph {
    nodes: CausalNode[];
    edges: CausalEdge[];
}

export interface LastAction {
    input: string;      // "Transfer Time +5m"
    mediator: string;   // "Core +12cc"
    outcome: string;    // "mRS -2%"
    sentiment: 'positive' | 'negative' | 'neutral';
}

interface SimulationState {
    // Mode
    simulationMode: 'deterministic' | 'monte-carlo';
    toggleSimulationMode: () => void;

    // Selection
    activeScenario: ScenarioId;
    setActiveScenario: (id: ScenarioId) => void;

    // Inputs
    parameters: SimulationParams;
    setParameter: (key: keyof SimulationParams, value: number | string, label?: string) => void;

    // Outputs (Derived)
    baseline: SimulationOutcomes;
    intervention: SimulationOutcomes;
    uncertainty: {
        baseline: UncertaintyBands | null;
        intervention: UncertaintyBands | null;
    };

    // Feedback
    lastAction: LastAction | null;

    // Explainability
    causalGraph: CausalGraph;

    // Actions
    runSimulation: (actionLabel?: string, prevParams?: SimulationParams) => void;
}

// --- Mock Physics Engine ---
// In a real app, this would be a separate WASM module or API call.
// Here we use a simple linear model for demonstration.

const calculateOutcomes = (params: SimulationParams, isIntervention: boolean, scenario: ScenarioId = 'routing'): SimulationOutcomes => {
    // Base logic: Time kills brain.
    // 1. Calculate Total Time
    let totalTime = params.onsetToDoorTime;

    if (isIntervention) {
        // Intervention Logic based on Scenario & Type
        if (scenario === 'routing') {
            if (params.interventionType === 'primary') {
                // Mothership: Direct to Groin
                totalTime += params.doorToGroinTime;
            } else {
                // Drip & Ship: Needle + Transfer + Groin
                totalTime += params.doorToNeedleTime + params.transferTime + (params.doorToGroinTime * 0.9);
            }
        }
        else if (scenario === 'bridging') {
            // Primary: IVT + EVT. Secondary: EVT Alone.
            if (params.interventionType === 'secondary') {
                // EVT Alone: Skip D2N
                totalTime += params.doorToGroinTime;
            } else {
                // Bridging: D2N + Groin
                totalTime += params.doorToGroinTime + 10;
            }
        }
        else if (scenario === 'imaging') {
            // Primary: Full (Slower). Secondary: Direct (Faster).
            if (params.interventionType === 'secondary') {
                totalTime += params.doorToGroinTime - 15; // Fast
            } else {
                totalTime += params.doorToGroinTime; // Standard
            }
        }
        else {
            // Default Fallback
            totalTime += params.doorToGroinTime;
        }
    } else {
        // Baseline / Conservative
        totalTime += 300;
    }

    // 2. Growth Rate (cc/min) - depends on collaterals
    // Poor collaterals (0) = Fast growth. Good (5) = Slow.
    const growthRate = (5 - params.collateralScore) * 0.5;

    // 3. Final Core
    const additionalGrowth = Math.max(0, growthRate * (totalTime / 60));
    const finalCore = Math.min(250, params.coreVolume + additionalGrowth);

    // Derived Metric: Penumbra Salvaged
    // Rough calc: (Initial Penumbra + Initial Core) - Final Core. 
    // Assuming 'penumbraVolume' param is the INITIAL penumbra volume (At Risk).
    const totalTissueAtRisk = params.coreVolume + params.penumbraVolume;
    const penumbraSalvaged = Math.max(0, totalTissueAtRisk - finalCore);

    // 4. Probabilities (mRS 0-2 drops as core grows)
    // Simple heuristic: 100% at 0cc -> 0% at 150cc
    const goodOutcome = Math.max(0, 90 - (finalCore / 1.5));

    const mortality = 5 + (finalCore / 3);

    return {
        timeToReperfusion: totalTime,
        finalCoreVolume: Math.round(finalCore),
        penumbraSalvaged: Math.round(penumbraSalvaged),
        mrs02Probability: Math.round(goodOutcome),
        mortalityRisk: Math.round(mortality),
        sichRisk: isIntervention ? 6 : 4, // Higher bleed risk with aggressive treatment
        reperfusionRate: isIntervention ? 85 : 40, // Mock: EVT vs Medical/IVT
    };
};

// --- Monte Carlo Engine ---
const generateConfidenceIntervals = (params: SimulationParams, isIntervention: boolean): UncertaintyBands => {
    const runs = 200;
    const timePoints = [0, 1, 2, 3, 4, 5, 6, 12, 24]; // Hours
    const results: number[][] = timePoints.map(() => []);

    for (let i = 0; i < runs; i++) {
        // Add noise to physiology
        const noiseCollaterals = Math.max(0, Math.min(5, params.collateralScore + (Math.random() - 0.5))); // +/- 0.5
        const noiseGrowth = (5 - noiseCollaterals) * 0.5 * (0.8 + Math.random() * 0.4); // +/- 20% speed

        // Calculate outcome at each time point
        timePoints.forEach((t, idx) => {
            // Simple logic: Probability of Good Outcome decays over time based on noise
            // This is a placeholder for the real mathematical model
            const decayBase = isIntervention ? 0.95 : 0.85; // Intervention holds value better
            const prob = 90 * Math.pow(decayBase, t) - (noiseGrowth * t * 2);
            results[idx].push(Math.max(0, Math.min(100, prob)));
        });
    }

    // Sort and extract percentiles
    const p5: number[] = [], p50: number[] = [], p95: number[] = [];
    results.forEach(timestepValues => {
        timestepValues.sort((a, b) => a - b);
        p5.push(timestepValues[Math.floor(runs * 0.05)]);
        p50.push(timestepValues[Math.floor(runs * 0.5)]);
        p95.push(timestepValues[Math.floor(runs * 0.95)]);
    });

    return { timePoints, p5, p50, p95 };
};

// --- Causal Logic Generator ---
const generateCausalGraph = (params: SimulationParams, isIntervention: boolean): CausalGraph => {
    // Simplified 3-layer DAG: Action -> Physiology -> Outcome
    const nodes: CausalNode[] = [
        // Layer 1: Action
        { id: 'decision', label: isIntervention ? 'MOTHERSHIP' : 'DRIP & SHIP', type: 'action', status: 'active', x: 20, y: 50 },

        // Layer 2: Physiology (Mediators)
        { id: 'time', label: 'TIME DELAY', type: 'mediator', status: isIntervention ? 'neutral' : 'critical', value: isIntervention ? 'Direct' : '+60m', x: 50, y: 30 },
        { id: 'collaterals', label: 'COLLATERALS', type: 'mediator', status: params.collateralScore > 3 ? 'neutral' : 'critical', value: `${params.collateralScore}/5`, x: 50, y: 70 },

        // Layer 3: Outcome
        { id: 'penumbra', label: 'PENUMBRA', type: 'outcome', status: 'neutral', x: 80, y: 50, value: 'Saved' }
    ];

    const edges: CausalEdge[] = [
        { id: 'e1', source: 'decision', target: 'time', strength: 'strong', active: true },
        { id: 'e2', source: 'decision', target: 'collaterals', strength: 'weak', active: true },
        { id: 'e3', source: 'time', target: 'penumbra', strength: 'strong', active: true },
        { id: 'e4', source: 'collaterals', target: 'penumbra', strength: 'strong', active: true }
    ];

    return { nodes, edges };
};

const INITIAL_PARAMS: SimulationParams = {
    transferTime: 60,
    doorToNeedleTime: 45,
    doorToGroinTime: 90,
    onsetToDoorTime: 134, // 02:14 = 134 mins
    collateralScore: 1.5, // User requested
    coreVolume: 45,     // User requested
    penumbraVolume: 120, // Default At Risk
    patientAge: 68,
    patientSex: 'M',
    nihssScore: 18,
    systolicBP: 150,
    occlusionLocation: 'M1',
    interventionType: 'primary',
};

export const useSimulationStore = create<SimulationState>((set, get) => ({
    activeScenario: 'routing',
    setActiveScenario: (id) => {
        set({ activeScenario: id });
        get().runSimulation();
    },

    simulationMode: 'deterministic',
    toggleSimulationMode: () => {
        const newMode = get().simulationMode === 'deterministic' ? 'monte-carlo' : 'deterministic';
        set({ simulationMode: newMode });
        get().runSimulation();
    },

    parameters: INITIAL_PARAMS,

    setParameter: (key, value, label) => {
        const prevParams = get().parameters;

        // optimistic update logic if needed, but for now just set
        set((state) => ({
            parameters: { ...state.parameters, [key]: value } as SimulationParams
        }));

        // Determine label format
        let actionLabel = label;

        // Only calculate delta for numeric params
        const usageKey = key as keyof SimulationParams;
        const paramValue = prevParams[usageKey];
        const isNumeric = typeof value === 'number' && typeof paramValue === 'number';

        if (!actionLabel) {
            // Fallback: Infer from key and delta
            if (isNumeric) {
                const delta = value - (paramValue as number);
                actionLabel = `${key} ${delta > 0 ? '+' : ''}${Math.round(delta)}`;
            } else {
                actionLabel = `${key} changed`;
            }
        } else {
            if (isNumeric) {
                const delta = value - (paramValue as number);
                // Append numeric delta if label is generic name
                actionLabel = `${label} ${delta > 0 ? '+' : ''}${Math.round(delta)}`;
            }
        }

        get().runSimulation(actionLabel, prevParams);
    },

    baseline: calculateOutcomes(INITIAL_PARAMS, false, 'routing'),
    intervention: calculateOutcomes(INITIAL_PARAMS, true, 'routing'),

    // Initialize empty uncertainty
    uncertainty: { baseline: null, intervention: null },

    lastAction: null,

    // Initialize Graph
    causalGraph: generateCausalGraph(INITIAL_PARAMS, true),

    runSimulation: (actionLabel, prevParams) => {
        const { parameters, simulationMode, activeScenario } = get();

        const base = calculateOutcomes(parameters, false, activeScenario);
        const intv = calculateOutcomes(parameters, true, activeScenario);

        // Calculate Delta for Impact Strip if action provided
        let lastAction: LastAction | null = null;
        if (actionLabel && prevParams) {
            const prevIntv = calculateOutcomes(prevParams, true, activeScenario);

            // Mediator: Core Volume Change
            const coreDelta = intv.finalCoreVolume - prevIntv.finalCoreVolume;
            const mediatorText = `Core ${coreDelta > 0 ? '+' : ''}${coreDelta}cc`;

            // Outcome: mRS Change
            const mrsDelta = intv.mrs02Probability - prevIntv.mrs02Probability;
            const outcomeText = `Good Outcome ${mrsDelta > 0 ? '+' : ''}${mrsDelta}%`;

            // Sentiment
            // Positive if Core SCHRUNK (delta < 0) or Good Outcome GREW (delta > 0)
            const isPositive = coreDelta < 0 || mrsDelta > 0;
            // Also consider bad things: if core grew, unique.
            // Simplified:
            const sentiment = isPositive ? 'positive' : 'negative';

            lastAction = {
                input: actionLabel,
                mediator: mediatorText,
                outcome: outcomeText,
                sentiment
            };
        }

        let uncertaintyData: { baseline: UncertaintyBands | null; intervention: UncertaintyBands | null } = { baseline: null, intervention: null };

        if (simulationMode === 'monte-carlo') {
            uncertaintyData = {
                baseline: generateConfidenceIntervals(parameters, false),
                intervention: generateConfidenceIntervals(parameters, true)
            };
        }

        set({
            baseline: base,
            intervention: intv,
            uncertainty: uncertaintyData as any,
            lastAction: lastAction || get().lastAction, // Keep last action if this run triggered by something else (e.g. mode switch)
            causalGraph: generateCausalGraph(parameters, true) // Always show intervention path for now
        });
    }
}));
