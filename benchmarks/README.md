# Benchmarks

This directory is reserved for scientific evaluation: harnesses, curated fixtures, and published results.

## Responsibilities

- Measure investigation quality against defined tasks and metrics.
- Keep evaluation procedures reproducible.
- Store small, curated fixtures and published results that belong in version control.

## Boundaries

- Investigators under evaluation must not access hidden benchmark ground truth.
- Benchmark code evaluates systems. It does not replace experiment records in `research/`.
- Large generated datasets and temporary artifacts stay out of version control unless they are deliberately published.
- Do not add synthetic experimental results.

## Status

No benchmark harness, fixtures, or published results exist yet. Scientific evaluation is planned for a later milestone.
