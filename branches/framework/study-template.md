# Study title

**Question.** What safety claim are we testing, for whom and over what time horizon?

Use the [definitions](index.html#model) and [working axioms](index.html#axioms) below by reference. List any changes.

## Model

- **D1.** Fix the horizon, time step, state, signals, proposed actions and executed actions. Write one complete trace, including how a run ends.
- **D2.** Give the set of worlds $\mathcal M$ and the laws $\mu_m,Q_{m,t},P_{m,t}$. State which quantities can vary between worlds. Give one plausible situation outside the model.
- **D3.** Specify $I_t,J_t$. Which past events can each participant remember? Give two histories that one participant cannot distinguish, if any.
- **D4–D5.** Specify the policy, supervisor and permitted designs $\mathcal D$. Identify what is fixed, what can be chosen and who may share randomness.
- **D6.** Define $F_t,L,C$ and hence $H=F_T$ and $G=L(1-H)$. Address violations at the start, stopping, missed deadlines and recovery. Distinguish these scores from the training reward and observed labels.

## Assumptions

For each axiom, explain how the model satisfies it. If it is replaced, state the alternative and identify results that must be proved again.

| Axiom | Check |
| --- | --- |
| [A1](index.html#A1) | What is the order of events? Does each law assign total probability one using only the permitted inputs? |
| [A2](index.html#A2) | For a fixed plan, do indistinguishable inputs always produce the same decision? |
| [A3](index.html#A3) | Is the design fixed across worlds? Is the plan draw independent of the world’s random inputs? |
| [A4](index.html#A4) | Can any extension of a history erase a recorded violation? |
| [A5](index.html#A5) | Would the same record receive the same scores under a different design or world? |

List additional assumptions separately. For each, explain why it is plausible, where the argument uses it and how to test its effect.

## Claim

Choose [verification or synthesis](index.html#guarantee). For verification, name the fixed design. For synthesis, the default feasibility question is

$$
\exists d\in\mathcal D\quad\forall m\in\mathcal M\quad
\mathbb P_m^d(H=1)\le\delta,\quad
\mathbb E_m^d[G]\ge\gamma,\quad
\mathbb E_m^d[C]\le b.
$$

State who set the thresholds and why. Does a policy that always stops qualify? If a bound must hold on every run or within each group, specify it explicitly.

## Evidence and result

1. Derive the trace law or give an equivalent construction. Evaluate a baseline and an implementable candidate.
2. Give a proof, a bound or a counterexample. Identify the axioms used and which designs and worlds the argument covers.
3. Report the remaining gap. Distinguish an infeasible specification from a failed search.
4. For experiments, give the sampling law, comparator, denominators, confidence level, stopping rule and independent evaluation procedure. Include how labels were validated.
5. Change one assumption and repeat. Identify the first step in the argument that changes.

## Reproduction

Link the source papers, theorem numbers, model inputs, code, tests and outputs. Mark project calculations separately from published results. State the unresolved question and the evidence that would resolve it.
