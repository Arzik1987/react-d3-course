const description = {
  inputLabel: "Rank",
  sections: [
  { title: "What it does", body: (<>
<p>{"Reciprocal rank fusion (RRF) combines several rankings into one. Unlike mean rank, it gives more credit for moving up one place near the top than for moving up one place near the bottom."}</p>
  </>) },
  { title: "Inputs and output", body: (<>
<p>{"Start with rankings of the same "}<a href={"#/vocabulary/alternative?from=reciprocal-rank-fusion"}>{"alternatives"}</a>{", one ranking per "}<a href={"#/vocabulary/experimental-condition?from=reciprocal-rank-fusion"}>{"experimental condition"}</a>{". Rank 1 means best. Each alternative gets one aggregate score; higher scores come first in the "}<a href={"#/vocabulary/consensus-ranking?from=reciprocal-rank-fusion"}>{"consensus ranking"}</a>{"."}</p>
  </>) },
  { title: "How it works", body: (<>
<p><strong>{"Score each rank, then add."}</strong>{" For each alternative, add the same constant to each of its ranks, take the reciprocal, and sum those values. "}<a href={"https://cormack.uwaterloo.ca/cormack/cormacksigir09-rrf.pdf#page=1"}>{"Cormack, Clarke, and Büttcher (2009), §1"}</a>{" used 60 for the constant in their search experiments."}</p>
<div className="method-formula">
  <math display="block" aria-label="RRF of a equals the sum from i equals one to n of one over k plus r sub i a.">
    <mrow><mtext>RRF</mtext><mo stretchy="false">(</mo><mi>a</mi><mo stretchy="false">)</mo><mo>=</mo>
      <munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover>
      <mfrac><mn>1</mn><mrow><mi>k</mi><mo>+</mo><msub><mi>r</mi><mrow><mi>i</mi><mi>a</mi></mrow></msub></mrow></mfrac>
    </mrow>
  </math>
</div>
<p>{"Here, rᵢₐ is the rank of alternative a in experiment i, n is the number of rankings being combined, and k is one nonnegative constant, fixed across all alternatives and all experiments in the comparison. A smaller k makes the difference between top and lower ranks more pronounced; a larger k softens it."}</p>
<p><strong>{"Ties within an experiment."}</strong>{" The original RRF formula assumes complete rankings with no ties. A midrank is the average of all positions a tied group occupies. For example, if three alternatives tie for second, they occupy positions 2, 3, and 4 and each gets rank 3. "}<a href={"https://jmlr.org/papers/volume7/demsar06a/demsar06a.pdf#page=11"}>{"Demšar (2006, §3.2.2)"}</a>{" uses this rule when ranking classifiers within each dataset for the Friedman test. Other rules give all three the best occupied rank (2) or the worst (4); the next alternative is still fifth. "}<a href={"https://stat.ethz.ch/R-manual/R-devel/RHOME/library/base/html/rank.html"}>{"R’s ranking documentation"}</a>{" describes these conventions. Use the same rule in every experiment."}</p>
<p><strong>{"Ties in the consensus ranking."}</strong>{" Equal RRF scores are ties. If you need a single ordering, specify a secondary criterion in advance and report it separately from the fusion scores."}</p>
<p><strong>{"Missing scores."}</strong>{" Decide how to handle missing results before ranking. A missing result is not a tie. As with mean and median rank, there are three choices:"}</p>
<ul><li><strong>{"Use each alternative’s available ranks."}</strong>{" Rank the observed alternatives in each experiment and sum only the terms for experiments where that alternative has a rank. "}<a href={"https://www.proceedings.com/content/075/075280-2394open.pdf#page=17"}>{"Matteucci et al. (2023, §7.2.2 and Table 12)"}</a>{" used available ranks for other aggregation rules; this extends the original RRF setup. Every included rank adds a positive term, so an alternative with more observed ranks can benefit from coverage alone. Report the number of ranks behind each score."}</li>
<li><strong>{"Use only experiments with scores for everyone."}</strong>{" All alternatives are then compared on the same experiments. Report how many experiments you dropped: if failures cluster on difficult datasets, this can paint too favorable a picture. "}<a href={"https://jmlr.org/papers/volume25/22-0493/22-0493.pdf#page=16"}>{"Gijsbers et al. (2024, §5.1.3)"}</a>{" discuss this risk."}</li>
<li><strong>{"Make failed runs count against the alternative."}</strong>{" If reliability is part of the comparison, decide in advance whether to rank failed runs below successful ones or assign a fallback score before ranking. "}<a href={"https://jmlr.org/papers/volume25/22-0493/22-0493.pdf#page=16"}>{"Gijsbers et al. (2024, §5.1.3)"}</a>{" used a constant predictor’s score. A fallback is not an observed result."}</li></ul>
  </>) },
  { title: "Small example", body: (<>
<p>{"The "}<a href={"#/vocabulary/alternative?from=reciprocal-rank-fusion"}>{"alternatives"}</a>{" are three categorical encoders. The dataset varies; the ML model, tuning strategy, and "}<a href={"#/vocabulary/quality-metric?from=reciprocal-rank-fusion"}>{"quality metric"}</a>{" (AUC) stay fixed. Higher AUC earns a better rank. The values are synthetic. This example swaps A and B’s AUCs on Dataset 2 relative to the shared encoder example."}</p>
<div className="method-table" role="region" aria-label="Synthetic encoder AUC scores and ranks" tabIndex={0}><table>
 <caption>Synthetic encoder AUC scores and ranks</caption><thead><tr><th scope="col">{"Dataset"}</th><th scope="col">{"Encoder A"}</th><th scope="col">{"Encoder B"}</th><th scope="col">{"Encoder C"}</th></tr></thead>
 <tbody><tr><th scope="row">{"Dataset 1"}</th><td>{"0.70 → 2"}</td><td>{"0.65 → 3"}</td><td>{"0.75 → 1"}</td></tr>
<tr><th scope="row">{"Dataset 2"}</th><td>{"0.80 → 2"}</td><td>{"0.75 → 3"}</td><td>{"0.95 → 1"}</td></tr>
<tr><th scope="row">{"Dataset 3"}</th><td>{"0.98 → 1"}</td><td>{"0.86 → 2"}</td><td>{"0.60 → 3"}</td></tr></tbody><tfoot><tr><th scope="row">{"Mean rank (lower is better)"}</th><td><strong>{"1.67"}</strong></td><td>{"2.67"}</td><td><strong>{"1.67"}</strong></td></tr>
<tr><th scope="row">{"RRF score (k = 60; higher is better)"}</th><td>{"0.048652"}</td><td>{"0.047875"}</td><td><strong>{"0.048660"}</strong></td></tr></tfoot>
 </table></div>
<p><strong>{"Mean rank ties A and C; RRF puts C first."}</strong>{" A finishes 2nd, 2nd, and 1st; C finishes 1st, 1st, and 3rd. Both have a rank sum of 5 and a mean rank of 5/3."}</p>
<p>{"Cancel one first place from each set of ranks. A’s remaining ranks are "}<strong>{"2 and 2"}</strong>{"; C’s are "}<strong>{"1 and 3"}</strong>{". Moving from 2nd to 1st adds more to the RRF score than falling from 2nd to 3rd takes away. That gives C the edge, even with k = 60, where the difference is small."}</p>
  </>) },
  { title: "When I’d use it (and when I wouldn’t)", body: (<>
<p>{"I’d use RRF to combine rankings when a first place should count for more than an equally sized improvement farther down the list. If each place should count the same, I’d use mean rank. If the size of the AUC gap matters, neither method captures it: both use ranks, not the original scores."}</p>
  </>) },
  ],
  references: [
  { citation: "Source 1", content: <>{"Cormack, G. V., Clarke, C. L. A., & Büttcher, S. (2009). "}<em>{"Reciprocal Rank Fusion outperforms Condorcet and individual Rank Learning Methods"}</em>{". SIGIR, 758–759, §1. "}<a href={"https://cormack.uwaterloo.ca/cormack/cormacksigir09-rrf.pdf#page=1"}>{"Open author copy"}</a>{" · "}<a href={"https://doi.org/10.1145/1571941.1572114"}>{"DOI"}</a></> },
  { citation: "Source 2", content: <>{"Demšar, J. (2006). "}<a href={"https://jmlr.org/papers/volume7/demsar06a/demsar06a.pdf#page=11"}><em>{"Statistical Comparisons of Classifiers over Multiple Data Sets"}</em></a>{". Journal of Machine Learning Research, 7, 1–30, §3.2.2."}</> },
  { citation: "Source 3", content: <>{"R Core Team. "}<a href={"https://stat.ethz.ch/R-manual/R-devel/RHOME/library/base/html/rank.html"}><em>{"Sample Ranks"}</em></a>{". Base R documentation, “Details.”"}</> },
  { citation: "Source 4", content: <>{"Matteucci, F., Arzamasov, V., & Böhm, K. (2023). "}<a href={"https://www.proceedings.com/content/075/075280-2394open.pdf#page=17"}><em>{"A benchmark of categorical encoders for binary classification"}</em></a>{". §7.2.2 and Table 12."}</> },
  { citation: "Source 5", content: <>{"Gijsbers, P., Bueno, M. L. P., Coors, S., LeDell, E., Poirier, S., Thomas, J., Bischl, B., & Vanschoren, J. (2024). "}<a href={"https://jmlr.org/papers/volume25/22-0493/22-0493.pdf#page=16"}><em>{"AMLB: an AutoML Benchmark"}</em></a>{". §5.1.3."}</> },
  { citation: "Implementation", content: <><strong>{"Implementation:"}</strong>{" "}<a href={"https://github.com/Arzik1987/aggregation_methods/blob/60c2735d81a2128e6f366f9d1b8d3dc01eb45639/rank_aggregation/_methods/rank_based.py#L114-L133"}>{"Reciprocal rank fusion in the aggregation methods repository"}</a>{"."}</> },
  ],
};

export default description;
