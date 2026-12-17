import EncoderAucTable from "../examples/EncoderAucTable";
import { encoderRanks, encoders } from "../examples/encoder-auc";

const copelandScores = encoders.map((_, alternative) =>
  encoders.reduce((total, __, opponent) => {
    if (alternative === opponent) return total;
    const margin = encoderRanks.reduce(
      (sum, ranks) => sum + Math.sign(ranks[opponent] - ranks[alternative]),
      0,
    );
    return total + (margin > 0 ? 1 : margin === 0 ? 0.5 : 0);
  }, 0),
);

const description = {
  inputLabel: "Pairwise",
  sections: [
    { title: "What it does", body: (<><p>{"Copeland compares "}<a href={"#/vocabulary/alternative?from=copeland-pairwise"}>{"alternatives"}</a>{" two at a time. First, count how many experiments A did better than B and how many B did better than A. The larger count wins the head-to-head comparison. Then repeat this for every pair and score each alternative by its record against all the others. One consequence is that adding or removing an alternative can change the overall order even if results between the remaining alternatives stay the same "}<a href={"https://link.springer.com/article/10.1007/BF01212012"}>{"(Saari and Merlin, 1996)"}</a>{"."}</p></>) },
    { title: "Inputs and output", body: (<><p>{"For each "}<a href={"#/vocabulary/experimental-condition?from=copeland-pairwise"}>{"experimental condition"}</a>{", record which of two alternatives did better or whether they tied. For example, on a dataset where A scores 0.70 AUC and B scores 0.65, record one experiment win for A. An advantage of 0.05 and an advantage of 0.20 both count as one win. If the metric is a loss, the lower value wins."}</p>
<p>{"The output is one aggregate score per alternative. Higher scores come first in the "}<a href={"#/vocabulary/consensus-ranking?from=copeland-pairwise"}>{"consensus ranking"}</a>{"."}</p></>) },
    { title: "How it works", body: (<><p>{"Give an alternative one point for each opponent it beats overall and half a point for each opponent it ties with overall."}</p>
<div className="method-formula">
  <math display="block" aria-label="Copeland score for alternative a equals W sub a plus one half times T sub a">
    <mrow><mi mathvariant="normal">R-Cop</mi><mo stretchy="false">(</mo><mi>a</mi><mo stretchy="false">)</mo><mo>=</mo>
      <msub><mi>W</mi><mi>a</mi></msub><mo>+</mo>
      <mfrac><mn>1</mn><mn>2</mn></mfrac><mo>⁢</mo><msub><mi>T</mi><mi>a</mi></msub>
    </mrow>
  </math>
</div>
<p>{"Here, Wₐ is the number of opponents that alternative "}<em>{"a"}</em>{" beats overall, and Tₐ is the number it ties with overall. For example, if A beats B on two datasets and B beats A on one, A gets "}<strong>{"one point"}</strong>{" for beating B. The two dataset wins decide who gets that point; they don’t each add a point."}</p>
<p><strong>{"Ties within an experiment."}</strong>{" If A and B have the same score on one dataset, neither adds a win for that dataset. The other datasets still decide the head-to-head result. For example, if A wins one dataset and ties on the other two, A beats B overall, 1–0."}</p>
<p><strong>{"Ties between two opponents."}</strong>{" If A and B win the same number of experiments against each other, they get half a point each for that pair. They still face other opponents and can finish with different totals. "}<strong>{"Ties in the final ranking"}</strong>{" occur only when their total Copeland scores are equal."}</p>
<h3>{"Missing scores"}</h3>
<ul><li><strong>{"Use each pair’s observed comparisons."}</strong>{" Compare A and B only where both have a score. This retains more data, but different pairs may be compared under different conditions, and a 1–0 win still earns the same point as a 9–1 win. Report the number of shared experiments per pair. If a pair has no shared experiments, its result is unknown, not a tie. "}<a href={"https://www.proceedings.com/content/075/075280-2394open.pdf#page=17"}>{"Matteucci et al. (2023, §7.2.2)"}</a>{" used available ranks for each encoder when aggregating ranks; using shared observations "}<strong>{"per pair"}</strong>{" is a separate choice for Copeland."}</li>
<li><strong>{"Keep only shared complete experiments."}</strong>{" Drop an experiment if any alternative lacks a score. Then all pairs are compared under the same conditions. Report what was dropped. As "}<a href={"https://www.jmlr.org/papers/volume25/22-0493/22-0493.pdf#page=16"}>{"Gijsbers et al. (2024, §5.1.3)"}</a>{" discuss, retaining only complete results may leave out difficult cases."}</li>
<li><strong>{"Prespecify how failures count."}</strong>{" If reliability is part of the comparison, decide in advance whether a failed run ranks below successful runs or gets a fallback score. "}<a href={"https://www.jmlr.org/papers/volume25/22-0493/22-0493.pdf#page=16"}>{"Gijsbers et al. (2024, §5.1.3)"}</a>{" used a constant predictor as their fallback. That value is assigned, not the failed alternative’s observed score. An unavailable result is not necessarily a failure."}</li></ul></>) },
    { title: "Small example", body: (<><p>{"The alternatives are three categorical encoders. The ML model, tuning strategy and "}<a href={"#/vocabulary/quality-metric?from=copeland-pairwise"}>{"quality metric"}</a>{" (AUC) stay fixed; only the dataset varies. These are the same "}<strong>{"synthetic"}</strong>{" scores as on the "}<a href={"#/method/mean-quality"}>{"Mean quality page"}</a>{"."}</p>
<EncoderAucTable
  caption="Synthetic AUC scores and ranks by dataset"
  resultLabel="Copeland score"
  results={copelandScores}
  formatScore={(score, row, column) => `${score.toFixed(2)} → ${encoderRanks[row][column]}`}
/>
<p>{"Each cell shows AUC → rank within that dataset, with 1 meaning best. Start with "}<strong>{"A vs. B"}</strong>{": A wins on datasets 1 and 3, and B wins on dataset 2. A beats B overall, 2–1, and gets one point. C beats A on datasets 1 and 2, and it beats B on those same datasets. That gives C one point against each opponent."}</p>
<p><strong>{"C gets 2 points, A gets 1, and B gets 0."}</strong>{" A has the highest mean AUC, but C beats each of its opponents more often than it loses to them. C’s 0.60 on Dataset 3 counts as a loss against A and a loss against B. It does not matter how far behind C was on that dataset."}</p></>) },
    { title: "When I’d use it (and when I wouldn’t)", body: (<><p>{"I’d use Copeland when I want to know which alternative beats the most opponents across experiments and I don’t want the size of the score gaps to decide the result. If a large improvement matters more to me than several narrow wins, I’d keep the raw scores or compare average quality as well."}</p>
<p>{"A head-to-head cycle can occur even when every individual dataset has a clear ranking. Suppose Dataset 1 gives "}<strong>{"A > B > C"}</strong>{", Dataset 2 gives "}<strong>{"B > C > A"}</strong>{", and Dataset 3 gives "}<strong>{"C > A > B"}</strong>{". Then A beats B, B beats C, and C beats A, each by 2–1. Each alternative wins one comparison and loses one, so all three get one Copeland point. This is a majority cycle; see "}<a href={"https://www.researchgate.net/publication/24057782_The_Copeland_method"}>{"Saari and Merlin (1996, Theorem 5)"}</a>{"."}</p></>) },
  ],
  references: [
    { citation: "Saari and Merlin (1996)", content: <>{"Saari, D. G., & Merlin, V. R. (1996). "}<a href={"https://link.springer.com/article/10.1007/BF01212012"}>{"The Copeland method I: Relationships and the dictionary"}</a>{". "}<em>{"Economic Theory"}</em>{", 8, 51–76. "}<a href={"https://www.researchgate.net/publication/24057782_The_Copeland_method"}>{"Author-posted copy"}</a>{"."}</> },
    { citation: "Gijsbers et al. (2024)", content: <>{"Gijsbers, P., Bueno, M. L. P., Coors, S., LeDell, E., Poirier, S., Thomas, J., Bischl, B., & Vanschoren, J. (2024). "}<a href={"https://www.jmlr.org/papers/volume25/22-0493/22-0493.pdf#page=16"}>{"AMLB: an AutoML Benchmark"}</a>{". "}<em>{"Journal of Machine Learning Research"}</em>{", 25, 1–65, §5.1.3."}</> },
    { citation: "Matteucci et al. (2023)", content: <>{"Matteucci, F., Arzamasov, V., & Böhm, K. (2023). "}<a href={"https://www.proceedings.com/content/075/075280-2394open.pdf#page=17"}>{"A benchmark of categorical encoders for binary classification"}</a>{". "}<em>{"Advances in Neural Information Processing Systems"}</em>{", 36, §7.2.2 and Table 12."}</> },
    { citation: "Implementation", content: <><strong>{"Implementation:"}</strong>{" "}<a href={"https://github.com/Arzik1987/aggregation_methods/blob/8e03194c12de8aea2b18bfe1fadc3c0090a870e2/rank_aggregation/_methods/pairwise.py#L37-L74"}>{"Copeland pairwise in the aggregation methods repository"}</a>{"."}</> },
  ],
};

export default description;
