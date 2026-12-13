# Lesson 01: Research notes

Durable scientific insights from Foundational Concept 1. This file **does not** replace [01-model-vs-reality.md](./01-model-vs-reality.md); it captures takeaways intended to inform future research records and architecture without duplicating the full lesson text.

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

## Connections

- Provisional capability mapping: [engineering-implications.md](./engineering-implications.md)
- Repository research conventions: [research/methodology.md](../../research/methodology.md)
- Exercise reasoning trail: [exercises.md](./exercises.md)