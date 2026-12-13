# Lesson 01: Comprehension exercises

This document records comprehension exercises for Lesson 01. **My original reasoning** is preserved verbatim (with light formatting only). **Mentor feedback** appears in separate sections. Corrections are not silently merged into my answers.

For Foundational Concept 2 canonical observations M0–M3, see [02-system-boundaries-and-abstraction.md](./02-system-boundaries-and-abstraction.md#physical-components-and-measurement-locations).

For the synthetic dataset and definitions used in Exercise 2, see [01-model-vs-reality.md](./01-model-vs-reality.md#synthetic-educational-dataset).

---

## Exercise 1: Diagnosing model prediction error

### Scenario

A model systematically predicts **5–10% more remaining battery energy** than is observed.

### My original answer

> I'd look at the existing parameters within the equation to determine if they should be split out to be more precise. E.g. household consumption may be too generalized causing us to overlook something that actually decreases the total household consumption. We may think we may be using .4 kWh overnight but then realize its more likely to be .3 kWh because the Starlink automatically turns off overnight.
>
> I'd consider missing parameters within the equation. E.g. perhaps there are other energy inputs like a generator.
>
> What I would not do is assume that the law of conservation of energy is incorrect.

### Mentor feedback

- Correctly identified **model refinement** and **missing system components** as possible investigative approaches.
- Correctly preserved **conservation of energy** as a physical constraint.
- Initially **misread the direction** of the prediction error: the model predicts **more** remaining energy than observed, so the system is losing or accounting for **more** energy than the model expects.
- **Reducing** estimated household consumption or adding **generator input** would tend to **increase** predicted remaining energy, which moves opposite to the stated discrepancy.
- More plausible directions for this error pattern include **unaccounted consumption**, **conversion or storage losses**, or **overestimated energy input** (for example optimistic solar yield).
- **More granular parameters** do not necessarily improve predictive accuracy; additional detail must be justified by evidence or purpose.

### My follow-up acknowledgment

I recognized and acknowledged the **directional misunderstanding**. When the model overshoots remaining energy, investigative edits should explain where additional energy went or why inputs were overstated—not why less was consumed unless that aligns with the sign of the error.

---

## Exercise 2: Interpreting synthetic experimental observations

### Data

**Synthetic educational data** (not real battery measurements):

| Experiment | Starting energy (kWh) | Household consumption (kWh) | Predicted remaining (kWh) | Observed remaining (kWh) | Unexplained depletion (kWh) |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 10 | 1 | 9 | 8.9 | 0.1 |
| 2 | 10 | 2 | 8 | 7.8 | 0.2 |
| 3 | 10 | 3 | 7 | 6.7 | 0.3 |
| 4 | 10 | 4 | 6 | 5.6 | 0.4 |
| 5 | 10 | 5 | 5 | 4.5 | 0.5 |

### My original answers

> The more energy that is utilized overnight, the greater the drift between predicted and observed.
>
> One (although not the only) hypothesis could be: As battery SOC decreases, the rate of decrease increases and is not linear due to inefficiencies caused by chemistry and stress as SOC lowers.
>
> I'd consider using calculus, specifically integrals to find the area under a curve. The curve would represent the rate of energy loss over a given period of time and the integral would be the accumulated total loss of energy over a given time span. In terms of model parameters, I'd consider factoring the age of the batteries or even chemistry type (e.g. Lithium vs AGM vs sodium).
>
> Absolutely not, the sample size just isn't large enough to be representative of a population. n=5 just doesn't cut it.

### Mentor feedback

- The observed relationship in this synthetic set is **directly proportional**: $E_{unexplained} = 0.1\,E_{load}$.
- **SOC-dependent efficiency** is a plausible hypothesis for real systems but is **not established** by these observations (starting energy is fixed; SOC trajectory is not isolated as a variable).
- **Integration** is mathematically appropriate for accumulating time-varying **power** into **energy**.
- A simpler **constant-efficiency** model already reproduces the synthetic table; see [01-model-vs-reality.md](./01-model-vs-reality.md#refined-constant-efficiency-model).
- **Battery age and chemistry** are reasonable future parameters but are **not causes established** by this dataset.
- **Insufficient sample size** is not the only limitation here: **identifiability** and **observational equivalence** can block distinguishing competing explanations even at very large $n$ if the experimental design does not change.

---

## Exercise 3: Designing a controlled experiment

### Competing hypotheses

- **Hypothesis A:** Overall battery system efficiency is **constant** across SOC levels.
- **Hypothesis B:** Overall battery system efficiency **decreases** at lower SOC levels.

### My original experimental design

> Begin at 100% SOC.
>
> Run a single appliance that uses a constant amount of energy (e.g. heater).
>
> Measure the amount of time that it takes to decrease from 100%–0% SOC in 1% decrements.
>
> If the amount of time it takes between 100–99% is the same as 99–98% all the way down to 0%, then we can assume the battery system efficiency is constant at all SOC levels.
>
> If the amount of time decreases between P and P−1, where P is the SOC, then we know that the system is inefficient as the SOC decreases.

### Mentor feedback

- The experiment **correctly attempts** to control appliance behavior while observing discharge across SOC levels.
- A heater in this setup consumes approximately **constant power**, not constant energy per percentage point of SOC.
- The design **implicitly assumes** each percentage point of reported SOC represents the **same amount of stored energy**. That is often **false**; SOC is frequently a **estimated** quantity nonlinearly related to stored energy.
- **Shorter discharge intervals** between SOC marks do not, by themselves, establish **decreasing efficiency**; they may reflect SOC curve shape, voltage limits, or control algorithms.
- **Temperature** and **elapsed time** may confound SOC-dependent effects.
- Physical batteries require respect for **manufacturer operating and discharge limits**; a full 0–100% sweep may be unsafe or unrealistic for some chemistries.

### Refined experimental design (mentor-suggested structure)

Documented here as the working design to carry forward; it is **proposed**, not executed or validated in software.

| Design element | Intent |
| --- | --- |
| **Simulated battery system** | Enables controlled truth for teaching and, later, benchmark cases without exposing ground truth to an investigator. |
| **Controlled conditions** | Fix appliance power profile, chemistry, age, ambient temperature, and other relevant factors per comparison. |
| **Matched starting points** | Compare segments or trials starting at different SOC levels instead of relying only on one continuous deep discharge when safety or linearity is uncertain. |
| **Independent energy accounting** | Measure **stored energy change** and **energy delivered to the load** rather than inferring efficiency from SOC timing alone. |
| **Efficiency definition** | Use overall system efficiency $\eta = \dfrac{E_{delivered}}{E_{stored,start} - E_{stored,end}}$. |
| **Comparisons** | Estimate $\eta$ over defined SOC bands; test whether bands differ beyond measurement resolution. |
| **Replication** | Repeat trials to assess variability; distinguish precision from structural ambiguity. |
| **Scope discipline** | Separate **overall system** efficiency from **component** efficiency (battery DC side vs inverter). |
| **Residual alternatives** | Document remaining explanations (SOC nonlinearity, instrumentation, temperature) and experimental limitations. |

---

## Exercise 4: Understanding scientific rigor

### My follow-up reasoning

> Is it more scientifically rigorous because you are acknowledging that the experiment essentially supports decreasing efficiency at lower SOCs but the experiment cannot tell us or indicate why there may be decreased efficiency at lower SOCs? We'd need to begin to add other isolated factors into experiments such as heat loss, inverter inefficiencies, etc.?

### Clarification (mentor)

The **initial SOC-interval timing experiment** establishes a **discharge-time pattern** under specific assumptions. It does **not** by itself establish that **efficiency decreases** at lower SOC.

Rigorous investigation proceeds in order:

1. **Establish whether efficiency actually varies** with SOC using energy-based measurements and controlled comparisons.
2. **Only then** investigate **why** efficiency varies by adding component-level measurements (heat, DC vs AC quantities, inverter load, temperature).

**Acknowledging limits** is part of rigor. So is **not upgrading** a pattern in reported SOC into a mechanism without the intervening evidence.

---

# Foundational Concept 2: System boundaries and abstraction

Comprehension exercises for [Physical Systems, Boundary Selection, and Measurement Locations](./02-system-boundaries-and-abstraction.md). Open, closed, and isolated systems are **not** covered here.

---

## Exercise 5: Selecting physical system boundaries

### Scenario

Reported battery energy decrease is **5.0 kWh**. Measured AC energy entering the household is **4.5 kWh** (downstream of external AC conductors unless otherwise stated).

### Questions

1. Select an appropriate boundary for investigating the **inverter**.
2. Identify energy crossing that boundary.
3. Explain what changes when the boundary includes the **battery and inverter** (conductors may still be inside or outside depending on placement—state your choice).
4. Determine whether the observations establish that the inverter **dissipated 0.5 kWh**.

### My original answers

> Breakdown: I am investigating whether the inverter accounts for any of the 0.5 kWh discrepancy. I need to define the physical system boundary with this in mind.
>
> 1. My physical boundary would be: external input from battery -> | Inverter (internal system) | -> House hold loads
> 2. Energy from the battery would be external input into the inverter. Internal flow and transfer between the inverter components would be internal transfer flows of energy. Inverter to house loads would cross the boundary and be considered an external outflow.
> 3. The battery to inverter energy flow would become internal
> 4. No it would not. It would only prove that there is a loss somewhere during the flow of energy but we do not know where that dissipation occurred. We cannot say definitively that the loss occurred only in the inverter or only through heat during the flow through wires, etc.

### Mentor feedback

- Correct boundary selection for an **inverter-focused** investigation when DC and AC metering at inverter terminals is available or planned.
- Correct classification of **internal** versus **external** electrical transfers relative to an inverter-only boundary.
- **Thermal** energy transfer across the boundary (heat to surroundings) was omitted from the original answer but belongs in a complete boundary accounting story.
- The **5.0 kWh vs 4.5 kWh** contrast establishes an **apparent end-to-end discrepancy**, not necessarily **physical dissipation** at any single component.
- **Measurement errors** and **omitted flows** remain competing explanations.
- The initial **AC measurement at the household** must not be silently treated as equivalent to **inverter AC output terminals (M3)** if intervening AC wiring exists; location matters for attribution.

---

## Exercise 6: Localizing discrepancies using additional measurements

### Scenario

- Reported battery energy decrease: **5.0 kWh**.
- Inverter DC input energy: **4.8 kWh**.
- Inverter AC output energy: **4.5 kWh**.

### Questions

1. If we draw a boundary around only the inverter, what is the observed energy discrepancy within that boundary?
2. If we draw a boundary around only the battery and its connecting cables up to the inverter input terminals, what is the observed discrepancy?
3. Have we improved our ability to identify where the original 0.5 kWh discrepancy originates? Why?
4. Can we now definitively conclude that the inverter transformed 0.3 kWh of electrical energy into heat? What additional assumptions or measurements would we need to make that conclusion?

### My original answers

> 1. 0 kWh - Nothing tells me theres a discrepancy at this boundary that starts and ends at the inverter
> 2. 0.3 kWh
> 3. Im not sure where the assumed boundary is for this question but we have improved it by adding more precise measurements with the CD and AC meters and the inverter and output wires from the inverter. I would actually put the AC meter right at the output of the inverter and the DC meter right at the start of the inverter if we are truly trying to isolate and test just the inverter. I wouldn't include any of the cables. This assumes we are just investigating the inverter
> 4. No. I would want to put the DC meter right at output of the inverter. I would also want to measure heat coming directly off the inverter. I would also question and need to double check whether my meters are accurate and calibrated.

### Mentor feedback

- **Question 1 (inverter-only boundary):** Correct observed residual is **0.3 kWh** (4.8 kWh DC in − 4.5 kWh AC out at inverter terminals). The learner’s answer **0 kWh** was **incorrect**.
- **Question 2 (battery and connecting cables through inverter DC input):** Correct observed residual is **0.2 kWh** using reported stored-energy decrease and inverter DC input: **5.0 kWh − 4.8 kWh**. The learner’s answer **0.3 kWh** was **incorrect** (that value matches the inverter-only residual, not this boundary). This contrast uses **M0 and M2**; **M1** is not required unless the battery and conductor segments are decomposed separately.
- **Question 3:** Additional terminal measurements improve **localization** of where discrepancies appear along the chain; they do not by themselves prove **mechanism** or **measurement accuracy**.
- **Question 4:** A **0.3 kWh** inverter-segment electrical residual does **not** definitively establish that **0.3 kWh** became **heat**; conversion to **internal thermal energy**, boundary **heat transfer**, **measurement error**, and omitted terms remain alternatives. The learner correctly answered **no**; prefer DC metering at the **inverter input** (not “DC at inverter output”). **Calibration**, **thermal** evidence, and **internal energy accumulation** would be needed for a stronger heat claim.

### My follow-up critique (diagrams)

> Your diagrams need to be more thorough and descriptive. Are we including the wires or not? Where exactly are the meters placed.

This critique prompted improved experimental definitions and visualization conventions in [02-system-boundaries-and-abstraction.md](./02-system-boundaries-and-abstraction.md#scientific-rigor-and-diagram-clarity).

---

## Exercise 7: Explicit boundaries and subsystem composability

### Scenario

Use the canonical M0–M3 observations from [02-system-boundaries-and-abstraction.md](./02-system-boundaries-and-abstraction.md#observation-table).

### Questions

**A.** Compute observed residuals for:

- Battery only
- DC conductors only
- Inverter only
- Battery + DC conductors
- Battery + DC conductors + inverter

**B.** Do subsystem residuals sum to the aggregate battery-through-inverter residual? Why?

### My original answers

> Battery only: .1 kWh
> DC cables only: .1 kWh
> Inverter only: .3 kWh
> Battery + DC cables: .2 kWh
> Battery + cables + inverter: .5 kWh
> Question B: Yes due to the law of conservation of energy

### Mentor feedback

- All numerical calculations are **correct**.
- The immediate reason the residuals sum to the aggregate residual is **cancellation of intermediate terms** (telescoping sum), given compatible subsystem definitions sharing interface measurements.
- **Conservation of energy** is the physical foundation for expecting a coherent total account when **all** relevant physical terms are included, but the telescoping identity holds as **algebra** even when measurements are invalid.

---

## Exercise 8: Faulty intermediate measurements

### Scenario

Use M0, M1, and M3 unchanged. Replace M2 with a **faulty** reading **4.6 kWh** (true underlying transfer remains **4.8 kWh**). Physical behavior is unchanged.

### Questions

**A.** Recompute observed residuals for:

- Battery only
- DC cables only
- Inverter only
- Combined battery, cables, and inverter

**B.** Do all individual subsystem discrepancies still sum to the combined system discrepancy despite the faulty measurement?

**C.** Can aggregate reconciliation alone establish that measurements are reliable?

**D.** Has conservation of energy been violated in the **stipulated physical world**?

### My original answers

> Question A:
> Battery only: .1 kWh
> DC cables only: .3 kWh
> Inverter only: .1 kWh
> Combined system: .5 kWh
>
> Question B — Composability:
> Yes they do due to a telescoping sum.
>
> Question C — Measurement reliability:
> No we cannot. Even though mathematically we are seeing the numbers reconcile, it's like saying we have a balanced checkbook but with totally wrong numbers
>
> Question D — Physical principles:
> No it has not. All energy is account for during the flow from M0 -> M3.

### Mentor feedback

- All numerical calculations are **correct**.
- The telescoping sum explanation is **correct**.
- The **checkbook analogy** correctly distinguishes mathematical consistency from measurement validity.
- For question **D**, the **stipulated scenario** holds physical behavior fixed while only the **reported** M2 changes, so conservation in the physical world is not violated.
- Justification needs refinement: **not all physical energy transfers** have been **independently accounted for** in the electrical bookkeeping alone (thermal terms, internal accumulation).
- **Arithmetic reconciliation alone** does not establish **physical completeness** or **measurement accuracy**.

### Comprehension checkpoint

**Status:** Successfully completed for Foundational Concept 2, Part 1 (boundaries and measurement locations).

---

## Navigation

- [Lesson README](./README.md)
- [Foundational Concept 1](./01-model-vs-reality.md)
- [Foundational Concept 2 (Part 1)](./02-system-boundaries-and-abstraction.md)
- [Research notes](./research-notes.md)
- [Engineering implications](./engineering-implications.md)