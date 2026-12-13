# Foundational Concept 1: The Model Is Not the System

This document teaches Foundational Concept 1 of Lesson 01. Examples use a **simulated off-grid energy system** (solar, battery storage, household load, and auxiliary sources such as a generator). Illustrative numbers are **educational** unless explicitly labeled as synthetic data below.

## Scientific modeling

A **scientific model** is a simplified, purpose-specific representation of reality that allows us to reason about, explain, or predict a system.

### What a model is not

A model is **not** the physical system itself. The simulated battery bank in Veritas is not an electrochemical device on your property. It is a set of variables, relationships, and assumptions chosen so that a particular question can be answered.

### Intentional omission

Models **intentionally omit** detail. A household load may be represented as a single aggregate power draw rather than as every appliance. That omission may be correct for one purpose (predicting total energy use overnight) and wrong for another (diagnosing a failing inverter).

### Purpose determines quality

Models should be **evaluated against their intended scientific purpose**. A model that predicts total daily energy use well may still be useless for identifying which sensor is drifting. Adding detail does not automatically make a model “more scientific.”

### Complexity is not automatic improvement

**Increasing complexity does not necessarily improve model quality.** Extra terms can fit noise, hide assumptions, or make parameters impossible to distinguish from data. This parallels software design: a larger abstraction is not a better abstraction unless it reduces risk or clarifies behavior for the job at hand.

### Software analogy

**Scientific modeling resembles purpose-specific abstraction in software engineering.** An interface that exposes “delivered kilowatt-hours today” hides inverter physics, MPPT behavior, and cable losses. That hiding is a feature when the question is budget reconciliation; it is a defect when the question is conversion efficiency at low state of charge.

```mermaid
flowchart LR
    subgraph reality [Physical system]
        R1[Solar array]
        R2[Battery chemistry]
        R3[Inverter]
        R4[Loads]
    end
    subgraph model [Scientific model]
        M1[State variables]
        M2[Balance equations]
        M3[Parameters]
    end
    reality -->|observe| O[Observations]
    model -->|predict| P[Predictions]
    O --> C[Compare]
    P --> C
```

## Physical principles versus modeling assumptions

### Energy balance (physical principle)

When **every relevant** energy transfer across the chosen boundary and change in stored energy inside the boundary are included in the account, **conservation of energy** is an established physical principle. That requirement applies whether the investigator later classifies the system as open, closed, or isolated; this concept does not yet teach that formal classification. A common bookkeeping form over an interval is:

$$
E_{end} = E_{start} + E_{in} - E_{out}
$$

Here $E_{start}$ and $E_{end}$ are stored energy at the boundaries of the interval, $E_{in}$ is energy entering the boundary, and $E_{out}$ is energy leaving the boundary **in forms you choose to count as out of the useful store**.

### Modeling choices (not laws of nature)

The following are **modeling assumptions**, not physical laws:

- Perfect conversion efficiency (100% of stored energy becomes useful delivered energy).
- Constant power consumption when reality includes duty cycles and standby draw.
- Neglecting temperature effects on capacity and resistance.
- Treating “household” as one aggregate instead of many devices.

### “Lost” energy

Energy described as **“lost”** in an energy balance is not physically destroyed. It is **transferred or transformed** into forms that may not be useful within the **chosen system boundary** (heat in cables, inverter switching losses, audible noise, and so on). Whether those forms appear in $E_{out}$ depends on how the boundary is drawn—a topic for Foundational Concept 2.

### Terminology

| Term | Role |
| --- | --- |
| **Physical principle** | Constraint grounded in established theory (for example conservation of energy). |
| **Modeling assumption** | Simplifying choice made to define a workable model. |
| **Parameter** | Fixed or slowly varying quantity in the model (for example efficiency $\eta$). |
| **Input** | Exogenous driving quantity the model treats as given (for example solar irradiance). |
| **Observation** | Measured or recorded data from the system (for example meter readings). |
| **Prediction** | Model output compared against observation (for example predicted remaining energy). |

## Model parsimony

**Parsimony** means preferring the **simplest representation adequate for the intended purpose**.

### Regression analogy

In regression, adding explanatory variables can **improve in-sample fit** without **improving out-of-sample prediction**. Extra variables may absorb noise and produce overconfident conclusions.

### Appliance-level detail

Decomposing household consumption into individual appliances may **not** improve predictions if aggregate household energy is already measured accurately. The extra structure adds parameters and failure modes unless it answers a question aggregate data cannot answer (for example attributing an unexpected overnight drain).

**Start simple. Add complexity only when evidence or purpose demands it.**

## Power versus energy

### Definitions

- **Power** $P(t)$ is the **instantaneous rate** of energy transfer, measured in watts (W) or kilowatts (kW).
- **Energy** $E$ is **accumulated** transfer or storage, measured in watt-hours (Wh) or kilowatt-hours (kWh).

### Relationship

$$
P(t) = \frac{dE}{dt}
$$

Energy transferred over an interval $[t_0, t_1]$ is:

$$
E = \int_{t_0}^{t_1} P(t)\,dt
$$

In discrete software implementations, this integral becomes a sum of power samples multiplied by timestep width. The continuous form is the reference definition.

### Illustrative loss-rate function

Suppose a modeling exercise uses a **hypothetical** loss power (not measured from a real system):

$$
P_{loss}(t) = 0.02 + 0.0075t
$$

with power in kW and time in hours over $t \in [0, 8]$.

Then accumulated loss energy is:

$$
\int_0^8 (0.02 + 0.0075t)\,dt
= \left[0.02t + 0.00375t^2\right]_0^8
= 0.16 + 0.24
= 0.4\ \text{kWh}
$$

**Integration** converts a time-varying **rate** into a total **quantity**. That step is central when meters report power samples but balances require energy.

## Physics-based, data-driven, and hybrid modeling

| Approach | Idea | Strengths | Risks |
| --- | --- | --- | --- |
| **Physics-based** | Structure from established principles (balances, constitutive relations). | Extrapolates more safely when physics holds; parameters may be interpretable. | Wrong boundaries or missing physics produce systematic error. |
| **Data-driven** | Relationships estimated from observations (statistical or machine learning models). | Can capture patterns without full mechanistic knowledge. | May violate physics; may not generalize; may confound correlation with mechanism. |
| **Hybrid** | Physics constrains structure; data estimate parameters or residuals. | Combines interpretability with flexibility. | Still requires careful identifiability and validation. |

Veritas is a **promising direction** for hybrid modeling: conservation laws and unit consistency act as guardrails, while parameters (efficiencies, loss splits) are inferred from telemetry. **No implementation is committed in this lesson.**

## Hypotheses and competing explanations

### Vocabulary

| Term | Meaning |
| --- | --- |
| **Observation** | Recorded outcome (for example remaining energy after a test). |
| **Hypothesis** | Proposed explanation subject to testing. |
| **Physical mechanism** | Causal process in the real system (for example resistive heating). |
| **Prediction** | Quantitative model output under stated conditions. |
| **Prediction error** | Difference between prediction and observation. |
| **Observational equivalence** | Two hypotheses imply the same observable outcomes under available measurements. |

**Accurately describing a mathematical relationship does not establish the underlying physical mechanism.** A linear trend in residuals might be constant inefficiency, miscalibrated metering, or a mixture of both.

### Synthetic educational dataset

The table below is **synthetic educational data**, not measurements from a physical battery.

| Experiment | Starting energy (kWh) | Household consumption (kWh) | Predicted remaining energy (kWh) | Observed remaining energy (kWh) | Unexplained depletion (kWh) |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 10 | 1 | 9 | 8.9 | 0.1 |
| 2 | 10 | 2 | 8 | 7.8 | 0.2 |
| 3 | 10 | 3 | 7 | 6.7 | 0.3 |
| 4 | 10 | 4 | 6 | 5.6 | 0.4 |
| 5 | 10 | 5 | 5 | 4.5 | 0.5 |

The **naive prediction** uses $E_{end} = E_{start} - E_{load}$ with no explicit loss term. **Unexplained depletion** is predicted remaining minus observed remaining. Under the naive model alone, that gap is **bookkeeping**: something must account for the difference (conversion losses, unmodeled outflows, measurement bias, or other terms), but the table column does **not** by itself establish where energy went physically or that it left the battery boundary as a particular form. See [system boundaries](./02-system-boundaries-and-abstraction.md) for residuals versus dissipation.

For this synthetic set:

$$
E_{unexplained} = 0.1\,E_{load}
$$

### Competing explanations

Three hypotheses illustrate **competing explanations** for the pattern:

1. **Constant energy conversion inefficiency.** A fixed fraction of stored energy does not become useful delivered energy.
2. **SOC-dependent efficiency.** Efficiency changes with state of charge (for example higher losses at low SOC).
3. **Systematic measurement error.** Meters or estimators bias reported energy proportionally to load.

For this **synthetic** dataset, hypotheses (1) and (3) **directly** reproduce the strictly proportional unexplained depletion. Hypothesis (2) is **plausible in real batteries** but is **not established** by these five points alone; it would require different experimental signatures (for example dependence on starting SOC holding load fixed).

### Refined constant-efficiency model

Model delivered load with conversion efficiency $\eta \in (0,1]$:

$$
E_{end} = E_{start} - \frac{E_{load}}{\eta}
$$

Rearranging for experiment 1 ($E_{start}=10$, $E_{load}=1$, $E_{end}=8.9$):

$$
8.9 = 10 - \frac{1}{\eta}
\quad\Rightarrow\quad
\frac{1}{\eta} = 1.1
\quad\Rightarrow\quad
\eta = \frac{1}{1.1} \approx 0.9091
$$

**Why not 90%?** A **10% additional energy requirement** means useful output is $\frac{1}{1.1}$ of the energy drawn from storage, not $1 - 0.10$ when the 10% applies to the **input** side of the conversion. Colloquial “10% loss” language is ambiguous; the algebra must match the modeled direction of energy flow.

Check experiment 5: $10 - 5/0.9091 \approx 10 - 5.5 = 4.5$, matching the observed remaining energy.

## Identifiability

**Identifiability** asks whether unknown parameters or competing model structures can be **uniquely distinguished** given available observations and experimental designs.

### Observational equivalence example

**Constant conversion inefficiency** and **proportional measurement error** can produce **identical** predictions for remaining energy across the synthetic table. Many $(\eta, \text{sensor bias})$ pairs explain the same numbers.

Therefore **increasing sample size from 5 to 100,000** replications of the **same experimental design** may **not** break the ambiguity. More identical observations improve precision **of the wrong question**; they do not add **identifying variation**.

### Analogies

| Field | Analogous situation |
| --- | --- |
| **Econometrics** | Different structural models can imply the same reduced-form relationship (observational equivalence). |
| **Software engineering** | Identical HTTP 500 responses may arise from database timeouts, null pointers, or misconfigured proxies. The symptom alone does not identify the failure mode. |

### Precision versus structure

Lack of statistical precision (wide confidence intervals) is **not** the same as **structural non-identifiability**. Identifiability is a property of **model + experimental design**, not only of $n$.

## Experimental design

Experiments should produce **information that distinguishes hypotheses**, not merely more rows of data.

| Term | Meaning |
| --- | --- |
| **Independent variable** | Quantity deliberately changed between conditions. |
| **Dependent variable** | Outcome measured to assess hypotheses. |
| **Controlled variable** | Quantity held fixed across comparisons. |
| **Initial condition** | State before the manipulated interval (for example starting SOC). |
| **Measurement resolution** | Smallest change the instruments can reliably resolve. |
| **Confounding variable** | Factor that co-varies with the independent variable and also affects the outcome. |
| **Testable prediction** | Quantitative difference expected if one hypothesis holds and another does not. |

Design questions for Veritas-style investigations include: **What would SOC-dependent efficiency predict that constant inefficiency would not?** **Which controls must be fixed to make those predictions comparable?**

## Scientific rigor

### Guiding principle

**The strength of a scientific conclusion must not exceed the strength of the evidence supporting it.**

### Three investigative stages

1. **Establish the observed phenomenon.** Document what happened with adequate measurement and context.
2. **Determine which explanation is supported by the evidence.** Compare hypotheses using discriminating tests, not rhetoric.
3. **Investigate the underlying physical mechanism.** After an explanation is supported, decompose into component processes (electrochemistry, heat, instrumentation).

### Example: shorter discharge intervals at low SOC

- **Observation:** Reported state-of-charge (SOC) discharge intervals become shorter at lower SOC under a fixed appliance draw.
- **Hypothesis:** Overall system efficiency decreases at lower SOC.
- **Alternative explanations:** Nonlinear SOC-to-stored-energy mapping; measurement error; changing temperature or voltage limits altering effective power; experimental protocol drift.
- **Possible mechanisms (if efficiency decrease is later supported):** Internal resistance, inverter efficiency curves, electrochemical kinetics, temperature-dependent capacity.

**Shorter discharge intervals alone do not establish decreasing efficiency**, and they **certainly do not identify** which mechanism dominates. Each stage requires its own evidence.

## Further reading in this lesson

- [Foundational Concept 2 (Part 1): System boundaries](./02-system-boundaries-and-abstraction.md)
- [Exercises and mentor feedback](./exercises.md)
- [Research notes](./research-notes.md)
- [Provisional engineering implications](./engineering-implications.md)
- [Lesson README](./README.md)