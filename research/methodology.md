# Research methodology

This document defines how Veritas records and interprets research. It applies to experiments, findings, and any later benchmark evaluation.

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

## Observations, interpretations, and conclusions

Keep these distinct in every experiment record and finding:

- **Observations** are recorded measurements, outputs, and events.
- **Interpretations** explain what those observations may mean, including alternative readings.
- **Conclusions** state what the experiment supports, does not support, or leaves unresolved, together with uncertainty and limitations.

Do not present an interpretation as an observation. Do not present a conclusion as if it were measured directly.

## Experiment records

Each experiment uses `research/experiments/TEMPLATE.md` and includes:

- Experiment ID and title
- Research question
- Hypothesis
- Competing hypotheses, where applicable
- Experimental design
- Independent variables
- Dependent variables
- Controlled variables
- Baseline
- Evaluation metrics
- Dataset provenance
- Reproduction instructions
- Random seeds and configuration
- Model identifiers and parameters, where applicable
- Results
- Interpretation
- Limitations
- Threats to validity
- Conclusion
- Follow-up questions

## Identifiers

- Experiments use identifiers of the form `EXP-0001`, `EXP-0002`, and so on.
- Hypotheses use identifiers of the form `H-0001`, `H-0002`, and so on.
- Findings use identifiers of the form `F-0001`, `F-0002`, and so on.

Assign the next unused identifier. Do not reuse identifiers after withdrawal.

## Configuration and provenance

Record enough information to repeat the experiment:

- Source commit hash of the code that ran
- Experiment configuration, stored with the record
- Random seeds
- Runtime versions, including Node.js and package versions when software is involved
- Model identifiers and parameters, where applicable
- Dataset provenance, including origin, version, license, and any preprocessing
- Command or procedure used to execute the experiment

A suggested layout for a completed experiment is:

```text
research/experiments/EXP-0001/
├── record.md
├── config.json
├── COMMIT
├── raw/
└── summary.md
```

- `record.md` follows the experiment template.
- `config.json` stores the exact configuration.
- `COMMIT` stores the source commit hash.
- `raw/` stores raw results.
- `summary.md` stores summarized findings derived from those raw results.

Create this layout when an experiment is actually run. Milestone 0 provides the template only.

## Raw results and summarized findings

- Raw results are the primary record. Summaries must be traceable to raw results.
- Summarized findings belong in the experiment record and, after review, in `findings.md`.
- Do not replace raw results with a summary.
- Preserve unsuccessful experiments and negative findings.

## Integrity rules

- Never fabricate experimental results or populate findings with untested claims.
- Never fabricate references, measurements, or provenance.
- Report uncertainty explicitly.
- Record limitations and threats to validity even when results are favorable.
- Keep investigators from accessing hidden benchmark ground truth.

## Version control

- Small, curated benchmark fixtures and published experiment results may be committed.
- Large generated datasets and temporary experiment artifacts stay out of version control unless they are deliberately published.
- Secrets and local environment files stay out of version control.

## Review

Unresolved scientific questions are flagged for human review. A finding is added to `findings.md` only after the underlying experiment record exists and has been reviewed.
