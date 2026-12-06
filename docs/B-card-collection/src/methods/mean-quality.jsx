import { encoderAuc, encoders } from "../examples/encoder-auc";
import EncoderAucTable from "../examples/EncoderAucTable";
import { terminologySource, vocabularyHref } from "../vocabulary";

const encoderBenchmark = "https://proceedings.neurips.cc/paper_files/paper/2023/file/ac01e21bb14609416760f790dd8966ae-Paper-Datasets_and_Benchmarks.pdf";
const automlBenchmark = "https://jmlr.org/papers/volume25/22-0493/22-0493.pdf";

const means = encoders.map((_, i) => (
  encoderAuc.reduce((sum, row) => sum + row.scores[i], 0) / encoderAuc.length
).toFixed(3));

const description = {
  sections: [
    {
      title: "What it does",
      body: (
        <p>
          Mean quality (Q-M) compares <a href={vocabularyHref("alternative", "mean-quality")}>alternatives</a> by
          their average score across <a href={vocabularyHref("experiment", "mean-quality")}>experiments</a>.
          Unlike mean rank, it keeps the size of the score differences. Winning
          by 0.01 is not the same as winning by 0.10.
        </p>
      ),
    },
    {
      title: "Inputs and output",
      body: (
        <p>
          Start with one comparable <a href={vocabularyHref("quality-score", "mean-quality")}>quality score</a> per
          alternative and <a href={vocabularyHref("experimental-condition", "mean-quality")}>experimental condition</a>.
          The output is one mean score per alternative. Sort those{" "}
          <a href={vocabularyHref("aggregate-score", "mean-quality")}>aggregate scores</a> in the direction of
          better performance to get a <a href={vocabularyHref("consensus-ranking", "mean-quality")}>consensus ranking</a>.
        </p>
      ),
    },
    {
      title: "How it works",
      body: (
        <>
          <p>For each alternative <var>a</var>, add its scores and divide by the number of scores included.</p>
          <div className="method-formula">
            <math display="block" aria-label="Q-M of a equals one over n sub a times the sum from i equals one to n sub a of q sub i of a.">
              <mrow>
                <mtext>Q-M</mtext><mo>(</mo><mi>a</mi><mo>)</mo><mo>=</mo>
                <mfrac><mn>1</mn><msub><mi>n</mi><mi>a</mi></msub></mfrac>
                <munderover>
                  <mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><msub><mi>n</mi><mi>a</mi></msub>
                </munderover>
                <msub><mi>q</mi><mi>i</mi></msub><mo>(</mo><mi>a</mi><mo>)</mo>
              </mrow>
            </math>
          </div>
          <p>
            <strong>Missing scores.</strong> If you omit missing evaluations, <var>n</var><sub>a</sub> counts
            only observed scores and may differ by alternative. Report that count alongside
            each mean. An alternative that fails on difficult datasets may look better
            if you average only its successful runs. If there are no scores to average,
            the mean is undefined.
          </p>
          <p>
            Two other options are to compare only conditions where every alternative has
            a score, or to assign a prespecified fallback score when failure should count
            against an alternative. In the first case, <var>n</var><sub>a</sub> is the
            number of shared conditions. In the second, it also counts the fallback scores.
            The <a href={`${encoderBenchmark}#page=4`}>encoder benchmark (§4)</a> omitted
            missing evaluations. The <a href={`${automlBenchmark}#page=16`}>AutoML Benchmark (§5.1.3)</a> used
            a constant-predictor baseline instead.
          </p>
          <p>
            The linked implementation requires a nonempty score list of the same length
            for each alternative and sorts higher means first. Choose and apply any
            missing-score policy before calling it.
          </p>
        </>
      ),
    },
    {
      title: "Small example",
      body: (
        <>
          <p>
            In this example, inspired by the encoder benchmark, the alternatives are three
            categorical encoders. Dataset is the <a href={vocabularyHref("experimental-factor", "mean-quality")}>experimental factor</a> we
            vary. Each specific dataset is one <a href={vocabularyHref("level", "mean-quality")}>level</a>. Each level,
            together with the fixed ML model, tuning strategy, and{" "}
            <a href={vocabularyHref("quality-metric", "mean-quality")}>quality metric</a> (AUC), defines a different
            experimental condition. The scores are synthetic.
          </p>
          <EncoderAucTable resultLabel="Mean AUC" results={means} />
          <p>
            A wins on mean AUC (0.810). Its 0.98 on Dataset 3 pulls
            its average above B’s and C’s, even though C wins the first two datasets.
          </p>
          <p>
            B wins on <a href="#/method/median-quality">median AUC</a>. Its middle
            score is 0.80, compared with 0.75 for both A and C.
            C wins on <a href="#/method/mean-rank">mean rank</a>. It comes first
            on two datasets, so its ranks of 1, 1, and 3 average to 1.67,
            ahead of A (2.00) and B (2.33). Rank 1 is best.
          </p>
        </>
      ),
    },
    {
      title: "When I’d use it (and when I wouldn’t)",
      body: (
        <p>
          I’d use mean quality when every condition should carry the same weight and
          a score difference has a comparable meaning across conditions. If one
          unusually high or low score drives the ranking, I’d compare it with median
          quality. If even one poor result matters, I’d look at the worst score as well.
        </p>
      ),
    },
  ],
  references: [
    { citation: "Matteucci, Arzamasov, and Böhm (2023). A benchmark of categorical encoders for binary classification, §4.5 and Table 12.", url: `${encoderBenchmark}#page=17` },
    { citation: "Matteucci et al. Generalizability of Experimental Studies, §3.1.", url: terminologySource },
    { citation: "Gijsbers et al. (2024). AMLB: An AutoML Benchmark, §5.1.3.", url: `${automlBenchmark}#page=16` },
    { citation: "MeanQualityAggregator (Q-M) in aggregation_methods.", url: "https://github.com/Arzik1987/aggregation_methods/blob/8e03194c12de8aea2b18bfe1fadc3c0090a870e2/rank_aggregation/_methods/score_based.py#L13-L25" },
  ],
};

export default description;
