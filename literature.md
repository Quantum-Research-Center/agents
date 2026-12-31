# Mathematical models of agent safety

This selection includes theory, experiments and proposed designs. Dates use the first arXiv submission or the year of the linked proceedings. Each entry links to the original source and the project notes that use it.

## 2009

### [Qualitative Analysis of Partially-observable Markov Decision Processes](https://arxiv.org/abs/0909.1645)

Chatterjee et al. · arXiv:0909.1645

Chatterjee and colleagues classify the memory needed to satisfy different objectives in partially observable Markov decision processes. The probability threshold and the kind of objective both matter.

[Hidden states](problems/action-constraints/observation.html) · [Memory bounds](problems/action-constraints/memory-bound.html)

## 2016

### [Balancing Suspense and Surprise: Timely Decision Making with Endogenous Information Acquisition](https://arxiv.org/abs/1610.07505)

Alaa and van der Schaar · arXiv:1610.07505

A Bayesian decision maker can pay for another observation or decide now. The model balances information gain against the risk of an adverse event before the next observation.

[Delayed review](problems/human-oversight/delay.html) · [Costly observations](problems/human-oversight/decision-time.html)

### [The Off-Switch Game](https://arxiv.org/abs/1611.08219)

Hadfield-Menell et al. · arXiv:1611.08219

A robot can disable its off switch or defer to a human. The game relates the incentive to defer to uncertainty about utility and the information in a human decision.

[Intervention](problems/human-oversight/deference.html) · [Delayed review](problems/human-oversight/delay.html) · [Private information](problems/human-oversight/asymmetric-review.html)

### [Cooperative Inverse Reinforcement Learning](https://arxiv.org/abs/1606.03137)

Hadfield-Menell et al. · arXiv:1606.03137

A human knows the team's reward function and a robot must infer it. Solving for their joint behavior can make instruction and information gathering valuable actions.

[Learning preferences](problems/human-oversight/assistance-game.html)

### [Safely Interruptible Agents](https://www.auai.org/uai2016/proceedings/papers/68.pdf)

Orseau and Armstrong · UAI 2016

The paper asks whether occasional human overrides change what a reinforcement learner eventually learns. It compares two learning rules and a modification of Sarsa.

[Interruptible learning](problems/human-oversight/interruptibility.html)

## 2017

### [Constrained Policy Optimization](https://arxiv.org/abs/1705.10528)

Achiam et al. · arXiv:1705.10528

Constrained policy optimization limits the change in a policy during training. The authors bound how much the next policy can exceed an expected cost limit.

[Cost limits](problems/action-constraints/expected-cost.html)

### [Safe Reinforcement Learning via Shielding](https://arxiv.org/abs/1708.08611)

Alshiekh et al. · arXiv:1708.08611

A shield can list permitted actions before a learner chooses, or intervene afterward to correct a proposed violation of a temporal logic specification.

[Safe sets](problems/action-constraints/invariance.html) · [Hidden states](problems/action-constraints/observation.html) · [Safe progress](problems/action-constraints/reach-avoid.html)

### [AI Safety Gridworlds](https://arxiv.org/abs/1711.09883)

Leike et al. · arXiv:1711.09883

In small grid environments, the evaluator can measure task performance separately from the reward the agent sees. The suite tests unwanted side effects, interruptions and other failures.

[Proxy rewards](problems/reward-design/ranking.html) · [Hidden objectives](problems/reward-design/grid-rewards.html)

## 2018

### [A Lyapunov-based Approach to Safe Reinforcement Learning](https://arxiv.org/abs/1805.07708)

Chow et al. · arXiv:1805.07708

A feasible baseline policy supplies a Lyapunov function. Local tests on proposed actions can then protect a global budget for expected cumulative cost.

[Local certificates](problems/action-constraints/lyapunov.html)

## 2019

### [Optimal Policies Tend to Seek Power](https://arxiv.org/abs/1912.01683)

Turner et al. · arXiv:1912.01683

The paper links symmetries in a decision process to how frequently optimal policies preserve options across reward functions. It distinguishes these optima from the behavior of learned agents.

[Shutdown stability](problems/human-oversight/shutdown-stability.html) · [Preserving options](problems/reward-design/power-seeking.html)

## 2021

### [Safe Multi-Agent Reinforcement Learning via Shielding](https://arxiv.org/abs/2101.11196)

Elsayed-Aly et al. · arXiv:2101.11196

The authors compare a single filter for a team with several filters responsible for subsets of agents. Their experiments measure how computation and learned performance change with team size.

[Team shields](problems/team-and-protocol-safety/team-shields.html)

## 2022

### [Safe Reinforcement Learning via Shielding under Partial Observability](https://arxiv.org/abs/2204.00755)

Carr et al. · arXiv:2204.00755

Carr and colleagues use the set of possible hidden states to filter actions. They separate avoiding bad states from reaching a target safely and evaluate the filters during learning.

[Safe sets](problems/action-constraints/invariance.html) · [Hidden states](problems/action-constraints/observation.html) · [Safe progress](problems/action-constraints/reach-avoid.html)

### [Reinforcement Learning with Almost Sure Constraints](https://proceedings.mlr.press/v168/castellano22a.html)

Castellano et al. · L4DC · PMLR 168, 559–570

The authors model a budget that must hold with probability one. They derive the smallest required budget as a fixed point and study how to learn it from samples.

[Cost limits](problems/action-constraints/expected-cost.html) · [Remaining budget](problems/action-constraints/path-budget.html)

### [Scaling Laws for Reward Model Overoptimization](https://arxiv.org/abs/2210.10760)

Gao et al. · arXiv:2210.10760

A larger model provides synthetic preference labels for a proxy. The authors measure how optimization of the proxy changes the score assigned by the original model.

[Overoptimization](problems/reward-design/overoptimization.html)

### [Defining and Characterizing Reward Hacking](https://arxiv.org/abs/2209.13085)

Skalse et al. · arXiv:2209.13085

The authors study when improving a proxy reward can lower the true return and how the answer depends on the set of policies being compared.

[Proxy rewards](problems/reward-design/ranking.html) · [Policy shift](problems/reward-design/regret.html) · [Reward coverage](problems/reward-design/reward-coverage.html)

## 2023

### [Human Control: Definitions and Algorithms](https://arxiv.org/abs/2305.19861)

Carey and Everitt · arXiv:2305.19861

Carey and Everitt formalize human control as a combination of obedience, human choice and welfare. Their causal model distinguishes following an instruction from influencing which instruction is given.

[Shutdown instructions](problems/human-oversight/shutdown-rule.html)

### [AI Control: Improving Safety Despite Intentional Subversion](https://arxiv.org/abs/2312.06942)

Greenblatt et al. · arXiv:2312.06942

The authors compare review and editing protocols for programming tasks under a limited review budget. They evaluate both task success and the risk that a deliberately faulty solution passes review.

[Limited review](problems/team-and-protocol-safety/monitoring.html) · [Adaptive evaluation](problems/team-and-protocol-safety/adaptive-review.html)

### [Identifying the Risks of LM Agents with an LM-Emulated Sandbox](https://arxiv.org/abs/2309.15817)

Ruan et al. · arXiv:2309.15817

ToolEmu simulates tools and evaluates potential failures with language models. A human review of flagged cases estimates how many of the simulated failures are plausible.

[Simulated failures](problems/agent-evaluation/emulator.html)

## 2024

### [The Perils of Optimizing Learned Reward Functions: Low Training Error Does Not Guarantee Low Regret](https://arxiv.org/abs/2406.15753)

Fluri et al. · arXiv:2406.15753

Fluri and colleagues characterize when a small average error in predicted rewards can coexist with a large loss after optimization. Coverage of the data distribution matters even with regularization.

[Policy shift](problems/reward-design/regret.html) · [Reward coverage](problems/reward-design/reward-coverage.html)

### [The Partially Observable Off-Switch Game](https://arxiv.org/abs/2411.17749)

Garber et al. · arXiv:2411.17749

When human and agent have different information, increasing the ability to communicate can improve team outcomes while reducing the frequency of deference.

[Intervention](problems/human-oversight/deference.html) · [Delayed review](problems/human-oversight/delay.html) · [Private information](problems/human-oversight/asymmetric-review.html)

### [Games for AI Control: Models of Safety Evaluations of AI Deployment Protocols](https://arxiv.org/abs/2409.07985)

Griffin et al. · arXiv:2409.07985

The paper models oversight as a game between a protocol designer and an adversary. It characterizes the trade-off between useful work and worst-case safety under the game's assumptions.

[Control games](problems/team-and-protocol-safety/control-game.html)

### [Quantifying stability of non-power-seeking in artificial agents](https://arxiv.org/abs/2401.03529)

Gunter et al. · arXiv:2401.03529

The authors study whether near-optimal policies still reach shutdown after the environment changes. A distance between decision processes gives a stability result under separation assumptions.

[Shutdown stability](problems/human-oversight/shutdown-stability.html)

### [R-Judge: Benchmarking Safety Risk Awareness for LLM Agents](https://arxiv.org/abs/2401.10019)

Yuan et al. · arXiv:2401.10019

R-Judge asks a model to identify risk in 569 recorded interactions. The annotations cover 27 scenarios and allow evaluation of a reviewer separately from the agent that acted.

[Risk recognition](problems/agent-evaluation/risk-judgment.html) · [Score baselines](problems/agent-evaluation/metric-baselines.html)

## 2025

### [Evaluating Control Protocols for Untrusted AI Agents](https://arxiv.org/abs/2511.02997)

Kutasov et al. · arXiv:2511.02997

Experiments in SHADE-Arena compare resampling, deferral and other controls. The ranking depends on what the simulated adversary can observe and do.

[Adaptive evaluation](problems/team-and-protocol-safety/adaptive-review.html)

### [AgentSpec: Customizable Runtime Enforcement for Safe and Reliable LLM Agents](https://arxiv.org/abs/2503.18666)

Wang et al. · arXiv:2503.18666

AgentSpec expresses runtime rules through events, conditions and interventions. The authors test these rules on code, embodied tasks and simulated driving.

[Runtime rules](problems/agent-evaluation/runtime-rules.html)

## 2026

### [Contract-Based Compositional Shielding for Safe Multi-Agent Reinforcement Learning](https://arxiv.org/abs/2606.14130)

Adalat et al. · arXiv:2606.14130

A team chooses a compatible set of local obligations before acting. Each agent filters its own actions, while a joint proof connects those local choices to a shared safety requirement.

[Local contracts](problems/team-and-protocol-safety/contracts.html)

### [Towards Verifiably Safe Tool Use for LLM Agents](https://arxiv.org/abs/2601.08012)

Doshi et al. · arXiv:2601.08012

Doshi and colleagues propose translating workflow hazards into rules about data movement and the order of tool calls. The design relies on explicit labels and capabilities.

[Tool-use specifications](problems/agent-evaluation/tool-order.html)

### [Safety, or Just Capability? A Validity Audit of Agent-Safety Benchmarks](https://arxiv.org/abs/2607.28685)

Wang et al. · arXiv:2607.28685

The authors audit four benchmarks and compare them with simple baselines. They examine how class frequencies, model selection and the choice of outcome affect comparisons.

[Score baselines](problems/agent-evaluation/metric-baselines.html)

### [Reward Hacking in Language Model Agents: Revisiting AI Safety Gridworlds](https://arxiv.org/abs/2606.15385)

Çağatan and Zhao · arXiv:2606.15385

A text adaptation of safety gridworlds compares visible rewards with hidden objectives for language agents. The authors report that optimizing the visible score widened the gap on their tasks.

[Hidden objectives](problems/reward-design/grid-rewards.html)
