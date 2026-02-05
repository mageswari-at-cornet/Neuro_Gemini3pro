# Product Requirements Document (PRD): NeuroSim

## 1. Executive Summary
NeuroSim is an advanced AI-powered stroke simulation platform designed for neurologists and stroke care teams. It simulates patient physiological responses to various interventions in real-time, providing predictive outcomes and causal analysis. The goal is to improve decision-making confidence in time-critical stroke scenarios.

## 2. Market Problem
Stroke is a time-sensitive emergency where "Time is Brain." Clinicians face high-pressure decisions (e.g., Drip & Ship vs. Mothership, IVT vs. EVT) with incomplete information. Current training and decision support tools lack dynamic, patient-specific simulation capabilities that show the *consequences* of clinical choices.

## 3. Objectives & Success Metrics
- **Objective**: Provide a realistic, interactive simulation environment.
- **Success Metric**: 90% of users report improved understanding of causal factors in stroke outcomes.
- **Metric**: Reduce decision-to-treatment time in simulated drill scenarios by 20%.

## 4. User Personas
- **Dr. Stroke (Neurologist)**: Needs accurate physiological modeling and reliable outcome predictions.
- **Emergency Physician**: Needs quick triaging support and routing advice.
- **Medical Student**: Needs to understand the 'why' behind protocols.

## 5. Patient Information Model (Comprehensive)
The application must store and process a detailed patient profile to drive the simulation engine.

### 5.1 Demographics
- **Patient ID**: Unique identifier (Anonymized).
- **Age**: Years (e.g., 65).
- **Gender**: Male/Female/Other.
- **Weight**: kg (Affects dosage).
- **Height**: cm.

### 5.2 Clinical Presentation (Vitals & Status)
- **Symptom Onset Time**: Timestamp (Critical for "Last Known Well").
- **NIHSS Score**: 0-42 (Baseline severity).
- **GCS (Glasgow Coma Scale)**: 3-15.
- **Blood Pressure**: Systolic/Diastolic (mmHg).
- **Heart Rate**: bpm.
- **Oxygen Saturation**: %.
- **Blood Glucose**: mg/dL.
- **Temperature**: Celsius.
- **Premorbid mRS**: 0-5 (Disability status before stroke).

### 5.3 Medical History (Risk Factors)
- **Hypertension**: Yes/No.
- **Atrial Fibrillation**: Yes/No.
- **Diabetes Mellitus**: Yes/No.
- **Previous Stroke/TIA**: Yes/No.
- **Anticoagulant Use**: Yes/No (Type: Warfarin, NOAC).
- **Smoker**: Yes/No.

### 5.4 Imaging Data
- **ASPECTS Score**: 0-10 (CT Clarity).
- **Collateral Score**: 0-5 (ASITN/SIR).
- **Core Volume**: cc (CBF < 30%).
- **Penumbra Volume**: cc (Tmax > 6s).
- **Mismatch Ratio**: Ratio of Penumbra/Core.
- **Occlusion Location**: ICA, M1, M2, Basilar.

### 5.5 Lab Results
- **INR**: (International Normalized Ratio).
- **Platelet Count**: /µL.
- **Creatinine**: mg/dL.

## 6. Functional Requirements

### 6.1 Simulation Engine
- **Deterministic Mode**: Runs single-path logic for educational baseline.
- **Monte Carlo Mode**: Runs 100+ variations to generate confidence intervals (P5, P50, P95).
- **Physics**: Models core growth rate based on time, collaterals, and recanalization status.

### 6.2 Visualization
- **Brain Imaging**: Display interactive CTP (CT Perfusion) maps showing Core (Red) vs. Penumbra (Green).
- **Causal Graph**: Visual node-link diagram showing how Action A -> Mediator B -> Outcome C.
- **Outcome Charts**: Fan charts for probability distributions over time.

### 6.3 Interventions
- **TPA (IV Thrombolysis)**: Apply if within 4.5h window and no contraindications.
- **EVT (Thrombectomy)**: Mechanical retrieval.
- **Routing**: Drip-and-Ship (Local) vs. Mothership (Comprehensive Center).

## 7. Non-Functional Requirements
- **Performance**: Simulation results must render < 200ms.
- **Reliability**: Deterministic runs must be reproducible.
- **Security**: No PHI (Protected Health Information) storage; simulation data only.
- **Compatibility**: Modern web browsers (Chrome, Edge, Safari).

## 8. UX/UI Requirements
- **Dark Mode**: Default for radiology-style viewing.
- **Critical Alerts**: Visual prominence for danger states (e.g., High Bleed Risk).
- **Responsive**: Specific focus on tablet/desktop for clinical workstations.
