---
name: write-aggregation-method-descriptions
description: Draft, revise, or fact-check one method description for the Aggregation Methods catalogue in react-d3-course, including its worked example, limitations, and references. Use for catalogue copy and per-method content modules.
---

# Write an aggregation method description

## Start with the method and the evidence

1. Work on one method at a time. Find its card and stable slug in `docs/B-card-collection/src/App.jsx`. Read any existing description and the user's notes or edits. Use the user's phrasing and point of view as the model. Preserve their edits and leave untouched passages alone.
2. Read the primary citation and inspect the actual implementation before describing the method. Start with the [linked implementation repository](https://github.com/Arzik1987/aggregation_methods), then find the matching function and, where available, its tests. Record the source revision or permalink and identify the variant actually implemented. For a common statistic without an identifiable originating paper, use an authoritative definition and be transparent about the source.
3. Compare the publication and code. Check the input representation, score direction, normalization, weighting, ties, incomplete evaluations, and output as applicable. State meaningful differences and distinguish the published definition from the catalogue implementation. Verify missing-evaluation handling method by method. Treat any such behavior in quality mean (Q-M) as specific to that version until another method's code independently establishes its behavior. Flag unresolved details or unavailable sources and leave unsupported claims out.

## Use experimental terminology consistently

- Call the objects being compared **alternatives**. Call their evaluations under specified conditions **experiments**. A **factor** is a dimension of the experimental design, a **level** is one of its values, and a combination of factor levels defines an **experimental condition**.
- Name what varies in the example. In the encoder benchmark, encoder configurations are alternatives. For a comparison across datasets, vary the dataset and keep the ML model, tuning strategy, and quality metric fixed. Use *test* for an actual statistical test or test set and *task* for a genuine prediction or problem task.
- Distinguish the **metric** (the rule, such as AUROC), the **observed quality score** (a measured value for an alternative under a condition), the **aggregate score** (a value computed from multiple observations where the method provides one), and the **consensus ranking** (the combined ordering, including ties where applicable). Name the method's actual inputs and outputs. Some methods combine ranks or pairwise comparisons directly.

Use these sources for terminology and benchmark context. Check a separate primary source for the method unless one of these is the appropriate source for that method.

- Matteucci, Arzamasov, and Böhm (2023), [*A benchmark of categorical encoders for binary classification*](https://proceedings.neurips.cc/paper_files/paper/2023/file/ac01e21bb14609416760f790dd8966ae-Paper-Datasets_and_Benchmarks.pdf#page=17), §4.5 and §7.2.2, Table 12.
- Matteucci et al., [*Can you trust your experiments? Generalizability of Experimental Studies*](https://arxiv.org/html/2406.17374v2#S3.SS1), §3.1.

## Draft and check the page

Keep the prose short and concrete. Use these headings as defaults and adapt the body headings as needed.

- **What it does** — State what gets combined and what the method produces.
- **Inputs and output** — Say what each input represents and what a reader gets back.
- **How it works** — Explain the rule and any implementation choices that change the result.
- **Small example** — Walk through one concrete example. Label invented values as synthetic. Verify the calculation and resulting order against the implementation or work it through by hand, and say which check was possible.
- **When I’d use it (and when I wouldn’t)** — Give a concrete use case and an honest limitation. Draw on the user's own rationale for first-person judgments.
- **References** — Put the verified original method source first when available, followed by relevant further reading and an implementation link. Use readable citations and a DOI URL or source link when available. Cite sources for substantive claims and use only references actually checked.

Use a formula or illustration only when it clarifies the explanation. Follow the [method-page authoring guide](../../../docs/B-card-collection/README.md) for the JSX content shape, accessible native MathML, and local illustrations with alt text. If the user asks to edit the site, place the description in `docs/B-card-collection/src/methods/<slug>.jsx` and let the shared page supply the References heading. Check the scoped diff and run the subproject lint and build after a JSX edit. Keep publishing outside this authoring workflow.
