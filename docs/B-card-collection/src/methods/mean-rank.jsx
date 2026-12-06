import EncoderAucTable from "../examples/EncoderAucTable";
import { encoderAuc, encoders } from "../examples/encoder-auc";
import { terminologySource, vocabularyHref } from "../vocabulary";

const encoderBenchmark = "https://proceedings.neurips.cc/paper_files/paper/2023/file/ac01e21bb14609416760f790dd8966ae-Paper-Datasets_and_Benchmarks.pdf";
const automlBenchmark = "https://jmlr.org/papers/volume25/22-0493/22-0493.pdf";
const backend = "https://github.com/Arzik1987/aggregation_methods/blob/8e03194c12de8aea2b18bfe1fadc3c0090a870e2/rank_aggregation";
const ranks = encoderAuc.map(({ scores }) => scores.map((score) => {
  const ahead = scores.filter((other) => other > score).length;
  const tied = scores.filter((other) => other === score).length;
  return ahead + (tied + 1) / 2;
}));
const meanRanks = encoders.map((_, i) => (
  ranks.reduce((sum, row) => sum + row[i], 0) / ranks.length
).toFixed(2));

const description = {
  inputLabel: "Rank",
  sections: [
    {
      title: "What it does",
      body: <p>Mean rank (R-M) compares alternatives by their average finishing position across experiments. It counts places, not score gaps: a narrow first place counts the same as a clear first place.</p>,
    },
    {
      title: "Inputs and output",
      body: (
        <p>
          Start with the ranks of the same <a href={vocabularyHref("alternative", "mean-rank")}>alternatives</a> under each{" "}
          <a href={vocabularyHref("experimental-condition", "mean-rank")}>experimental condition</a>, with 1 meaning best.
          If you have quality scores instead, rank the alternatives separately in each experiment.
          The output is one average rank per alternative.
          Lower averages come first in the <a href={vocabularyHref("consensus-ranking", "mean-rank")}>consensus ranking</a>.
        </p>
      ),
    },
    {
      title: "How it works",
      body: (
        <>
          <p>
            <strong>Ties within an experiment.</strong> Before averaging across experiments, decide how to turn equal scores into ranks.
            A common rule is to give each tied alternative the average of the positions it shares (a <em>midrank</em>).
            For example, scores of 0.90, 0.90, and 0.80 produce ranks of 1.5, 1.5, and 3.
            Use the same rule in every experiment: giving both leaders rank 1 instead would change the ranks that go into the mean.{" "}
            <a href="https://jmlr.org/papers/volume7/demsar06a/demsar06a.pdf#page=11">Demšar (2006), §3.2.2</a> uses midranks when comparing classifiers across datasets.
          </p>
          <div className="method-formula">
            <math display="block" aria-label="R-M of a equals one over n sub a times the sum from i equals one to n sub a of r sub i of a.">
              <mrow>
                <mtext>R-M</mtext><mo>(</mo><mi>a</mi><mo>)</mo><mo>=</mo>
                <mfrac><mn>1</mn><msub><mi>n</mi><mi>a</mi></msub></mfrac>
                <munderover>
                  <mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><msub><mi>n</mi><mi>a</mi></msub>
                </munderover>
                <msub><mi>r</mi><mi>i</mi></msub><mo>(</mo><mi>a</mi><mo>)</mo>
              </mrow>
            </math>
          </div>
          <p>
            Here, <var>r</var><sub>i</sub>(<var>a</var>) is the rank of alternative <var>a</var> in the <var>i</var>th included experiment, and <var>n</var><sub>a</sub> is the number of ranks averaged.
            If two alternatives end up with the same mean rank, leave them tied in the consensus ranking.
            If you need a single ordering, specify a secondary criterion in advance and report it separately from the mean ranks.
          </p>
          <p>
            <strong>Missing scores.</strong> If you rank only the alternatives with a score, the field can change from one experiment to the next: first out of two and first out of five both count as 1, and alternatives may end up being averaged over different experiments.{" "}
            <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6357556/">Li, Wang, and Xiao distinguish a genuinely missing result from a known bottom tie</a>.
            The distinction matters here:
          </p>
          <ul>
            <li>
              <strong>Result unavailable.</strong> One option is to keep only experiments with scores for every alternative.
              This keeps the comparison on the same set of experiments.
              Report how many you dropped. If missing results cluster on difficult datasets, the retained experiments may give an overly favorable picture.{" "}
              <a href={`${automlBenchmark}#page=16`}>Gijsbers et al. discuss this risk in AMLB, §5.1.3</a>.
            </li>
            <li>
              <strong>Run failed, and reliability is part of the comparison.</strong> You can decide upfront to put failed alternatives below successful ones and give multiple failures the average of the remaining positions.
              That is a benchmarking rule, not evidence that the missing scores were low.
              As a different way to count failures, <a href={`${automlBenchmark}#page=17`}>AMLB used the score of a constant predictor</a> rather than assigning last place.
            </li>
          </ul>
          <p>These choices can change the consensus ranking. Choose and report the missing-data rule before averaging the ranks.</p>
        </>
      ),
    },
    {
      title: "Small example",
      body: (
        <>
          <p>
            The <a href={vocabularyHref("alternative", "mean-rank")}>alternatives</a> are three categorical encoders.
            We vary the dataset and keep the ML model, tuning strategy, and{" "}
            <a href={vocabularyHref("quality-metric", "mean-rank")}>quality metric</a> (AUC) fixed.
            Each dataset gives us a different experimental condition.
            We use the same synthetic scores as in <a href="#/method/mean-quality">Mean quality</a> and <a href="#/method/median-quality">Median quality</a>.
          </p>
          <EncoderAucTable
            caption="Synthetic AUC scores and ranks by dataset"
            resultLabel="Mean rank"
            results={meanRanks}
            formatScore={(score, row, column) => `${score.toFixed(2)} → ${ranks[row][column]}`}
          />
          <p>Each cell shows AUC → rank. C comes first on datasets 1 and 2, by 0.05 and 0.15 respectively. Both wins count as rank 1. C finishes last on dataset 3, but its average rank of (1 + 1 + 3) / 3 ≈ 1.67 is still the best. A wins on mean AUC instead, and B wins on median AUC.</p>
        </>
      ),
    },
    {
      title: "When I’d use it (and when I wouldn’t)",
      body: <p>I’d use mean rank when I want each experiment to contribute an ordering, not a margin. For instance, if one experiment reports AUC and another reports log loss, I can rank the alternatives within each experiment, but averaging the raw numbers would mix different scales. If the size of a win or loss matters, I’d report the per-experiment scores alongside the ranks. For example, C’s AUC leads of 0.05 and 0.15 both earn rank 1, but the original scores show how different those wins were. Be careful when adding an alternative after the first aggregation: if it slots between two existing alternatives, a one-place gap becomes two places even though their scores haven’t changed. Recompute the ranks for the new set before comparing results.</p>,
    },
  ],
  references: [
    {
      citation: "A benchmark of categorical encoders for binary classification",
      content: <>Matteucci, F., Arzamasov, V., &amp; Böhm, K. (2023). <a href={`${encoderBenchmark}#page=18`}>A benchmark of categorical encoders for binary classification, §4.5 and Table 12</a>.</>,
    },
    {
      citation: "Generalizability of Experimental Studies",
      content: <>Matteucci, F., et al. <a href={terminologySource}>Generalizability of Experimental Studies, §3.1</a>.</>,
    },
    {
      citation: "Statistical Comparisons of Classifiers over Multiple Data Sets",
      content: <>Demšar, J. (2006). <a href="https://jmlr.org/papers/volume7/demsar06a/demsar06a.pdf#page=11">Statistical Comparisons of Classifiers over Multiple Data Sets, §3.2.2</a>.</>,
    },
    {
      citation: "A comparative study of rank aggregation methods for partial and top ranked lists in genomic applications",
      content: <>Li, X., Wang, X., &amp; Xiao, G. (2019). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6357556/">A comparative study of rank aggregation methods for partial and top ranked lists in genomic applications</a>.</>,
    },
    {
      citation: "AMLB: an AutoML Benchmark",
      content: <>Gijsbers et al. (2024). <a href={`${automlBenchmark}#page=16`}>AMLB: an AutoML Benchmark, §5.1.3</a>.</>,
    },
    {
      citation: "MeanRankAggregator",
      content: <><a href={`${backend}/_methods/rank_based.py#L12-L20`}>MeanRankAggregator implementation</a> and <a href={`${backend}/base.py#L31-L55`}>sorting and input validation</a>.</>,
    },
  ],
};

export default description;
