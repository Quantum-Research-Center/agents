# Study title

**Question.** Which guarantee is being tested, for whom, and under what intervention?

## Model and scope

- Give the horizon, time step, state variables, initial conditions, observation and transition laws.
- Specify what the agent proposes, what the supervisor can change and what actually executes.
- For each participant list visible history, available memory, private randomness and shared signals.
- List admissible worlds $m \in \mathcal{M}$ and designs $d \in \mathcal{D}$. Who chooses first? Which parameters stay fixed? Which dependencies are allowed?
- Give one plausible situation outside this model.

## Specification

Define trace functions for harm $H$, timely harmless completion $G$ and resource use $C$. Include stopping, missed deadlines, recovery and cases where outcomes are unobserved. Explain who set the thresholds and why. State the training reward separately.

$$
\exists d\in\mathcal D\quad\forall m\in\mathcal M:\quad
\mathbb E_m^d[H]\le\delta,\quad
\mathbb E_m^d[G]\ge\gamma,\quad
\mathbb E_m^d[C]\le b.
$$

Replace expected limits with pathwise or group-specific constraints where warranted. Specify whether a zero-risk, always-stop policy qualifies.

## Evidence and result

1. State a baseline and an implementable candidate. Give their scores in each world.
2. Give a lower bound, impossibility proof or counterexample. Which designs does it cover?
3. Report the remaining gap. Distinguish an infeasible specification from a failed search.
4. For experiments, give the sampling law, comparator, denominators, confidence level, stopping rule and independent evaluation procedure. Include how labels were validated.
5. Change one assumption and repeat. Identify the first step in the argument that changes.

## Reproduction

Link the source papers, theorem numbers, model inputs, code, tests and outputs. Mark project calculations separately from published results. State the unresolved question and the evidence that would resolve it.
