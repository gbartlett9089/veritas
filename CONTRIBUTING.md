# Contributing

Veritas is a research and learning repository. Contributions should improve understanding, reproducibility, or software quality, and they should stay inside the current milestone unless the project owner asks for later work.

## Development environment

1. Install Node.js 26.15.0. The version is pinned in `.nvmrc`.
2. Use pnpm 12.29.0, as declared in `package.json`.
3. Install dependencies with `pnpm install`.
4. Run `pnpm check` before proposing a change.

## What belongs where

- `lessons/` holds educational material and exercises.
- `research/` holds methodology, experiment records, and findings.
- `domains/` holds domain-specific scientific logic when that work begins.
- `packages/` holds reusable software.
- `benchmarks/` holds evaluation harnesses, curated fixtures, and published results.
- `apps/` holds applications when a later milestone needs them.
- `docs/decisions/` holds architectural decision records.

Lesson exercises stay separate from production source. Domain-specific logic stays separate from reusable investigation infrastructure.

## Research contributions

Use `research/experiments/TEMPLATE.md` when recording an experiment. Include configuration, source commit hash, seeds, provenance, raw results, and a summary that keeps observations, interpretations, and conclusions distinct.

Do not fabricate results, references, or measurements. Preserve unsuccessful experiments and negative findings. Do not add untested claims to `research/findings.md`.

## Architectural decisions

Record consequential architectural decisions as ADRs under `docs/decisions/`, using `docs/decisions/TEMPLATE.md`. Prefer the simplest design that the current evidence supports.

## Review expectations

A change is ready for review when:

- It matches the current milestone.
- Scientific assumptions are stated.
- Applicable verification commands pass.
- Documentation affected by the change is updated.
- No unsupported performance or capability claims are introduced.
