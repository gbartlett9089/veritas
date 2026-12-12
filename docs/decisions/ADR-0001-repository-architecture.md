# ADR-0001: Repository architecture

- Status: accepted
- Date: 2026-12-12
- Deciders: project foundation milestone

## Context

Veritas needs a lightweight foundation that supports learning scientific concepts, conducting reproducible research experiments, and developing reusable software. Milestone 0 must establish that foundation without implementing scientific or AI functionality, and without scaffolding empty packages or speculative interfaces.

The repository also needs a verification pipeline that works before substantive source code exists.

## Decision

The repository is a pnpm workspace with a private root package and no initial workspace packages.

Directory responsibilities are:

- `lessons/` for the curriculum and future exercises
- `research/` for methodology, hypotheses, experiments, and findings
- `domains/` for future domain-specific scientific logic
- `packages/` for future reusable libraries
- `benchmarks/` for future evaluation harnesses, fixtures, and published results
- `apps/` for future applications
- `docs/` for architecture, glossary, roadmap, proposal status, and ADRs

Tooling choices:

- TypeScript with strict settings, including additional checks beyond `strict`
- Node.js 26.15.0, the Active LTS release at the time of this decision
- pnpm 12.29.0 with a committed lockfile
- Vitest for tests
- Biome for linting and formatting
- GitHub Actions for continuous integration
- Markdown for documentation
- Apache License 2.0, preserving the existing license file

`tsconfig.json` exists at the root so type checking has a project entry point. `tsconfig.base.json` holds shared compiler options for later packages to extend.

Workspace globs cover `packages/*`, `apps/*`, `domains/*`, and `benchmarks/*`. Lesson exercises are excluded from workspace packages, type checking, and production test discovery so they remain distinguishable from canonical source.

Until production source and tests exist:

- Type checking includes `vitest.config.ts` so the compiler has an input file.
- Vitest uses `passWithNoTests: true`.

## Consequences

- Later milestones can add packages without changing the workspace model.
- Empty packages and speculative interfaces are avoided, at the cost of having no package-level TypeScript projects yet.
- The verification pipeline can run in Milestone 0, with temporary accommodations that should be removed once real tests exist.
- Domain-specific logic has a reserved location separate from reusable infrastructure.
- Research records have a dedicated location and template before any experiment is run.

## Alternatives considered

- A single package with `src/` at the root was rejected because the project expects multiple libraries, domains, and applications over time.
- Scaffolding empty packages for each planned deliverable was rejected because Milestone 0 forbids speculative structure.
- Turborepo and Nx were rejected as unnecessary for the current size of the repository.
- npm workspaces were rejected because the project specifies pnpm workspaces.

## References

- Node.js release schedule: https://github.com/nodejs/Release
- pnpm workspaces: https://pnpm.io/workspaces
- TypeScript `strict`: https://www.typescriptlang.org/tsconfig/strict
