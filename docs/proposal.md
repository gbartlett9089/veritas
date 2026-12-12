# Veritas — Autonomous AI Investigation Engine

**Project proposal | December 2026**

> Can we engineer an AI system that knows when not to trust its own data?

## Executive summary

Veritas is a proposed open-source research and engineering project exploring whether a structured investigative harness can make existing AI agents more reliable at discovering, diagnosing and resolving unfamiliar data integrity failures. Instead of training a foundation model, the project studies the interaction between model intelligence, investigative policy, verification and execution infrastructure.

### The experience

A user opens an investigation playground, selects a mystery dataset, and watches an agent inspect evidence, propose competing explanations, run computational tests and reach a supported conclusion or abstain. A hidden answer key reveals whether the agent was correct. Different agent strategies can be run side by side, with cost, latency and accuracy tracked.

### Research objectives

| Objective | Question |
| --- | --- |
| Generalization | Can a principle-driven investigation process uncover corruption mechanisms not anticipated during development? |
| Reliability | Can execution recover from partial failures without repeating completed work or accepting invalid outputs? |
| Economics | Can adaptive allocation lower cost per correct result under comparable budgets? |
| Calibration | Can the agent recognize insufficient evidence and avoid false certainty? |

### Portfolio positioning

A practical demonstration of AI systems engineering, applied research, evaluation design, distributed execution and technical product ownership. Initial domain: off-grid energy telemetry. Later validation: biological screening or other scientific datasets.

**Status:** Proposed design, not implemented or benchmarked. Working title: Veritas.

## 1. Product and data

### A detective playground for data

Start in a familiar domain with controlled ground truth; expand into science only after the investigative approach has been measured.

### Example case: The impossible energy balance

An energy dataset appears to show that solar production, generator input, household consumption and battery state do not reconcile. The agent is not told whether the data is corrupted, the system has a real fault, or the measurements are within tolerance. It investigates independent measurements and tests alternative explanations.

**Illustrative outcome:** An agent identifies a time synchronization error by comparing sensor streams and testing whether a consistent offset restores the expected energy balance. This is a demo concept, not a measured result.

### Domain simulator

```text
Solar + generator energy = load energy + change in stored energy + losses
```

Generate realistic telemetry using simplified physical constraints, charge/discharge efficiencies, varying loads, measurement noise, sampling intervals and operating conditions. Define measurement boundaries consistently. The simulator records the underlying state, then emits observations that may be incomplete or corrupted.

| Candidate case | What the agent must resolve |
| --- | --- |
| Impossible state of charge | Reported SOC increases without a plausible energy source. |
| Sensor drift | Independent voltage or current readings gradually diverge. |
| Timestamp offset | Measurements appear inconsistent until time alignment is tested. |
| Unit mismatch | Reported values disagree with dimensional relationships. |
| Missing or duplicated readings | Data gaps or duplication distort integrated energy totals. |
| Clean / ambiguous cases | No injected fault, or insufficient evidence for a unique diagnosis. |

### Data generation and isolation

Use seeded corruption strategies, immutable source data and a private manifest describing affected records, transformations and recoverability. Keep the manifest, seed and generator internals outside the agent workspace. Include real system faults separately from data errors so the agent cannot assume every anomaly is corruption.

## 2. Technical design

### Architecture and execution model

```mermaid
flowchart TD
    A["Case generator<br/>Simulator + seeded corruption"] --> B["Investigation engine<br/>Observe / hypothesize / test / challenge"]
    B --> C["Tools and evidence<br/>Read-only data + Python sandbox"]
    B --> D["Structured findings<br/>Diagnosis, evidence, uncertainty"]
    D --> E["Independent evaluator<br/>Score against ground truth"]
    F["Private answer key<br/>Evaluator access only"] -.-> E
    E --> G["Experiment analytics + durable state<br/>Cost, accuracy, recovery, artifacts, versioned traces"]
```

### Investigation lifecycle

| Stage | Responsibility |
| --- | --- |
| Observe | Inspect evidence, schemas and relationships; establish expected invariants. |
| Hypothesize | Propose competing explanations and identify missing evidence. |
| Test | Run targeted computations, statistical checks and data queries. |
| Challenge | Attempt to falsify the leading explanation and test alternatives. |
| Decide | Submit structured findings, continue within budget, escalate or abstain. |

### Adaptive execution policy

Begin with a single model and explicit, general-purpose investigative stages. Later route based on measurable signals: failed tool calls, unresolved hypotheses, evidence conflicts, cost and remaining budget. Avoid hard-coded corruption checklists in the generalization arm.

### Durability and safety

Persist checkpoints, model/tool metadata, artifact hashes and budget reservations. Use read-only data access, sandboxed computation, timeouts and resource limits. Retry idempotent steps; reconcile uncertain tool results before resuming. Keep the evaluator isolated from agent access.

## 3. Experimental methodology

### Proving generalization

The central hypothesis is that principle-driven investigation improves detection and diagnosis of withheld failure mechanisms, not merely familiar checklist items.

| Experimental arm | What it establishes |
| --- | --- |
| A / Deterministic checks | Non-LLM baseline using statistics and physical invariants. |
| B / Native agent | Same tools and model with a basic analysis objective. |
| C / Checklist agent | Explicit guidance on known failure mechanisms. |
| D / Investigative agent | General principles and structured hypothesis testing, without a failure checklist. |
| E / Adaptive harness | Investigative policy plus model routing and independent verification. |

### Evaluation split

| Split | Purpose |
| --- | --- |
| Development | Known corruption families; use for prompt and policy iteration. |
| Held-out instances | New seeds and base datasets using familiar mechanisms. |
| Held-out mechanisms | Entire corruption families excluded from development; ideally authored independently after the policy is frozen. |
| Clean and ambiguous | Valid data and cases that cannot be uniquely solved from available evidence. |

### Controls and rigor

Use identical case inputs, tools, comparable compute budgets and model versions across relevant arms. Keep source datasets disjoint across splits. Repeat stochastic runs, record prompts and configuration hashes, report uncertainty and evaluate ablations (e.g., remove hypothesis testing or verification). Compare cost–accuracy trade-offs rather than claiming a gain from extra inference alone.

### Independent grading

Score structured outputs against the hidden manifest: detection, affected records, diagnosis, correction error, evidence validity and appropriate abstention. Use executable checks where possible. For open-ended diagnoses, define accepted equivalent causal explanations and require verifiable evidence; separately report any human or LLM judgment used.

**Initial scale:** Approximately 30–50 cases for debugging and baseline experiments; expand the held-out suite before drawing strong conclusions.

## 4. Engineering plan

### Scope, stack and milestones

Build the smallest system that tests the research hypothesis. Add distributed infrastructure only when demonstrated limitations justify it.

| Layer | Recommended starting point |
| --- | --- |
| Runtime and API | TypeScript / Node.js; OpenAI Agents SDK; typed provider adapters. |
| Scientific tools | Python, NumPy, SciPy and Polars; isolated execution. |
| Evaluation and storage | Seeded case generator; deterministic scoring; local files or SQLite initially; PostgreSQL as needed. |
| Playground | Next.js / React, Tailwind and data visualization. |
| Reliability and observability | Structured traces; Docker; OpenTelemetry and Temporal only when needed. |
| Testing | Vitest, Pytest, GitHub Actions; versioned benchmark fixtures. |

### Incremental delivery roadmap

| Milestone | Deliverable / exit criterion |
| --- | --- |
| 1 / Mystery generator | Simulator, five corruption strategies, clean cases and hidden answer keys; evaluator passes known fixtures. |
| 2 / First investigator | One model, computational tools and baseline runs; costs and structured findings recorded. |
| 3 / Generalization experiment | Compare native, checklist and principle-driven policies on held-out mechanisms. |
| 4 / Playground | Interactive investigation traces, evidence viewer and benchmark comparisons. |
| 5 / Runtime improvements | Introduce routing, durable checkpoints, concurrency and injected failures where warranted. |
| 6 / Publish and extend | Reproducible experiments, research write-up, limitations and a second domain. |

**Out of scope for the initial prototype:** Model training, Kubernetes, multi-agent collaboration, live lab automation, and a full-scale production platform.

## 5. Research output

### A project worth showing

The deliverable is not simply an orchestration framework. It is a reproducible investigation of what actually improves agent performance.

### Metrics to publish

| Metric | Interpretation |
| --- | --- |
| Correct resolution rate | Fraction of cases with an evidence-supported correct outcome; report by split. |
| False positives / abstention | Clean-case false alarms and appropriate abstention on underdetermined cases. |
| Cost per correct outcome | Total measured inference and compute spend divided by correctly resolved cases; include retries. |
| Latency and recovery | Time to resolution, recovery rate, repeated work and invalid/duplicate outputs under faults. |
| Generalization gap | Difference between familiar and withheld mechanism performance; report uncertainty. |

### External datasets and research references

- [GDSC](https://cellmodelpassports.sanger.ac.uk/downloads/gdsc) — Raw biological screening data.
- [NASA Telemanom](https://github.com/khundman/telemanom) — Labeled spacecraft telemetry anomalies.
- [UCI AI4I](https://archive.ics.uci.edu/dataset/601/ai4i) — Industrial predictive maintenance data.
- [Gamow ScreenBench](https://gamowlabs.com/screenbench-agents-miss-hidden-errors) — Related scientific benchmark; full tasks and keys private.

External datasets may not include causal ground truth; verify licensing and obtain domain review before making scientific claims. ScreenBench access is optional and not assumed.

### Employer-facing deliverables

Open-source repository with a runnable demo; benchmark generator and reproducibility instructions; architecture and security decisions; baseline and ablation results; fault-injection tests; research journal and short recorded walkthrough. Publish negative findings as well as successes.

### Longer-term research direction

Collect independently verified investigation trajectories as potential training data. Explore whether fine-tuning or distillation can internalize verification behaviors and simplify the harness. Test the resulting model on new failure mechanisms; generalization is a hypothesis, not a guaranteed consequence of training.

> **Success means demonstrating a measurable insight about reliable autonomous intelligence, even if the original hypothesis is not supported.**
