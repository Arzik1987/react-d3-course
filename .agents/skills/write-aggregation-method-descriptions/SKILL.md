---
name: write-aggregation-method-descriptions
description: Draft, revise, or fact-check one method description for the Aggregation Methods catalogue in react-d3-course, including its worked example, limitations, and references. Use for catalogue copy and per-method content modules.
---

# Write an aggregation method description

## Start with the method and the evidence

1. Work on one method at a time. Find its card and stable slug in `docs/B-card-collection/src/App.jsx`. Read any existing description and the user's notes or edits. Use the user's phrasing and point of view as the model. Preserve their edits and leave untouched passages alone. Keep user-edited drafts private and editable. Publish only prose the user explicitly approved, with public method links in place of any private draft links.
2. Read the primary citation and inspect the actual implementation before describing the method. Start with the [linked implementation repository](https://github.com/Arzik1987/aggregation_methods), then find the matching function and, where available, its tests. Record the source revision or permalink and identify the variant actually implemented. For a common statistic without an identifiable originating paper, use an authoritative definition and be transparent about the source.
3. Compare the publication and code. Check the input representation, score direction, normalization, weighting, ties, incomplete evaluations, and output as applicable. Lead with the method itself. Explain practical code limitations separately when useful and state meaningful differences from the published definition. Verify missing-evaluation handling method by method. Treat any such behavior in quality mean (Q-M) as specific to that version until another method's code independently establishes its behavior. Flag unresolved details or unavailable sources and leave unsupported claims out.

## Use experimental terminology consistently

- Call the objects being compared **alternatives**. Call their evaluations under specified conditions **experiments**. A **factor** is a dimension of the experimental design, a **level** is one of its values, and a combination of factor levels defines an **experimental condition**.
- Name what varies and what is held fixed. Link defined terms to their entries in the catalogue Vocabulary with hash-safe links that return to the method. In the encoder benchmark, encoder configurations are alternatives. For a comparison across datasets, vary the dataset and keep the ML model, tuning strategy, and quality metric fixed. Use *test* for an actual statistical test or test set and *task* for a genuine prediction or problem task.
- Distinguish the **metric** (the rule, such as AUROC), the **observed quality score** (a measured value for an alternative under a condition), the **aggregate score** (a value computed from multiple observations where the method provides one), and the **consensus ranking** (the combined ordering, including ties where applicable). Distinguish per-experiment scores and ranks from aggregated scores and ranks. Name the method's actual inputs and outputs. Some methods combine ranks or pairwise comparisons directly.

Use these sources for terminology and benchmark context. Check a separate primary source for the method unless one of these is the appropriate source for that method.

- Matteucci, Arzamasov, and Böhm (2023), [*A benchmark of categorical encoders for binary classification*](https://proceedings.neurips.cc/paper_files/paper/2023/file/ac01e21bb14609416760f790dd8966ae-Paper-Datasets_and_Benchmarks.pdf#page=17), §4.5 and §7.2.2, Table 12.
- Matteucci et al. (2025), [*Generalizability of Experimental Studies*](https://arxiv.org/html/2406.17374v3#S3.SS1), arXiv v3, §3.1.

## Explain missing scores and ties where relevant

- Discuss missing scores when explaining alternative policies and their tradeoffs. Cite evidence for the policies or limitations you describe. Distinguish unavailable results from failed runs. Comparing only complete experiments keeps conditions aligned but can exclude difficult cases. A predefined penalty or fallback can make failures count against an alternative without treating the penalty as an observed score. Explain how the policy can affect the comparison.
- For rank inputs, distinguish tied positions before aggregation from ties between aggregate results. For example, two tied first-place scores can produce midranks of 1.5, 1.5, and 3. Equal aggregate ranks are ties even when code returns a deterministic display order.

## Draft and check the page

Keep the prose short and concrete. Use these headings as defaults and adapt the body headings as needed.

- **What it does** — State what gets combined and what the method produces.
- **Inputs and output** — Say what each input represents and what a reader gets back.
- **How it works** — Explain the rule and any implementation choices that change the result.
- **Small example** — Walk through one concrete example. For encoder comparisons, reuse the verified synthetic data in `docs/B-card-collection/src/examples/encoder-auc.js`. A wins on mean AUC, B on median AUC, and C on mean rank. Cross-link related public method pages and label synthetic values. Verify the calculation and resulting order against the implementation or work it through by hand, and say which check was possible.
- **When I’d use it (and when I wouldn’t)** — Give a concrete use case and an honest limitation. Draw on the user's own rationale for first-person judgments.
- **References** — Use linked author–year citations in prose, with a section or other locator when helpful. Put the verified original method source first when available, followed by relevant further reading. Give each unique work one entry with authors, year, full title, precise locators when available, and a source or DOI link. Check that every inline work appears once in References and supports its claim. Label implementation links separately and keep internal method and Vocabulary links out of the bibliography.

Use consistent notation across prose, formulas, and examples. Keep tables compact and readable on mobile using native table markup. Use a formula or illustration only when it clarifies the explanation. Follow the [method-page authoring guide](../../../docs/B-card-collection/README.md) for the JSX content shape, accessible native MathML, and local illustrations with alt text. If the user asks to edit the site, place the description in `docs/B-card-collection/src/methods/<slug>.jsx` and let the shared page supply the References heading. Check the scoped diff and run the subproject lint and build after a JSX edit. Keep publishing outside this authoring workflow.
