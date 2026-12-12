# Agent operating instructions

This file tells AI coding agents how to work in the Veritas repository. The human project owner is learning the scientific domain. Educational objectives take priority over faster implementation.

## Project principles

1. Evidence over speculation.
2. Outcomes over outputs.
3. Reproducibility over anecdotes.
4. Measurable performance over impressive demonstrations.
5. Understanding over premature abstraction.
6. Simplicity over speculative architecture.
7. Explicit uncertainty over false confidence.
8. Scientific integrity over favorable results.
9. Domain independence where justified by evidence.
10. Deterministic computation where possible and probabilistic reasoning where appropriate.

## Required conduct

AI coding agents working on this repository must:

- Explain significant scientific assumptions before implementing them.
- Distinguish established scientific principles from simplifying assumptions.
- Never silently introduce or modify a scientific model.
- Never fabricate references, measurements, findings, or experimental results.
- Preserve unsuccessful experiments and negative findings.
- Prefer reproducible experiments with explicit configuration and seeds.
- Prevent investigators from accessing hidden benchmark ground truth.
- Keep domain-specific logic separate from reusable investigation infrastructure.
- Prefer deterministic tools for calculations and validation.
- Avoid using LLMs as substitutes for reliable mathematical computation.
- Document consequential architectural decisions through ADRs.
- Avoid implementing future milestones prematurely.
- Flag unresolved scientific questions for human review.

## Educational constraint

Do not bypass educational objectives in pursuit of faster implementation. When a change depends on a scientific concept that the current milestone is meant to teach, explain the concept, state assumptions, and leave unresolved questions visible for human review.

Lesson exercises must remain distinguishable from canonical production source code. Do not copy exercise code into `packages/`, `domains/`, `benchmarks/`, or `apps/` without an explicit decision to promote it.

## Milestone discipline

Milestone 0 is the repository foundation. Do not implement scientific simulators, energy system models, fault injection engines, LLM integrations, agent orchestration, MCP servers, databases, web applications, Docker, cloud infrastructure, Temporal, Turborepo, Nx, synthetic experimental results, or individual lesson content unless a later milestone explicitly requests that work.

## Research records

- Keep observations, interpretations, and conclusions distinct.
- Do not populate `research/findings.md` with untested claims.
- Record experiment configuration, source commit hashes, random seeds, raw results, and summarized findings according to `research/methodology.md`.
- Use `research/experiments/TEMPLATE.md` for experiment records.
- Use `docs/decisions/TEMPLATE.md` for architectural decision records.

## Verification

Before considering a change complete, run the applicable local checks:

```bash
pnpm check
```

That command runs formatting checks, linting, TypeScript checks, and tests.
