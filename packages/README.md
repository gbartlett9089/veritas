# Packages

This directory is reserved for reusable software libraries.

## Responsibilities

- Hold production code that is shared across experiments, domains, or applications.
- Prefer small modules with explicit behavior and tests.
- Support deterministic computation and validation where the scientific question allows it.

## Boundaries

- Packages should remain independent of any one scientific domain where evidence justifies that independence.
- Domain-specific models belong in `domains/`.
- Evaluation harnesses belong in `benchmarks/`.
- Applications belong in `apps/`.
- Lesson exercises belong in `lessons/` and stay distinguishable from canonical production source.
- Do not scaffold empty packages or speculative interfaces.

## Status

No packages exist yet. Packages will be added when a later milestone has a concrete software need.
