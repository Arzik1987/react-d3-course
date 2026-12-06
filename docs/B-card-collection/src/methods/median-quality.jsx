import EncoderAucTable from "../examples/EncoderAucTable";
import { encoderAuc, encoders } from "../examples/encoder-auc";
import { terminologySource, vocabularyHref } from "../vocabulary";

const encoderBenchmark = "https://proceedings.neurips.cc/paper_files/paper/2023/file/ac01e21bb14609416760f790dd8966ae-Paper-Datasets_and_Benchmarks.pdf";
const automlBenchmark = "https://jmlr.org/papers/volume25/22-0493/22-0493.pdf";
const backend = "https://github.com/Arzik1987/aggregation_methods/blob/8e03194c12de8aea2b18bfe1fadc3c0090a870e2/rank_aggregation";
const medians = encoders.map((_, i) => {
  const sorted = encoderAuc.map(({ scores }) => scores[i]).sort((a, b) => a - b);
  const lower = Math.floor((sorted.length - 1) / 2);
  const upper = Math.floor(sorted.length / 2);
  return ((sorted[lower] + sorted[upper]) / 2).toFixed(2);
});

const description = {
  sections: [
    {
      title: "What it does",
      body: <p>Median quality (Q-Md) compares alternatives by their middle quality score across experiments. A very high score can pull up the mean without moving the median at all.</p>,
    },
    {
      title: "Inputs and output",
      body: (
        <p>
          Start with a comparable <a href={vocabularyHref("quality-score", "median-quality")}>quality score</a> for each alternative under each{" "}
          <a href={vocabularyHref("experimental-condition", "median-quality")}>experimental condition</a>.
          The output is one median score per alternative, in the same units as the input.
          Sort those scores in the direction of better performance to get a{" "}
          <a href={vocabularyHref("consensus-ranking", "median-quality")}>consensus ranking</a>.
        </p>
      ),
    },
    {
      title: "How it works",
      body: (
        <>
          <p>For each alternative, sort its scores and take the middle one. If there are two middle scores, take their arithmetic mean.</p>
          <div className="method-formula">
            <math display="block" aria-label="Q-Md of a equals the median of q sub one of a through q sub n sub a of a.">
              <mrow>
                <mtext>Q-Md</mtext><mo>(</mo><mi>a</mi><mo>)</mo><mo>=</mo>
                <mi>median</mi><mo>(</mo><msub><mi>q</mi><mn>1</mn></msub><mo>(</mo><mi>a</mi><mo>)</mo>
                <mo>,</mo><mo>…</mo><mo>,</mo><msub><mi>q</mi><msub><mi>n</mi><mi>a</mi></msub></msub>
                <mo>(</mo><mi>a</mi><mo>)</mo><mo>)</mo>
              </mrow>
            </math>
          </div>
          <p>
            Here, <var>n</var><sub>a</sub> is the number of scores included for alternative <var>a</var>.{" "}
            <strong>Missing scores.</strong> The <a href={`${encoderBenchmark}#page=17`}>encoder benchmark (§7.2.2)</a> calculated each encoder’s median from the datasets on which that encoder had a score.
            If an encoder had no score on a dataset, that dataset was left out of its median but could still count toward another encoder’s median.
            To compare like with like, you can restrict the calculation to datasets where every alternative has a score.
            If a failed run should count against an alternative, another option is to use a prespecified fallback score, such as the score of a baseline predictor.
            For example, <a href={`${automlBenchmark}#page=16`}>Gijsbers et al. (2024), <cite>AMLB: an AutoML Benchmark</cite>, §5.1.3</a> used the score of a constant predictor when an AutoML run failed.
            The linked implementation expects nonempty, equal-length score lists and sorts higher medians first. It does not fill in missing values.
          </p>
        </>
      ),
    },
    {
      title: "Small example",
      body: (
        <>
          <p>
            The <a href={vocabularyHref("alternative", "median-quality")}>alternatives</a> are three categorical encoders.
            We vary the dataset and keep the ML model, tuning strategy, and{" "}
            <a href={vocabularyHref("quality-metric", "median-quality")}>quality metric</a> (AUC) fixed.
            Each dataset gives us a different experimental condition.
            We use the same synthetic scores as in <a href="#/method/mean-quality">Mean quality</a> and <a href="#/method/mean-rank">Mean rank</a>.
          </p>
          <EncoderAucTable resultLabel="Median AUC" results={medians} />
          <p>B wins on median AUC: its middle score is 0.80. A’s 0.98 on dataset 3 is enough to give A the highest mean, but its middle score stays at 0.75. Even raising 0.98 to 1.00 would not change A’s median.</p>
        </>
      ),
    },
    {
      title: "When I’d use it (and when I wouldn’t)",
      body: <p>I’d use the median when I care more about performance in the middle of the observed conditions than about how large the best or worst scores are. I wouldn’t use it alone if a bad result on even one dataset matters. Here A and C tie at 0.75, but their worst scores are 0.70 and 0.60.</p>,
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
      citation: "AMLB: an AutoML Benchmark",
      content: <>Gijsbers et al. (2024). <a href={`${automlBenchmark}#page=16`}>AMLB: an AutoML Benchmark, §5.1.3</a>.</>,
    },
    {
      citation: "MedianQualityAggregator",
      content: <><a href={`${backend}/_methods/score_based.py#L26-L37`}>MedianQualityAggregator implementation</a> and <a href={`${backend}/base.py#L36-L55`}>input validation</a>.</>,
    },
  ],
};

export default description;
