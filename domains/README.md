# Domains

This directory is reserved for domain-specific scientific models, measurement semantics, and adapters.

## Responsibilities

- Hold scientific models that belong to a particular domain, such as a later energy-system model.
- Keep domain assumptions, units, and validity limits visible.
- Provide domain behavior that reusable investigation infrastructure can observe or act upon through explicit interfaces introduced when evidence justifies them.

## Boundaries

- Domain-specific logic stays here, separate from reusable investigation infrastructure in `packages/`.
- Do not place lesson exercises in this directory.
- Do not introduce speculative interfaces in advance of a domain implementation.
- Scientific models must not be introduced or modified silently. Assumptions belong in documentation and, where consequential, in ADRs.

## Status

No domain packages or scientific models exist yet. The first planned domain work is an energy system model in a later milestone.
