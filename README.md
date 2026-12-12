# Veritas

Veritas is an experimental framework for autonomous, hypothesis-driven AI investigation, scientific reasoning, and evidence-based discovery under constrained computational budgets.

This repository is a research engineering project and an educational path into scientific computing and autonomous scientific discovery. The long-term research objectives below describe questions the project intends to investigate. They are not claims of existing capabilities.

## Problem

Scientific investigation requires more than generating plausible explanations. An investigator must notice that something is wrong, form competing hypotheses, choose experiments that can distinguish among them, gather and evaluate evidence, revise conclusions when observations change, and report uncertainty honestly.

Autonomous AI systems are often evaluated on fluent output. Veritas is intended to study a different question: whether an autonomous system can conduct a disciplined investigation of an unfamiliar system while remaining inside computational, financial, and experimental constraints.

The project starts from a simple observation. Impressive demonstrations are easy to over-interpret. Measurable investigation quality, recorded with enough detail to reproduce, is the standard this repository is being built to support.

## Vision

The long-term objective is to investigate whether autonomous AI systems can:

- Identify anomalies in unfamiliar systems.
- Form competing hypotheses.
- Select informative experiments.
- Gather and evaluate evidence.
- Revise conclusions based on new observations.
- Quantify uncertainty.
- Operate within computational, financial, and experimental constraints.
- Generalize across scientific domains.

If those capabilities can be studied rigorously, Veritas should make the investigation process inspectable: what was observed, what was hypothesized, what was tested, what evidence changed the conclusion, and how confident the investigator was entitled to be.

## Scientific investigation lifecycle

The planned investigation lifecycle is a research target, not an implemented pipeline:

1. **Observe.** Collect measurements from a system under study, including incomplete or noisy observations.
2. **Detect anomalies.** Identify behavior that is unexpected relative to a model, baseline, or prior observation, while distinguishing genuine anomalies from data-integrity problems.
3. **Form hypotheses.** Represent competing explanations, including the possibility that the current model or data are inadequate.
4. **Design experiments.** Select actions expected to discriminate among hypotheses under budget constraints.
5. **Gather evidence.** Execute experiments or request measurements and record configuration, seeds, and provenance.
6. **Evaluate evidence.** Compare observations with predictions, update confidence, and keep observations distinct from interpretations.
7. **Revise conclusions.** Change, reject, or retain hypotheses based on evidence, and record uncertainty explicitly.
8. **Report.** Preserve successful and unsuccessful investigations, limitations, and threats to validity.

Later milestones will decide which parts of this lifecycle are automated, which remain human-supervised, and how each step is measured.

## Learning and research approach

The repository supports three activities of equal importance:

1. **Learning scientific concepts.** The owner is an experienced software engineer entering this domain. Lessons exist so scientific ideas are understood before they are encoded.
2. **Conducting reproducible research experiments.** Claims about investigation quality must come from recorded experiments, not from anecdotes or demonstrations.
3. **Developing real, reusable software.** Production code should be small, testable, and justified by what the research actually needs.

The preliminary curriculum lives in [`lessons/README.md`](lessons/README.md). It is provisional and will change as the work proceeds. Lesson exercises remain separate from canonical production source.

Research conventions live in [`research/README.md`](research/README.md) and [`research/methodology.md`](research/methodology.md). Experiment records use [`research/experiments/TEMPLATE.md`](research/experiments/TEMPLATE.md). Observations, interpretations, and conclusions are kept distinct. Unsuccessful experiments and negative findings are retained.

## Planned architecture

No scientific or AI functionality is implemented in Milestone 0. The planned architecture is a set of boundaries that later work should respect:

- **Domains** contain domain-specific models, simulators, and measurement semantics.
- **Packages** contain reusable investigation infrastructure that should remain independent of any one scientific domain where evidence justifies that independence.
- **Benchmarks** evaluate investigation quality without exposing hidden ground truth to the investigator under test.
- **Apps** host user-facing or orchestration surfaces only when a later milestone needs them.
- **Research** stores methodology, experiment records, and findings.
- **Lessons** store educational material and exercises.

Deterministic tools are preferred for calculation and validation. Language models, if introduced later, are not a substitute for reliable mathematical computation. Domain-specific logic stays separate from reusable investigation infrastructure.

See [`docs/architecture.md`](docs/architecture.md) and [`docs/decisions/ADR-0001-repository-architecture.md`](docs/decisions/ADR-0001-repository-architecture.md).

## Repository organization

```text
veritas/
├── README.md
├── AGENTS.md
├── CONTRIBUTING.md
├── LICENSE
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
├── biome.json
├── vitest.config.ts
├── lessons/
├── research/
├── domains/
├── packages/
├── benchmarks/
├── apps/
├── docs/
└── .github/workflows/
```

| Path | Responsibility |
| --- | --- |
| `lessons/` | Learning curriculum and future lesson exercises |
| `research/` | Methodology, hypotheses register, experiment records, findings |
| `domains/` | Future domain-specific scientific models and adapters |
| `packages/` | Future reusable libraries |
| `benchmarks/` | Future evaluation harnesses, fixtures, and published results |
| `apps/` | Future applications, added only when needed |
| `docs/` | Proposal status, architecture, glossary, roadmap, and ADRs |

Directory-level README files describe each area's responsibilities and boundaries. Empty application packages and speculative interfaces are intentionally absent.

## Development setup

Requirements:

- Node.js 26.15.0, the Active LTS release pinned in [`.nvmrc`](.nvmrc)
- pnpm 12.29.0, pinned in `package.json` via `packageManager`

```bash
# Use the pinned Node.js version, for example with nvm:
nvm install
nvm use

# Enable the pinned package manager if needed:
corepack enable
corepack prepare pnpm@12.29.0 --activate

pnpm install
pnpm check
```

Root commands:

| Command | Purpose |
| --- | --- |
| `pnpm install` | Install workspace dependencies |
| `pnpm lint` | Lint with Biome |
| `pnpm format` | Format supported source and configuration files |
| `pnpm format:check` | Check formatting without writing |
| `pnpm typecheck` | Run the TypeScript compiler with strict settings |
| `pnpm test` | Run Vitest |
| `pnpm check` | Run formatting, linting, type checking, and tests |

Until production source exists, type checking includes the Vitest configuration, and the test runner is configured to succeed when no tests are present. Those accommodations are temporary and documented in [`docs/architecture.md`](docs/architecture.md).

## Reproducibility principles

- Record experiment configuration, source commit hashes, random seeds, and environment details with each run.
- Prefer deterministic computation where the scientific question allows it.
- Keep raw results separate from summarized findings.
- Preserve unsuccessful experiments and negative findings.
- Keep small curated benchmark fixtures and published experiment results eligible for version control.
- Keep large generated datasets and temporary experiment artifacts out of version control unless they are deliberately published.
- Never fabricate measurements, references, findings, or experimental results.

The project principles are stated in [`AGENTS.md`](AGENTS.md) and [`research/methodology.md`](research/methodology.md).

## Current project status

Milestone 0 establishes the repository foundation: documentation, research templates, development tooling, and continuous integration.

The repository currently contains:

- Project principles and agent operating instructions
- A provisional learning curriculum
- Research methodology and an experiment template
- An initial architectural decision record
- TypeScript, pnpm workspace, Biome, Vitest, and GitHub Actions configuration

The repository currently does not contain:

- Scientific simulators or energy system models
- Fault injection, hypothesis engines, or investigation agents
- LLM integrations
- Experimental results
- Individual lesson content

`docs/proposal.md` is marked pending because the original project proposal is not available in this repository.

## Planned milestones

The following sequence is provisional and aligned with the learning curriculum. Later milestones should be started only when the preceding scientific and engineering work justifies them.

| Milestone | Focus |
| --- | --- |
| 0 | Project foundation |
| 1 | Scientific modeling and an energy system model |
| 2 | Simulation and reproducibility with a seeded simulator |
| 3 | Measurement and noise through sensor simulation |
| 4 | Anomalies and data integrity through fault injection |
| 5 | Hypothesis formation and representation |
| 6 | Experimental design and diagnostic tools |
| 7 | Probability, uncertainty, and confidence assessment |
| 8 | Causal reasoning and an investigation engine |
| 9 | Autonomous AI reasoning with a tool-driven investigator |
| 10 | Scientific evaluation and a benchmark harness |
| 11 | Adaptive decision-making and investigation policy |
| 12 | Generalization to a second scientific domain |

## Known limitations

- No scientific or AI behavior has been implemented or evaluated.
- The curriculum, architecture, and milestone sequence are provisional.
- The original proposal is pending and is not reconstructed here.
- Verification currently covers tooling and configuration. It does not yet cover scientific correctness, because no scientific code exists.
- Empty-codebase accommodations allow type checking and tests to run before source and tests exist.
- Performance, accuracy, and investigation-quality claims are absent because no experiments have been run.

## License

Licensed under the Apache License, Version 2.0. See [`LICENSE`](LICENSE).
