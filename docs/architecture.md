# Architecture

This document describes the repository architecture established in Milestone 0 and the boundaries later work should respect. It does not describe implemented scientific or AI systems, because none exist yet.

## Purpose

The repository must support learning, reproducible research, and reusable software without collapsing those activities into one undifferentiated tree.

## Current structure

- Root configuration defines TypeScript, linting, formatting, testing, workspace membership, and continuous integration.
- `lessons/` holds the curriculum and will later hold lesson exercises.
- `research/` holds methodology and experiment records.
- `domains/` is reserved for domain-specific scientific logic.
- `packages/` is reserved for reusable libraries.
- `benchmarks/` is reserved for evaluation harnesses, fixtures, and published results.
- `apps/` is reserved for applications.
- `docs/` holds architecture, glossary, roadmap, proposal status, and ADRs.

## Planned boundaries

When implementation begins, the intended separation is:

1. Domain models describe a scientific system and its measurements.
2. Reusable investigation infrastructure operates on observations, hypotheses, experiments, and evidence without embedding one domain's physics.
3. Benchmarks evaluate investigators and withhold hidden ground truth from the system under test.
4. Applications, if needed, compose these parts.

Domain independence is a goal to be justified by evidence, not assumed in advance.

## Tooling

- TypeScript with strict compiler settings
- Node.js Active LTS
- pnpm workspaces
- Vitest
- Biome
- GitHub Actions

Workspace membership is declared for `packages/*`, `apps/*`, `domains/*`, and `benchmarks/*`. No workspace packages are created until there is real code to hold.

## Temporary accommodations for an empty codebase

Milestone 0 has configuration and documentation, and it has no production source or tests.

- `tsconfig.json` includes `vitest.config.ts` so type checking has an input file. TypeScript reports an error when a project has no inputs.
- `vitest.config.ts` sets `passWithNoTests: true` so `pnpm test` succeeds before the first test exists.
- Lesson files are excluded from type checking and from the production test include patterns, so future exercises remain separate from canonical source.

Remove `passWithNoTests` when the first real test suite exists.

## Decisions

The initial architecture is recorded in `docs/decisions/ADR-0001-repository-architecture.md`. Later consequential decisions should be recorded as ADRs.
