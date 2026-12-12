# Applications

This directory is reserved for applications, such as command-line tools or later user-facing surfaces.

## Responsibilities

- Host runnable applications when a later milestone needs them.
- Compose libraries from `packages/`, `domains/`, and `benchmarks/` rather than duplicating their logic.

## Boundaries

- Do not scaffold empty application packages.
- Do not introduce web applications, databases, or orchestration frameworks in Milestone 0.
- Application code must not become the only place where scientific behavior is defined.

## Status

No applications exist yet.
