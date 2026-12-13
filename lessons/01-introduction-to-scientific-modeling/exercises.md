# Lesson 01: Comprehension exercises

This document records comprehension exercises for Foundational Concept 1. **My original reasoning** is preserved verbatim (with light formatting only). **Mentor feedback** appears in separate sections. Corrections are not silently merged into my answers.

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

## Navigation

- [Lesson README](./README.md)
- [Core concepts](./01-model-vs-reality.md)
- [Research notes](./research-notes.md)
- [Engineering implications](./engineering-implications.md)