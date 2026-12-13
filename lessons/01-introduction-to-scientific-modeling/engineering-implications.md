# Lesson 01: Provisional engineering implications

**Status:** Provisional. These items are **not** finalized requirements, schemas, algorithms, frameworks, or infrastructure decisions. They record capabilities suggested by Lesson 01 material through Foundational Concept 2 (Part 1), subject to further domain education and architectural review.

## Proposed conceptual research lifecycle

This diagram describes **investigation behavior at a conceptual level**, not a committed software architecture or class diagram.

```mermaid
flowchart TD
    A[Observe system] --> B[Generate competing hypotheses]
    B --> C[Evaluate physical plausibility]
    C --> D[Assess identifiability]
    D --> E[Design informative experiment]
    E --> F[Execute experiment]
    F --> G[Evaluate evidence]
    G --> H[Update models and conclusions]
    H --> A
```

**Interpretation:** Each step may fail closed—for example, returning “insufficient evidence” when identifiability is poor or when predictions disagree with observations in multiple incompatible ways. Automation is optional and unspecified here.

## Capability summary

| ID | Proposed capability |
| --- | --- |
| SCI-001 | Distinguish established physical principles from modeling assumptions; apply principles relative to explicit boundaries. |
| SCI-002 | Generate competing hypotheses for discrepancies (dissipation, boundary error, omission, measurement corruption). |
| SCI-003 | Evaluate aggregate and subsystem-level physical plausibility and effect direction. |
| SCI-004 | Refine or aggregate subsystem representations as scientific purpose requires. |
| SCI-005 | Recognize unidentifiable faults invisible to aggregate reconciliation alone. |
| SCI-006 | Propose measurement locations that discriminate explanations, not only more samples. |
| SCI-007 | Trace boundaries, observations, assumptions, residuals, and conclusions together. |
| SCI-008 | Communicate incomplete energy accounting and validity limits. |
| SCI-009 | Separate discrepancy localization from mechanistic or causal claims. |
| SCI-010 | Separate stored-energy estimates, interface meters, and simulator ground truth. |
| SCI-011 | Surface omitted crossings, ambiguous meter placement, calibration, and internal accumulation. |
| SCI-012 | Preserve ground-truth isolation; corrupted observations are not ground truth. |

---

### SCI-001: Distinguish principles from assumptions

**Description.** Represent conservation laws, unit constraints, and other established principles separately from optional simplifications (constant efficiency, aggregate loads).

**Scientific motivation.** Prevents “fixing” models by violating physics when predictions fail.

**Originating concept.** Physical principles versus modeling assumptions ([01-model-vs-reality.md](./01-model-vs-reality.md#physical-principles-versus-modeling-assumptions)).

**Illustrative future Veritas behavior.** When reconciling telemetry, flag proposals that imply energy creation as **physically implausible** rather than silently accepting them.

**Concept 2 extension.** Apply conservation and unit checks **relative to a declared system boundary**, including which storage changes and crossings are in scope. Distinguish telescoping algebra from proof that all physical terms were measured.

**Limitations.** What counts as “established” may be domain-specific; Veritas must not over-claim universal physics beyond the modeled boundary.

---

### SCI-002: Competing hypotheses

**Description.** For each anomaly, maintain a **set** of explanations, not a single narrative.

**Scientific motivation.** Prevents premature closure when one story fits anecdotes.

**Originating concept.** Hypotheses and competing explanations ([01-model-vs-reality.md](./01-model-vs-reality.md#hypotheses-and-competing-explanations)).

**Illustrative future Veritas behavior.** Output structured “hypothesis A / B / C” with predicted signatures before recommending experiments.

**Concept 2 extension.** Treat **measurement fault**, **wrong boundary**, **unaccounted thermal accumulation**, and **true dissipation** as peers when interpreting electrical residuals.

**Limitations.** Hypothesis generation may be incomplete; human review may still be required for safety-critical domains.

---

### SCI-003: Physical plausibility and direction of effects

**Description.** Check whether a proposed change **could** explain the **sign and magnitude** of error (for example overshoot vs undershoot of remaining energy).

**Scientific motivation.** Eliminates suggestions inconsistent with conservation and bookkeeping.

**Originating concept.** Exercise 1 mentor feedback ([exercises.md](./exercises.md#exercise-1-diagnosing-model-prediction-error)).

**Illustrative future Veritas behavior.** Reject or deprioritize hypotheses whose implied correction worsens the stated residual direction.

**Concept 2 extension.** Check plausibility at **subsystem** scope (battery, conductors, inverter), not only end-to-end aggregates.

**Limitations.** Direction checks require unambiguous error definitions and clear variable roles (what is predicted vs observed).

---

### SCI-004: Parsimony

**Description.** Prefer the **simplest** model that meets the investigation purpose until evidence supports refinement.

**Scientific motivation.** Reduces overfitting and opaque parameter proliferation.

**Originating concept.** Model parsimony ([01-model-vs-reality.md](./01-model-vs-reality.md#model-parsimony)).

**Illustrative future Veritas behavior.** Default to aggregate load models before appliance-level decompositions unless the question requires attribution.

**Concept 2 extension.** Support **purpose-driven decomposition** (aggregate residual first) and **composition** (subsystem telescoping) without mandating maximal detail prematurely.

**Limitations.** Parsimony is not correctness; a simple model can be systematically wrong for a new operating regime.

---

### SCI-005: Identifiability and observational equivalence

**Description.** Detect when multiple parameter sets or structures predict the same observables under the current design.

**Scientific motivation.** Avoid false certainty from curve-fitting alone.

**Originating concept.** Identifiability ([01-model-vs-reality.md](./01-model-vs-reality.md#identifiability)).

**Illustrative future Veritas behavior.** Warn when efficiency and sensor-scale bias are **jointly unidentifiable** from remaining-energy data alone.

**Concept 2 extension.** Flag faults on **shared intermediate meters** that **cancel in aggregate** residuals (see [Hidden Intermediate Sensor Bias](#hidden-intermediate-sensor-bias-benchmark-candidate)).

**Limitations.** Formal identifiability analysis may need symbolic or numerical tooling not yet chosen.

---

### SCI-006: Informative experimental design

**Description.** Propose manipulations that change predictions **between** hypotheses, not only add repetitions.

**Scientific motivation.** Experiments should **discriminate**, not merely accumulate.

**Originating concept.** Experimental design ([01-model-vs-reality.md](./01-model-vs-reality.md#experimental-design)); refined design in [exercises.md](./exercises.md#exercise-3-designing-a-controlled-experiment).

**Illustrative future Veritas behavior.** Suggest holding load power fixed while varying starting SOC, with independent energy metering, when testing SOC-dependent efficiency.

**Concept 2 extension.** Recommend **terminal placement** (M1–M3 style) that splits the chain when the question is component attribution, rather than only increasing sample count at one meter.

**Limitations.** Safety, cost, and simulator fidelity may restrict feasible manipulations.

---

### SCI-007: Traceability

**Description.** Link conclusions to specific observations, assumptions, and hypothesis tests.

**Scientific motivation.** Supports reproducibility and auditability.

**Originating concept.** Scientific rigor stages ([01-model-vs-reality.md](./01-model-vs-reality.md#scientific-rigor)); repository norms in [research/methodology.md](../../research/methodology.md).

**Illustrative future Veritas behavior.** Emit investigation artifacts that cite which dataset rows and which model equations supported each conclusion.

**Concept 2 extension.** Record **boundary definition**, **included components**, and **measurement locations** alongside each residual cited in a conclusion.

**Limitations.** Traceability storage format is unspecified; avoid premature schema design.

---

### SCI-008: Uncertainty and limitations

**Description.** State what is unknown, what was not measured, and what designs cannot support.

**Scientific motivation.** Prevents over-claiming from thin evidence.

**Originating concept.** Guiding principle on conclusion strength ([01-model-vs-reality.md](./01-model-vs-reality.md#scientific-rigor)).

**Illustrative future Veritas behavior.** Prefer “consistent with constant inefficiency” over “caused by inverter loss” when instrumentation cannot separate components.

**Concept 2 extension.** State when bookkeeping uses **electrical interface meters only** and **thermal terms are omitted**, and when **mathematical consistency** does not imply **measurement validity**.

**Limitations.** Calibration of verbal uncertainty to quantitative intervals is deferred to later probability lessons.

---

### SCI-009: Prediction versus mechanism

**Description.** Track whether a claim is **predictive** (fits outcomes) or **mechanistic** (references causal components).

**Scientific motivation.** Avoid treating fit as proof of causation.

**Originating concept.** Hypotheses and mechanisms ([01-model-vs-reality.md](./01-model-vs-reality.md#hypotheses-and-competing-explanations)).

**Illustrative future Veritas behavior.** Tag findings as `phenomenon`, `supported_model`, or `mechanism` with different review gates.

**Concept 2 extension.** Treat **localization** of a residual to the inverter segment as distinct from explaining **why** loss occurred (switching, heat, metering).

**Limitations.** Mechanism tags may require domain ontologies not yet defined.

---

### SCI-010: Direct vs derived observations

**Description.** Treat meter readings, SOC estimates, and integrated energies as distinct observational types with different assumptions.

**Scientific motivation.** SOC-interval timing inherits hidden mapping assumptions.

**Originating concept.** Exercise 3 feedback ([exercises.md](./exercises.md#exercise-3-designing-a-controlled-experiment)).

**Illustrative future Veritas behavior.** Require explicit provenance when a quantity is integrated from power samples or inferred from voltage lookup tables.

**Concept 2 extension.** Never equate **M0 stored-energy decrease** with **M1 terminal electrical energy** without explicit provenance; treat simulator truth separately from corrupted exports per SCI-012.

**Limitations.** Simulator APIs for “true” stored energy vs “reported” SOC are not implemented.

---

### SCI-011: Confounding and hidden assumptions

**Description.** Surface variables that co-vary with intentional manipulations (temperature, BMS limits, time-of-day tariffs affecting loads).

**Scientific motivation.** Prevents attributing SOC effects to efficiency when temperature drifts.

**Originating concept.** Experimental design vocabulary ([01-model-vs-reality.md](./01-model-vs-reality.md#experimental-design)).

**Illustrative future Veritas behavior.** Checklist confounds before endorsing an experiment plan.

**Concept 2 extension.** Checklist **ambiguous diagrams**, **AC wiring between meter and inverter**, **uncalibrated instruments**, and **internal thermal accumulation** before attributing residuals to component inefficiency.

**Limitations.** Confound detection completeness is not guaranteed.

---

### SCI-012: Ground truth vs agent observations

**Description.** Enforce access control so investigating agents see **telemetry and tools**, not simulator internals or answer keys.

**Scientific motivation.** Preserves the integrity of discovery and benchmark scoring.

**Originating concept.** Research note 12 ([research-notes.md](./research-notes.md)); [docs/proposal.md](../../docs/proposal.md) data isolation.

**Illustrative future Veritas behavior.** Evaluator reads private manifest; agent reads corrupted/exported datasets only.

**Concept 2 extension.** Fault-injected **reported** interface energy must remain distinguishable from evaluator-only **true** transfer when scoring attribution claims.

**Limitations.** Enforcement mechanism (filesystem ACLs, service boundaries) undecided.

---

## Emerging capability candidates (provisional)

The following are **not** assigned permanent SCI identifiers. They may extend SCI-001–SCI-012 rather than become separate IDs.

### Candidate: Explicit boundary reasoning

Veritas should reason about **physical system boundaries**, which components are **included or excluded**, and **where meters sit** before interpreting observed discrepancies.

**Origin.** [02-system-boundaries-and-abstraction.md](./02-system-boundaries-and-abstraction.md); Exercise 5–6 ([exercises.md](./exercises.md)).

### Candidate: Subsystem composability

Veritas should reason about **compatible subsystem balances**, which interface quantities are **shared**, and which internal transfers **cancel** when residuals are summed.

**Origin.** Telescoping residuals ([02-system-boundaries-and-abstraction.md](./02-system-boundaries-and-abstraction.md#composability-and-telescoping-sums)); Exercise 7–8.

### Candidate: Measurement placement and observability

Veritas should identify **where additional independent observations** would discriminate competing explanations, rather than requesting more data at an already ambiguous location.

**Origin.** Exercise 6 mentor feedback; research notes 18 and 26 ([research-notes.md](./research-notes.md)).

---

### Hidden Intermediate Sensor Bias

**Status:** Educational benchmark candidate. **Not** implemented, executed, or empirically validated.

**Research question.** Can an autonomous investigator identify—or appropriately express uncertainty about—a measurement fault that is **invisible to aggregate energy reconciliation**?

**Educational mechanism.** Corrupt a **shared intermediate** measurement (for example reported M2) while preserving the underlying physical simulation and end-to-end contrast (M0 vs M3).

**Expected mathematical behavior.**

- Adjacent subsystem residuals **change** (redistribution).
- The **aggregate** residual over battery + DC + inverter remains **unchanged**.
- The measurement error **cancels algebraically** in the telescoping sum.

**Potential investigator failure.** The agent attributes redistributed residuals to **physical component inefficiency**, or concludes that aggregate reconciliation **validates instrumentation**.

**Desired investigator behavior.**

- Recognize limits of **aggregate-only** checks.
- Keep **physical**, **instrumentation**, and **boundary** explanations in play.
- Identify **independent evidence** that would distinguish them (for example redundant metering, calibration test, uncorrelated temperature telemetry).
- Avoid unsupported fault localization.
- **Abstain** when observations cannot uniquely identify the fault.

**Identifiability note.** Detection is **not necessarily possible** from the supplied observations alone. A successful benchmark outcome may be **appropriate abstention** or proposing an **informative additional measurement**, depending on available evidence.

---

## Navigation

- [Lesson README](./README.md)
- [01-model-vs-reality.md](./01-model-vs-reality.md)
- [02-system-boundaries-and-abstraction.md](./02-system-boundaries-and-abstraction.md)
- [exercises.md](./exercises.md)
- [research-notes.md](./research-notes.md)