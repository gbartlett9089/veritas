# Foundational Concept 2 (Part 1): Physical Systems, Boundary Selection, and Measurement Locations

This document teaches the first section of Foundational Concept 2 in Lesson 01. It covers how investigators **select** physical systems and **draw boundaries**, how that choice changes whether energy transfers count as internal or external, and how **measurement placement** interacts with observed electrical energy bookkeeping.

**Status:** The topics in this document are **complete**. The next topic within Foundational Concept 2 is [Open, Closed, and Isolated Physical Systems](./README.md#curriculum-and-completion-status) (not started).

All numerical examples here are **educational**. No simulator experiments have been executed or empirically validated in Veritas.

## Physical systems and surroundings

A **physical system** is the portion of the physical world selected for investigation.

A **system boundary** is the real or conceptual division separating that selected system from everything else. Everything outside the boundary is the **surroundings**.

A **scientific model** is a purpose-specific representation of the selected physical system. The model answers questions about the system **as defined**, not about “the whole world” by default.

### Objective-driven selection

Which part of an installation counts as “the system” depends on the **scientific objective**:

- To audit **inverter conversion**, the system might be only the inverter, with electrical energy from the battery treated as an external input.
- To audit **delivery from storage to the inverter terminals**, the system might include the battery, external DC conductors, and the inverter as one composite system—with transfers between those parts treated as **internal**.

The **underlying physical reality does not change** when the boundary changes. What changes is which transfers are **bookkept as crossing the boundary** versus **canceling inside an expanded system**.

### Off-grid energy example (conceptual)

Consider an off-grid installation with at least:

- A **battery** (stored chemical/electrical energy).
- **External DC conductors** between the battery and an **inverter**.
- **External AC conductors** between the inverter and **household loads**.

The same hardware can support multiple legitimate system definitions. None of them replaces the others; each serves a different investigative question.

## System boundaries and abstraction

Changing the boundary changes the **classification** of the same physical energy transfer.

| Boundary choice | Battery ↔ inverter path (electrical) |
| --- | --- |
| **Inverter only** | **External input** crossing the inverter boundary from the surroundings (battery and cables are outside). |
| **Battery + inverter (conductors excluded)** | See **disconnected boundary** below—not a single continuous external “input” at the battery side. |
| **Battery + external DC conductors + inverter** | Electrical transfer from battery terminals through the external DC conductors to inverter DC input is **internal** to the combined system (it appears on both sides of adjacent subsystem balances with opposite sign). |
| **External DC conductors only** | Electrical energy entering one end and leaving the other are **boundary-crossing** transfers relative to the cable subsystem. |

### Disconnected boundaries (battery + inverter, conductors excluded)

A selected physical system may consist of **more than one physically separate region**. The battery and inverter remain distinct volumes; only the **definition** groups them into one system for a particular question. The **external DC conductors** are in the **surroundings**, not inside that selection.

For this boundary choice:

- Electrical energy **exits** the selected system at the **battery DC output terminals (M1)**.
- Energy **travels through** the external DC conductors (surroundings).
- Electrical energy **re-enters** the selected system at the **inverter DC input terminals (M2)**.
- Electrical energy **exits** the selected system at the **inverter AC output terminals (M3)** if loads and AC wiring are outside.

The path M1 → conductors → M2 is **not** internal to this system. It is **two boundary crossings** (out at M1, in at M2) separated by surroundings. That differs from incorrectly describing a single external input at the battery side while ignoring the gap.

**Measurement placement vs system membership.** Which components belong to the system is fixed by the **boundary definition**. **Meters** report what crosses **their** locations; placing a meter does not by itself redefine inclusion. An investigator must align bookkeeping with both the chosen boundary and where each observation was taken.

```mermaid
flowchart LR
    subgraph selected [Selected system: battery plus inverter, DC conductors excluded]
        BAT[Battery]
        INV[Inverter]
    end
    subgraph surroundings [Surroundings]
        DC[External DC conductors]
    end
    BAT -->|"electrical exit at M1"| DC
    DC -->|"electrical entry at M2"| INV
    INV -->|"electrical exit at M3"| OUT[Loads and AC wiring outside]
```

### Accounting analogy

In **consolidated corporate accounting**, transactions between divisions are internal. When divisions are rolled up, internal debits and credits **cancel**, leaving only flows with the outside world. The company did not stop moving money; the **bookkeeping scope** changed.

### Software analogy

In **service and component boundaries**, calls between modules are “internal implementation” at a higher abstraction level. A monitor at the API edge sees request and response energy metaphorically as boundary crossings; a monitor inside the service sees only internal hand-offs. The running system is unchanged; **observability** changes with the chosen seam.

### Physical constraints persist

No boundary choice removes **established physical principles**. Conservation of energy still constrains any valid bookkeeping once **all** relevant boundary crossings, storage changes, and explicitly modeled internal accumulations are accounted for. Abstraction reorganizes the ledger; it does not suspend physics.

## Physical components and measurement locations

### Canonical educational installation

Energy flows in the teaching scenario along:

**Battery → external DC conductors → inverter → external AC conductors → household loads**

Surroundings include the **ambient environment** (air, structures), any **thermal** energy exchange with that environment, and equipment **not** included inside the drawn boundary.

```mermaid
flowchart LR
    subgraph batt_sys [Battery physical volume]
        Bint[Battery internals]
    end
    subgraph dc_sub [External DC conductors subsystem]
        DC[DC conductors and connections]
    end
    subgraph inv_sys [Inverter physical volume]
        Iint[Inverter internals]
    end
  subgraph ac_ext [Outside combined battery or DC or inverter boundary]
        AC[External AC conductors]
        L[Household loads]
    end
    Bint -->|electrical at DC output terminals| DC
    DC -->|electrical at inverter DC input terminals| Iint
    Iint -->|electrical at AC output terminals| AC
    AC --> L
    batt_sys -.->|potential thermal to surroundings| ENV[(Surroundings / environment)]
    inv_sys -.->|potential thermal to surroundings| ENV
    dc_sub -.->|potential thermal to surroundings| ENV
```

**Diagram conventions (this lesson).** Arrows show **conceptual energy-flow schematics**, not electrical wiring diagrams. Solid arrows are **electrical** paths required for the story. Dotted arrows are **potential unmeasured thermal** transfers. Components inside labeled subgraphs are **physical volumes**; conductors are shown **explicitly** so inclusion in a boundary is never ambiguous.

### Observation table

| Label | Location or meaning | Value (kWh) |
| --- | --- | ---: |
| **M0** | Reported **decrease in stored battery energy** (estimate or BMS-reported accounting change, **not** a direct measurement of energy crossing the battery's outer surface) | 5.0 |
| **M1** | Electrical energy measured at **battery DC output terminals**, **before** external DC conductors | 4.9 |
| **M2** | Electrical energy measured at **inverter DC input terminals**, **after** external DC conductors | 4.8 |
| **M3** | Electrical energy measured at **inverter AC output terminals**, **before** external AC conductors | 4.5 |

**M0** is not interchangeable with **M1**. A stored-energy decrease is an **accounting change in the battery's internal energy reservoir**, inferred from chemistry, voltage, coulomb counting, or manufacturer tables—not the same observational type as terminal electrical energy.

```mermaid
flowchart LR
    M0(("M0: stored energy decrease 5.0 kWh"))
    M1(("M1: 4.9 kWh at battery DC output"))
    M2(("M2: 4.8 kWh at inverter DC input"))
    M3(("M3: 4.5 kWh at inverter AC output"))
    subgraph included_demo [Example: battery + DC + inverter boundary]
        direction TB
        M0 --- Bterm[Battery terminals]
        Bterm --- M1
        M1 --- DCseg[External DC conductors]
        DCseg --- M2
        M2 --- Iterm[Inverter terminals]
        Iterm --- M3
    end
    M3 --- ACseg[External AC conductors and loads excluded]
```

### Educational assumptions

- No solar or generator **charging** during the interval.
- No additional electrical energy **sources** between measurement points.
- No **branching** electrical paths between M1, M2, and M3.
- Measurements refer to **synchronized** intervals covering the same operating period.
- **External DC conductors** form a distinct subsystem between M1 and M2.
- **External AC conductors** and **household loads** are **excluded** from the combined battery / DC / inverter boundary when that combined boundary is discussed below.
- **Instrument accuracy** has not necessarily been independently established.
- **Thermal** energy transfers and **internal energy accumulation** (temperature rise) have not been independently quantified in this dataset.

## Observed energy discrepancies

Define an **observed residual** (for this lesson) as the difference remaining after subtracting the quantities currently accounted for in the **selected bookkeeping expression** for a boundary. The expression used here compares **paired** quantities along the chain M0–M3; it is **not** a complete first-law balance with every thermal term explicit.

An **observed electrical energy residual** is **not** the same claim as **verified physical energy dissipation**. Dissipation is one **possible** explanation among several.

### Residuals by system boundary

Using the canonical values:

| System boundary | Bookkeeping contrast | Observed residual (kWh) |
| --- | --- | ---: |
| Battery only | $E_0 - E_1$ with $E_0$ from M0, $E_1$ from M1 | 0.1 |
| DC conductors only | $E_1 - E_2$ | 0.1 |
| Inverter only | $E_2 - E_3$ | 0.3 |
| Battery + DC conductors | $E_0 - E_2$ | 0.2 |
| Battery + DC conductors + inverter | $E_0 - E_3$ | 0.5 |

Compare also to the **aggregate battery-to-household energy discrepancy** if only M0 and downstream AC load metering existed: $5.0 - 4.5 = 0.5$ kWh **localizes neither** the battery–terminal gap, DC segment, nor inverter segment without the intermediate meters.

### What residuals do not prove

These numbers **do not**, by themselves, establish:

- That **0.3 kWh** was physically dissipated **inside the inverter**.
- That **0.1 kWh** was lost **only** as heat in the DC conductors.

Competing explanations always remain in play until ruled out with **independent** evidence:

| Explanation class | Examples |
| --- | --- |
| **Physical dissipation or transformation** | $I^2R$ heating in conductors, switching and conduction loss in the inverter |
| **Measurement error** | Calibration drift, phase error, integration window mismatch |
| **Unaccounted boundary crossings** | Stray paths, parallel leakage, auxiliary taps not modeled |
| **Internal energy accumulation** | Device temperature rising—energy stored **inside** the boundary as thermal internal energy |
| **Incorrect measurement assumptions** | Treating M0 as if it were measured at the same interface as M1 |

### Electrical conversion, internal thermal energy, and boundary heat transfer

When electrical energy is **transformed into thermal form inside** a component, that energy may **increase internal thermal energy** (for example temperature rise) rather than immediately appearing as **heat transferred across the system boundary**.

These are related but distinct bookkept quantities at the lesson’s level of detail:

| Idea | Typical quantity | Role in this lesson |
| --- | --- | --- |
| **Electrical energy converted internally** | Energy (kWh) no longer in electrical form inside the boundary | May raise **stored internal thermal energy** |
| **Accumulated internal thermal energy change** | Energy (kWh) associated with temperature rise of mass inside the boundary | Not the same as electrical residual unless a full balance is written |
| **Heat transfer across the boundary** | Energy (kWh) transferred by heat during the interval; **heat flux** is the corresponding **rate** (power) | Boundary-crossing term in a thermal-aware balance |

**Educational illustration (not an experimental result):** an inverter cabinet might warm from **20°C to 50°C** during operation. That warming implies **additional internal thermal energy** stored in the cabinet relative to the start of the interval. **Heat leaving** the boundary to the surroundings is a separate term: it depends on **heat flux** integrated over time (or an equivalent energy accounting), and on whether the boundary is the **electronics**, the **enclosure surface**, or a **control volume** including air gaps.

Do **not** equate every unaccounted kilowatt-hour of **electrical** bookkeeping with **heat transferred outward** instantaneously, nor with **conversion to internal thermal energy** without independent thermal evidence.

## Composability and telescoping sums

**Composability** means subsystem representations that use **compatible interface quantities** can be combined into a coherent larger-system representation.

**Telescoping sum** refers to a sum in which intermediate terms cancel algebraically.

Let:

- $E_0$ = positive magnitude of reported stored-energy decrease (M0).
- $E_1, E_2, E_3$ = electrical energy observations at M1, M2, M3.

Subsystem residuals:

$$
R_{\text{battery}} = E_0 - E_1
$$

$$
R_{\text{cables}} = E_1 - E_2
$$

$$
R_{\text{inverter}} = E_2 - E_3
$$

Aggregating the three:

$$
R_{\text{total}} = (E_0 - E_1) + (E_1 - E_2) + (E_2 - E_3) = E_0 - E_3
$$

### Internal transfer cancellation

Adjacent subsystem expressions share an interface quantity ($E_1$ between battery and cables, $E_2$ between cables and inverter). The same quantity appears with **opposite sign**, so it **cancels** in the sum. That cancellation is **algebraic**, not a separate physical law.

| Idea | Role |
| --- | --- |
| **Conservation of energy** | Physical principle governing real transfers and storage changes when **all** relevant terms are included |
| **Telescoping cancellation** | Property of how subsystem ledgers were **defined** using shared interface measurements |

The identity $R_{\text{battery}} + R_{\text{cables}} + R_{\text{inverter}} = E_0 - E_3$ holds **even if** $E_1$ or $E_2$ are **wrong**, as long as the same wrong value is reused consistently at both adjacent interfaces.

**Do not** treat mathematical reconciliation across subsystems as independent proof of (a) measurement accuracy or (b) complete physical accounting including thermal terms.

Composability supports **progressive refinement**: start with an aggregate residual ($E_0 - E_3$), then decompose into subsystems when instrumentation and objectives justify finer attribution.

## Measurement faults and aggregate insensitivity

### Educational fault injection

Suppose the **true** M2 energy transfer is **4.8 kWh**, but a **faulty** report gives **4.6 kWh**. All other observations stay the same. **Underlying physical behavior is unchanged**; only the representation changes.

| System boundary | Original residual (kWh) | Faulty residual (kWh) |
| --- | ---: | ---: |
| Battery only | 0.1 | 0.1 |
| DC conductors only | 0.1 | 0.3 |
| Inverter only | 0.3 | 0.1 |
| Combined battery + DC + inverter | 0.5 | 0.5 |

The fault **redistributes** residuals between the DC and inverter subsystems but **leaves the aggregate** unchanged.

### General error at a shared interface

Let $\hat{E}_2 = E_2 + \epsilon$ be the **reported** value, with $\epsilon$ the error at the shared DC-side interface. Assume other readings are exact for this illustration.

$$
\hat{R}_{\text{cables}} = E_1 - E_2 - \epsilon
$$

$$
\hat{R}_{\text{inverter}} = E_2 - E_3 + \epsilon
$$

$$
\hat{R}_{\text{cables}} + \hat{R}_{\text{inverter}} = E_1 - E_3
$$

The **sum** of cable and inverter residuals is **insensitive** to $\epsilon$. An investigator who checks only **aggregate** reconciliation cannot detect this particular fault from that check alone.

### Large errors and negative residuals

Sufficiently large $\epsilon$ can make **one** subsystem residual **negative** while the aggregate remains consistent with the **uncorrupted** end-to-end contrast $E_0 - E_3$. A negative residual does **not** automatically prove instrumentation error; omitted inputs, wrong boundaries, and internal energy accumulation must also be considered.

### Balanced checkbook analogy (learner)

Reconciliation can succeed **arithmetically** while individual line items are wrong—the ledger balances with incorrect transactions. **Raw measurements** can also show residuals because of **uncertainty, noise, and incomplete accounting** without any deliberate fault. **Mathematical reconciliation is insufficient** to independently establish **measurement validity**; a consistent sum does not prove that each meter read the truth.

## Three distinct forms of validity

| Concept | Scientific question |
| --- | --- |
| **Mathematical consistency** | Do the quantities reconcile algebraically under the chosen definitions? |
| **Measurement validity** | Do observations accurately represent the physical quantities they claim to measure at the stated locations? |
| **Physical consistency** | Is the proposed behavior compatible with established physical principles once **all** relevant transfers and storage changes are considered? |

These forms are **related but not interchangeable**:

- A mathematically consistent dataset may contain **inaccurate** measurements.
- A model may **reproduce** inaccurate observations without matching underlying physics.
- A measurement fault changes our **representation** of reality, not necessarily reality itself.

## Scientific rigor and diagram clarity

**Lesson insight:** An **ambiguously defined** experiment—or schematic that hides whether conductors and meters are included—can undermine scientific reasoning **even when the algebra is correct**.

After learner feedback, this lesson adopts explicit diagram conventions:

1. **Name physical components** (battery internals, external conductors, inverter internals, loads, surroundings).
2. **Show connecting conductors separately** when they can be their own subsystem.
3. **Mark terminal measurement locations** (M1–M3) distinctly from stored-energy accounting (M0).
4. **Draw system boundaries** and list included vs excluded components.
5. **Separate measured electrical transfers** from **potential unmeasured thermal** transfers.
6. **Label omitted processes** and simplifying assumptions.

Earlier informal diagrams that omitted conductors or left meter placement implicit are **not** adequate standards for this curriculum going forward.

## Learning status and next topic

| Section | Status |
| --- | --- |
| Physical systems, boundary selection, and measurement locations (this document) | **Complete** |
| Open, closed, and isolated physical systems | **Next** — not started |

Foundational Concept 2 overall remains **in progress**. Do not treat later sections (formal open/closed/isolated classification, complete energy balances with thermal terms) as mastered until documented.

## Navigation

- [Lesson README](./README.md)
- [Foundational Concept 1](./01-model-vs-reality.md)
- [Comprehension exercises](./exercises.md#foundational-concept-2-system-boundaries-and-abstraction)
- [Research notes](./research-notes.md)
- [Engineering implications](./engineering-implications.md)