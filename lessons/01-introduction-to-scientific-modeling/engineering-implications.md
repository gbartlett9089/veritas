# Lesson 01: Provisional engineering implications

**Status:** Provisional. These items are **not** finalized requirements, schemas, algorithms, frameworks, or infrastructure decisions. They record capabilities suggested by Foundational Concept 1, subject to further domain education and architectural review.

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
| SCI-001 | Distinguish established physical principles from modeling assumptions. |
| SCI-002 | Generate multiple competing hypotheses for observed discrepancies. |
| SCI-003 | Evaluate the physical plausibility of hypotheses, including the expected direction of their effects. |
| SCI-004 | Prefer simpler models when evidence does not justify additional complexity. |
| SCI-005 | Recognize potentially observationally equivalent or non-identifiable models. |
| SCI-006 | Design controlled experiments capable of distinguishing competing hypotheses. |
| SCI-007 | Maintain traceability between evidence, assumptions, hypotheses, and conclusions. |
| SCI-008 | Explicitly communicate uncertainty and experimental limitations. |
| SCI-009 | Distinguish predictive accuracy from mechanistic understanding. |
| SCI-010 | Distinguish direct observations from estimated, derived, or simulated quantities. |
| SCI-011 | Identify potential confounding variables and hidden experimental assumptions. |
| SCI-012 | Distinguish simulator ground truth from observations available to the autonomous research agent. |

---

### SCI-001: Distinguish principles from assumptions

**Description.** Represent conservation laws, unit constraints, and other established principles separately from optional simplifications (constant efficiency, aggregate loads).

**Scientific motivation.** Prevents “fixing” models by violating physics when predictions fail.

**Originating concept.** Physical principles versus modeling assumptions ([01-model-vs-reality.md](./01-model-vs-reality.md#physical-principles-versus-modeling-assumptions)).

**Illustrative future Veritas behavior.** When reconciling telemetry, flag proposals that imply energy creation as **physically implausible** rather than silently accepting them.

**Limitations.** What counts as “established” may be domain-specific; Veritas must not over-claim universal physics beyond the modeled boundary.

---

### SCI-002: Competing hypotheses

**Description.** For each anomaly, maintain a **set** of explanations, not a single narrative.

**Scientific motivation.** Prevents premature closure when one story fits anecdotes.

**Originating concept.** Hypotheses and competing explanations ([01-model-vs-reality.md](./01-model-vs-reality.md#hypotheses-and-competing-explanations)).

**Illustrative future Veritas behavior.** Output structured “hypothesis A / B / C” with predicted signatures before recommending experiments.

**Limitations.** Hypothesis generation may be incomplete; human review may still be required for safety-critical domains.

---

### SCI-003: Physical plausibility and direction of effects

**Description.** Check whether a proposed change **could** explain the **sign and magnitude** of error (for example overshoot vs undershoot of remaining energy).

**Scientific motivation.** Eliminates suggestions inconsistent with conservation and bookkeeping.

**Originating concept.** Exercise 1 mentor feedback ([exercises.md](./exercises.md#exercise-1-diagnosing-model-prediction-error)).

**Illustrative future Veritas behavior.** Reject or deprioritize hypotheses whose implied correction worsens the stated residual direction.

**Limitations.** Direction checks require unambiguous error definitions and clear variable roles (what is predicted vs observed).

---

### SCI-004: Parsimony

**Description.** Prefer the **simplest** model that meets the investigation purpose until evidence supports refinement.

**Scientific motivation.** Reduces overfitting and opaque parameter proliferation.

**Originating concept.** Model parsimony ([01-model-vs-reality.md](./01-model-vs-reality.md#model-parsimony)).

**Illustrative future Veritas behavior.** Default to aggregate load models before appliance-level decompositions unless the question requires attribution.

**Limitations.** Parsimony is not correctness; a simple model can be systematically wrong for a new operating regime.

---

### SCI-005: Identifiability and observational equivalence

**Description.** Detect when multiple parameter sets or structures predict the same observables under the current design.

**Scientific motivation.** Avoid false certainty from curve-fitting alone.

**Originating concept.** Identifiability ([01-model-vs-reality.md](./01-model-vs-reality.md#identifiability)).

**Illustrative future Veritas behavior.** Warn when efficiency and sensor-scale bias are **jointly unidentifiable** from remaining-energy data alone.

**Limitations.** Formal identifiability analysis may need symbolic or numerical tooling not yet chosen.

---

### SCI-006: Informative experimental design

**Description.** Propose manipulations that change predictions **between** hypotheses, not only add repetitions.

**Scientific motivation.** Experiments should **discriminate**, not merely accumulate.

**Originating concept.** Experimental design ([01-model-vs-reality.md](./01-model-vs-reality.md#experimental-design)); refined design in [exercises.md](./exercises.md#exercise-3-designing-a-controlled-experiment).

**Illustrative future Veritas behavior.** Suggest holding load power fixed while varying starting SOC, with independent energy metering, when testing SOC-dependent efficiency.

**Limitations.** Safety, cost, and simulator fidelity may restrict feasible manipulations.

---

### SCI-007: Traceability

**Description.** Link conclusions to specific observations, assumptions, and hypothesis tests.

**Scientific motivation.** Supports reproducibility and auditability.

**Originating concept.** Scientific rigor stages ([01-model-vs-reality.md](./01-model-vs-reality.md#scientific-rigor)); repository norms in [research/methodology.md](../../research/methodology.md).

**Illustrative future Veritas behavior.** Emit investigation artifacts that cite which dataset rows and which model equations supported each conclusion.

**Limitations.** Traceability storage format is unspecified; avoid premature schema design.

---

### SCI-008: Uncertainty and limitations

**Description.** State what is unknown, what was not measured, and what designs cannot support.

**Scientific motivation.** Prevents over-claiming from thin evidence.

**Originating concept.** Guiding principle on conclusion strength ([01-model-vs-reality.md](./01-model-vs-reality.md#scientific-rigor)).

**Illustrative future Veritas behavior.** Prefer “consistent with constant inefficiency” over “caused by inverter loss” when instrumentation cannot separate components.

**Limitations.** Calibration of verbal uncertainty to quantitative intervals is deferred to later probability lessons.

---

### SCI-009: Prediction versus mechanism

**Description.** Track whether a claim is **predictive** (fits outcomes) or **mechanistic** (references causal components).

**Scientific motivation.** Avoid treating fit as proof of causation.

**Originating concept.** Hypotheses and mechanisms ([01-model-vs-reality.md](./01-model-vs-reality.md#hypotheses-and-competing-explanations)).

**Illustrative future Veritas behavior.** Tag findings as `phenomenon`, `supported_model`, or `mechanism` with different review gates.

**Limitations.** Mechanism tags may require domain ontologies not yet defined.

---

### SCI-010: Direct vs derived observations

**Description.** Treat meter readings, SOC estimates, and integrated energies as distinct observational types with different assumptions.

**Scientific motivation.** SOC-interval timing inherits hidden mapping assumptions.

**Originating concept.** Exercise 3 feedback ([exercises.md](./exercises.md#exercise-3-designing-a-controlled-experiment)).

**Illustrative future Veritas behavior.** Require explicit provenance when a quantity is integrated from power samples or inferred from voltage lookup tables.

**Limitations.** Simulator APIs for “true” stored energy vs “reported” SOC are not implemented.

---

### SCI-011: Confounding and hidden assumptions

**Description.** Surface variables that co-vary with intentional manipulations (temperature, BMS limits, time-of-day tariffs affecting loads).

**Scientific motivation.** Prevents attributing SOC effects to efficiency when temperature drifts.

**Originating concept.** Experimental design vocabulary ([01-model-vs-reality.md](./01-model-vs-reality.md#experimental-design)).

**Illustrative future Veritas behavior.** Checklist confounds before endorsing an experiment plan.

**Limitations.** Confound detection completeness is not guaranteed.

---

### SCI-012: Ground truth vs agent observations

**Description.** Enforce access control so investigating agents see **telemetry and tools**, not simulator internals or answer keys.

**Scientific motivation.** Preserves the integrity of discovery and benchmark scoring.

**Originating concept.** Research note 12 ([research-notes.md](./research-notes.md)); [docs/proposal.md](../../docs/proposal.md) data isolation.

**Illustrative future Veritas behavior.** Evaluator reads private manifest; agent reads corrupted/exported datasets only.

**Limitations.** Enforcement mechanism (filesystem ACLs, service boundaries) undecided.

---

## Navigation

- [Lesson README](./README.md)
- [01-model-vs-reality.md](./01-model-vs-reality.md)
- [exercises.md](./exercises.md)
- [research-notes.md](./research-notes.md)