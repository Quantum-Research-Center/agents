# Agents

[Mathematical framework](branches/framework/index.html) · [Frontier map](index.html) · [Reading list](literature.md) · [Problems](problems/index.html) · [Questions](questions.md) · [Active branches](branches/index.html) · [Roadmap](branches/roadmap.html)

This Quantum Research Center project studies mathematical models of agent safety. The project pages follow the layout and interaction patterns of [Quantum experiments](https://github.com/Quantum-Research-Center/quantumexperiments). The [field directory and graph](directory.html) and [Agentic](agentic.html) cover related work.

## Foundations

The [mathematical framework](branches/framework/index.html) defines an agent, a supervisor, possible worlds and the traces they produce. Its [five working axioms](branches/framework/index.html#axioms) govern causal order, information, randomization, the persistence of a violation and how runs are judged.

Start a study with the [template](branches/framework/study-template.md). Specify the model, say which axioms it satisfies and justify any additional assumptions. [Safety](branches/framework/index.html#guarantee) bounds the probability of a violation in every allowed world. Feasibility asks whether one design can satisfy that bound together with a completion requirement and a resource budget.

The [delayed review study](branches/framework/review.html) shows how to apply the definitions and derive a risk bound. Its [interactive example](branches/framework/review.html#experiment) lets you vary the delay, error rates and review budget. Run `node --test tests/review.test.cjs` to check the calculation against independently enumerated decisions and outcomes.

## Where to start

- **What can an agent guarantee with incomplete information?** Start with [memory bounds](https://arxiv.org/abs/0909.1645) and [shielding under partial observability](https://arxiv.org/abs/2204.00755).
- **What does a small prediction error buy us?** Compare [theory on reward error and regret](https://arxiv.org/abs/2406.15753) with [experiments on overoptimization](https://arxiv.org/abs/2210.10760).
- **When should an agent defer?** Compare [the off-switch game](https://arxiv.org/abs/1611.08219) with [the case of unequal information](https://arxiv.org/abs/2411.17749).
- **How should teams allocate review?** Read [the game-theoretic formulation](https://arxiv.org/abs/2409.07985) alongside [an evaluation of agent oversight protocols](https://arxiv.org/abs/2511.02997).
- **What does a safety score measure?** Start with [R-Judge](https://arxiv.org/abs/2401.10019) and [a validity audit of four benchmarks](https://arxiv.org/abs/2607.28685).

## Build and preview

Run `python3 -B build.py` in a Git checkout and open `index.html`. The build uses the Python standard library and Git. Commit the generated map data, questions, problem pages and branch pages with the source edits. The build reads local files only.

Quantum Research Center reads the project card from `project.json`. The Pages workflow builds the site for `https://quantumresearch.center/agents/` and adds the shared header, breadcrumb, search and appearance controls from the Center’s root assets to each non-redirect page. A standalone preview uses the local Center logo.

## Editing the map

- Edit `claims.json` for papers, claims, examples, related IDs and project questions. Each claim needs a unique lowercase slug and at least one source with a year. The earliest source determines its distance from the map centre.
- Use `established` for an argument established within the assumptions of the model, `empirical` for reported experiments, `claimed` for proposed designs, and `open` for questions still open here. Separate project examples from results attributed to the cited papers. The build generates `literature.md` from these records.
- Add the matching key in `trajectories.json` for the problem and its history, and in `directions.json` for proposed calculations.
- Edit `index.html` outside the generated block for the map interface. The build refreshes that block from the claims and the status and category tables in `build_problems.py`.
- `build_problems.py` generates the problem index, category folders and redirects from the previous flat URLs. Each category needs a name, a folder and a matching CSS colour in the map.
- `build_branches.py` renders the stages and question dependencies in `roadmap.json`. Its branch list includes fetched origin refs other than main and local notes with an index page. Branch notes live in `branches/<branch-name>/*.html`, with slashes in branch names replaced by hyphens. Pages fetches all refs and publishes notes present in the deployed checkout.

## Mathematical notation

Use MathJax for mathematics on every page. Write inline TeX as `\(x_t \in K\)` and display TeX as `\[J(a) \le J(b)+2\varepsilon\]`. Double each backslash in JSON, for example `"\\(x_t \\in K\\)"`. Keep SVG node labels and page titles in plain text.

The shared head loads the Center’s local TeX-to-SVG bundle and license from `assets/vendor/mathjax/`. The full build also adds the same scripts to new hand-written HTML pages, including nested branch notes. Use `setMapContent` for map sections that replace equations after startup. The Markdown export converts the TeX delimiters for GitHub.
