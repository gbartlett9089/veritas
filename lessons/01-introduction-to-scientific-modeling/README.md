# Lesson 01: Introduction to Scientific Modeling

## Overview

This lesson develops the conceptual foundation for Veritas work on a simulated off-grid solar and battery energy system. The focus is not yet on writing production code. The focus is on what a scientific model is, what it is allowed to omit, and how modeling choices connect to hypotheses, experiments, and evidence.

Foundational Concept 1 (**The Model Is Not the System**) is complete.

Foundational Concept 2 (**System Boundaries and Abstraction**) is **in progress**. The section **Physical Systems, Boundary Selection, and Measurement Locations** is complete; **Open, Closed, and Isolated Physical Systems** is next.

## Learning objectives

By the end of Lesson 01, you should be able to:

- Explain what a scientific model is and what it is not, using the off-grid energy system as a running example.
- Distinguish physical principles, modeling assumptions, parameters, inputs, observations, and predictions.
- Describe when simpler models are preferable to more complex ones.
- Relate power and energy mathematically and use integration to accumulate time-varying losses.
- Compare physics-based, data-driven, and hybrid modeling approaches at a conceptual level.
- Form competing hypotheses for observed discrepancies and recognize observational equivalence.
- Explain identifiability and design experiments intended to distinguish competing explanations.
- State conclusions in proportion to the evidence that supports them.

## Prerequisites

Familiarity assumed from prior study and professional experience:

- Software architecture and purpose-specific abstraction
- Calculus (derivatives and definite integrals)
- Linear algebra and probability at an introductory level
- Regression modeling and the bias–variance trade-off at a conceptual level

No formal background in physical sciences or scientific computing is assumed. Terminology is defined in the lesson documents as it appears.

## Curriculum and completion status

| Topic | Status |
| --- | --- |
| Foundational Concept 1: The Model Is Not the System | Complete |
| Physical systems, boundary selection, and measurement locations (Concept 2, Part 1) | Complete |
| Open, closed, and isolated physical systems (Concept 2, Part 2) | Next — not started |
| Foundational Concept 2: System Boundaries and Abstraction (overall) | In progress |
| Model Inputs, Outputs, State, Parameters, and Assumptions | Not started |
| Temporal Modeling and System Dynamics | Not started |
| Model Predictions and Observations | Not started |
| Model Validation | Not started |
| Uncertainty and Model Error | Not started |
| Practical Computational Exercises | Not started |
| Implementation Specification | Not started |

**Lesson status:** In progress (Foundational Concept 1 complete; Foundational Concept 2 started).

## Supporting documentation

| Document | Purpose |
| --- | --- |
| [01-model-vs-reality.md](./01-model-vs-reality.md) | Core teaching material for Foundational Concept 1 |
| [02-system-boundaries-and-abstraction.md](./02-system-boundaries-and-abstraction.md) | Concept 2 (Part 1): boundaries, measurements, composability |
| [exercises.md](./exercises.md) | Comprehension exercises with original reasoning and mentor feedback |
| [research-notes.md](./research-notes.md) | Durable scientific insights distilled from the lesson |
| [engineering-implications.md](./engineering-implications.md) | Provisional requirements for future Veritas capabilities |

## Relationship to Veritas

Veritas is an autonomous scientific investigation project whose initial domain is off-grid energy telemetry ([project proposal](../../docs/proposal.md)). The proposal describes a simulator with hidden ground truth, read-only observations for an investigating agent, and an independent evaluator.

This lesson supplies vocabulary and habits that later implementation must respect:

- Models are purposeful simplifications, not copies of reality.
- Competing hypotheses must be generated and tested, not assumed.
- Experiments should be informative, not merely larger.
- Conclusions must not outrun evidence.

Production code for the energy system model belongs in future milestones ([curriculum overview](../README.md)). Lesson material stays under `lessons/` and remains separate from canonical source in `domains/`, `packages/`, and `benchmarks/`.

## Cross-references

- [Research methodology](../../research/methodology.md) — how experiments and findings are recorded in the repository
- [Glossary](../../docs/glossary.md) — shared investigation vocabulary
- [Architecture (high level)](../../docs/architecture.md) — planned separation of domains, packages, and benchmarks