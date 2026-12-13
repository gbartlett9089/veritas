# Lesson 01: Research notes

Durable scientific insights from Lesson 01. This file **does not** replace the core lesson documents; it captures takeaways intended to inform future research records and architecture without duplicating the full lesson text.

## Modeling and explanation

1. **A successful prediction does not necessarily imply a correct physical explanation.** Multiple mechanisms can predict the same synthetic or measured outcomes.

2. **The direction of prediction error eliminates explanations.** If the model over-predicts remaining energy, remedies that further increase predicted energy are inconsistent unless the error sign is misread.

3. **Additional model complexity should be justified by evidence or scientific purpose.** Finer-grained parameters are not automatically more accurate.

## Evidence and experiments

4. **Collecting more observations is not equivalent to collecting more informative observations.** Replication of an under-identified design tightens estimates without resolving structural ambiguity.

5. **Competing explanations may be observationally equivalent** under available measurements and experimental layout.

6. **Experimental design should actively address identifiability.** Ask what pattern would falsify one hypothesis while supporting another, then manipulate conditions to produce that pattern.

7. **Derived or estimated quantities conceal measurement assumptions.** Reported SOC is not the same as stored energy unless a model or calibration makes that relationship explicit.

## Conclusions and mechanisms

8. **Scientific conclusions should be proportional to supporting evidence.** A timing pattern is not yet a mechanism; a mechanism is not yet a validated simulator implementation.

9. **Confirming a phenomenon, identifying its cause, and explaining its mechanism are distinct investigative stages.** Each stage has different evidence standards.

10. **Statistical inference and physical constraints complement each other.** Conservation and units eliminate impossible stories; statistics quantify uncertainty within the possible set.

11. **Heat generation, electrical resistance, and related processes may be interdependent**, not independent checkbox explanations. Decomposition experiments should reflect coupling (for example temperature rising with current).

## Engineering consideration (proposed)

12. **A simulated research environment must distinguish simulator ground truth from observations available to the research agent.** If an agent can read hidden state, corruption manifests, or answer keys, investigations may accidentally receive the answers they are supposed to discover. This aligns with the private manifest and evaluator isolation described in [docs/proposal.md](../../docs/proposal.md).

Label: **proposed engineering consideration derived from the lesson**, not an implemented repository requirement.

## System boundaries and measurement (Foundational Concept 2, Part 1)

Insights from [02-system-boundaries-and-abstraction.md](./02-system-boundaries-and-abstraction.md). Numbering continues the list above.

13. **System boundaries are selected relative to scientific objectives.** The same installation may legitimately support multiple boundary definitions.

14. **Energy transfers can change classification from external to internal when boundaries expand.** Cancellation on aggregation is bookkeeping scope, not disappearance of physics.

15. **Measurement location determines which physical processes can be independently investigated.** A household AC meter is not interchangeable with an inverter output terminal meter when AC wiring sits between them.

16. **Stored energy changes are distinct from boundary-crossing energy transfers.** Reported battery energy decrease (M0) is not the same observational type as terminal electrical energy (M1).

17. **Observed electrical discrepancies are not necessarily physical dissipation.** Residuals summarize current accounting, not verified loss mechanisms.

18. **Additional measurements can improve identifiability without necessarily improving measurement precision.** More meters localize questions; calibration still matters.

19. **Internal transfers cancel when compatible subsystem balances are aggregated.** Shared interface quantities appear with opposite sign in adjacent subsystem expressions.

20. **Mathematical reconciliation does not independently establish measurement validity.** Balanced sums can mask wrong line items.

21. **Shared intermediate measurement errors can cancel during aggregation while distorting component-level residuals.** Aggregate checks alone may be blind to particular faults.

22. **Mathematical consistency, measurement validity, and physical consistency must be distinguished.** Each answers a different scientific question.

23. **Thermal energy accumulation differs from heat transfer across a boundary.** Temperature rise stores energy internally; flux across the boundary is a separate term.

24. **Ambiguous boundaries and measurement locations can undermine otherwise correct mathematical reasoning.** Diagrams must show conductors and meter placement explicitly.

25. **Aggregate models may conceal anomalies visible only through subsystem decomposition.** End-to-end residuals redistribute when intermediate instrumentation is added or corrupted.

26. **Independent evidence is necessary to validate quantities whose errors cancel algebraically.** Telescoping insensitivity implies a need for uncorrelated checks.

## Connections

- Provisional capability mapping: [engineering-implications.md](./engineering-implications.md)
- Repository research conventions: [research/methodology.md](../../research/methodology.md)
- Exercise reasoning trail: [exercises.md](./exercises.md)