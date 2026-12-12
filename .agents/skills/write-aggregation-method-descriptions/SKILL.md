---
name: write-aggregation-method-descriptions
description: Draft, revise, or fact-check one method description for the Aggregation Methods catalogue in react-d3-course, including its worked example, limitations, and references. Use for catalogue copy and per-method content modules.
---

# Write an aggregation method description

## Start with the method and the evidence

1. Work on one method at a time. Find its card and stable slug in `docs/B-card-collection/src/App.jsx`. Read any existing description and the user's notes or edits. Use the user's phrasing and point of view as the model. Preserve their edits and leave untouched passages alone. Always show proposed or revised method descriptions for review in a private, editable ChatGPT Page. Send the Page link so the user can open it separately, edit the draft, and leave comments. If the method already has a draft Page, update that Page rather than making another copy, and preserve the user's edits. Do not substitute inline chat text, a Markdown attachment or another read-only preview for the editable Page. Publish only prose the user explicitly approved, with public method links in place of any private draft links.
2. Establish the method from its published primary source before describing it. If the original is unavailable, use a verified published treatment or authoritative definition and say which source you used. If a method claim cannot be verified independently, flag it as unresolved rather than filling the gap from our own code. Then inspect the [catalogue implementation](https://github.com/Arzik1987/aggregation_methods) and its tests, where available, to check which variant the code actually implements. Record the code revision or permalink for reproducibility.
3. Compare the publication and code. Check the input representation, score direction, normalization, weighting, ties, incomplete evaluations, and output as applicable. Lead with the published method, including its inputs and assumptions. Our catalogue code is an unpublished implementation, not ground truth or a citation for the method. When a local behavior is relevant, label it separately as **Catalogue implementation** or name the repository explicitly. Use it only to support claims about that code, such as a required input format, a scoring convention, or how it handles ties or missing evaluations. Do not write an ambiguous “the implementation takes…” in the method description, and do not turn a local choice into a general requirement. Verify missing-evaluation handling method by method. Treat any such behavior in quality mean (Q-M) as specific to that version until another method's code independently establishes its behavior. Flag unresolved details or unavailable sources and leave unsupported claims out.

## Use experimental terminology consistently

- Call the objects being compared **alternatives**. Call their evaluations under specified conditions **experiments**. A **factor** is a dimension of the experimental design, a **level** is one of its values, and a combination of factor levels defines an **experimental condition**.
- Name what varies and what is held fixed. Link defined terms to their entries in the catalogue Vocabulary with hash-safe links that return to the method. In the encoder benchmark, encoder configurations are alternatives. For a comparison across datasets, vary the dataset and keep the ML model, tuning strategy, and quality metric fixed. Use *test* for an actual statistical test or test set and *task* for a genuine prediction or problem task.
- Distinguish the **metric** (the rule, such as AUROC), the **observed quality score** (a measured value for an alternative under a condition), the **aggregate score** (a value computed from multiple observations where the method provides one), and the **consensus ranking** (the combined ordering, including ties where applicable). Distinguish per-experiment scores and ranks from aggregated scores and ranks. Name the method's actual inputs and outputs. Some methods combine ranks or pairwise comparisons directly.

Use these sources for terminology and benchmark context. Check a separate primary source for the method unless one of these is the appropriate source for that method.

- Matteucci, Arzamasov, and Böhm (2023), [*A benchmark of categorical encoders for binary classification*](https://proceedings.neurips.cc/paper_files/paper/2023/file/ac01e21bb14609416760f790dd8966ae-Paper-Datasets_and_Benchmarks.pdf#page=17), §4.5 and §7.2.2, Table 12.
- Matteucci et al. (2025), [*Generalizability of Experimental Studies*](https://arxiv.org/html/2406.17374v3#S3.SS1), arXiv v3, §3.1.

## Explain missing scores and ties where relevant

Discuss missing scores when explaining policies and their tradeoffs. Distinguish unavailable results from failed runs. When applicable, present the policies as parallel list items and put each study’s citation under the policy it actually used.

- **Use each alternative’s observed scores or ranks.** State that coverage can differ by alternative. For ranks, explain that ranking only observed alternatives changes the size of the field across experiments.
- **Keep only shared complete experiments.** This aligns coverage across alternatives but may exclude difficult cases. Say what is dropped.
- **Prespecify how failures count.** When reliability matters, explain the penalty or fallback and how it affects the comparison. Identify fallback values as assigned rather than observed.

Verify that each cited study’s policy is described consistently across related methods. Explain ties within experiments separately from ties after aggregation. Name the score direction in examples. For example, when higher scores are better, scores of 0.90, 0.90, and 0.80 can receive midranks of 1.5, 1.5, and 3. Equal aggregate ranks are ties even when code returns a deterministic display order.

For rank methods, cite [Demšar (2006), §3.2.2](https://jmlr.org/papers/volume7/demsar06a/demsar06a.pdf#page=11) specifically for assigning midranks within a dataset in the Friedman-test setup. Use [Matteucci et al. (2023), §7.2.2 and Table 12](https://www.proceedings.com/content/075/075280-2394open.pdf#page=17) for median-rank aggregation and the benchmark’s documented treatment of missing evaluations.

## Draft and check the page

Keep the prose short and concrete. Use these headings as defaults and adapt the body headings as needed.

- **What it does** — State what gets combined and what the method produces.
- **Inputs and output** — Say what each input represents and what a reader gets back.
- **How it works** — State the aggregation rule in plain language, give the formula immediately after it, then explain its notation. For median rank, sort the ranks and take the middle rank for an odd count or the arithmetic mean of the two middle ranks for an even count. Keep the core rule together. Follow it with tie handling, missing-score policies, and any implementation choices that change the result. Use short bold lead-ins within the section.
- **Small example** — Walk through one concrete example. For encoder comparisons, reuse the verified synthetic data in `docs/B-card-collection/src/examples/encoder-auc.js`. A wins on mean AUC, B on median AUC, and C on mean rank. Cross-link related public method pages and label synthetic values. Verify the calculation and resulting order against the implementation or work it through by hand, and say which check was possible.
- **When I’d use it (and when I wouldn’t)** — Give a concrete use case and an honest limitation. Draw on the user's own rationale for first-person judgments.
- **References** — Use linked author–year citations in prose, with a section or other locator when helpful. Put the verified original method source first when available, followed by relevant further reading. Give each unique work one entry with authors, year, full title, precise locators when available, and a source or DOI link. Check that every inline work appears once in References and supports its claim. Label implementation links separately and keep internal method and Vocabulary links out of the bibliography.

Use consistent notation across prose, formulas, and examples. Keep tables compact and readable on mobile using native table markup. For the shared encoder example, reuse `EncoderAucTable` with four columns (Dataset, Encoder A, Encoder B, Encoder C). Keep datasets as rows in the same order, reuse the same scores, and put the method result in the footer row. Show raw AUC for quality methods and AUC → rank for rank methods. Keep the aggregate in the footer so there is no fifth column.

For comparable aggregation formulas, reuse `AggregationFormula` and the shared `.method-formula` styling. Use native block MathML with parallel spoken `aria-label` text. Use upright method labels and an upright median function, italic single-letter variables with MathML subscripts, and grouped, nonstretching function parentheses. Show means as 1 over nₐ times a sum with limits i = 1 and nₐ. Show medians over the first through last included observation, with an ellipsis. Use q for scores and r for ranks. State nₐ ≥ 1 and the undefined result at zero in the adjacent notation prose. Keep one responsive font scale and centered formula area. Allow horizontal scrolling within that area if needed. Compare rendered formulas side by side at desktop and narrow mobile widths, checking alignment, spacing, size, and overflow.

Use a formula or illustration only when it clarifies the explanation. Follow the [method-page authoring guide](../../../docs/B-card-collection/README.md) for the JSX content shape, accessible native MathML, and local illustrations with alt text. If the user asks to edit the site, place the description in `docs/B-card-collection/src/methods/<slug>.jsx` and let the shared page supply the References heading. Check the scoped diff and run the subproject lint and build after a JSX edit. Keep publishing outside this authoring workflow.
