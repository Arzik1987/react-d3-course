import EncoderAucTable from "../examples/EncoderAucTable";
import { encoderAuc, encoders } from "../examples/encoder-auc";
import { vocabularyHref } from "../vocabulary";

import {
  automlBenchmark, automlReference, backend, encoderBenchmark, encoderReference,
  terminologyReference,
} from "./references";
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
            Here, <var>q</var><sub>i</sub>(<var>a</var>) is alternative <var>a</var>’s score in the <var>i</var>th included experiment, and <var>n</var><sub>a</sub> is the number of scores included.
          </p>
          <p><strong>Missing scores.</strong> Choose how to handle missing scores before taking the median.</p>
          <ul>
            <li>
              <strong>Use each alternative’s observed scores.</strong> <a href={`${encoderBenchmark}#page=17`}>Matteucci et al. (2023), §7.2.2 and Table 12</a> computed both mean and median quality from each encoder’s own observed scores.
              A dataset missing a score for one encoder could still count for the others.
            </li>
            <li>
              <strong>Use only experiments with scores for everyone.</strong> To compare like with like, you can restrict the calculation to datasets where every alternative has a score.
            </li>
            <li>
              <strong>Make failed runs count against the alternative.</strong> If a failed run should count against an alternative, another option is to use a prespecified fallback score, such as the score of a baseline predictor.
              For example, <a href={`${automlBenchmark}#page=16`}>Gijsbers et al. (2024), §5.1.3</a> used the score of a constant predictor when an AutoML run failed.
            </li>
          </ul>
          <p>The linked implementation expects nonempty, equal-length score lists and sorts higher medians first. It does not fill in missing values.</p>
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
    encoderReference,
    terminologyReference,
    automlReference,
    {
      citation: "MedianQualityAggregator",
      content: <>Implementation: <a href={`${backend}/_methods/score_based.py#L28-L40`}>MedianQualityAggregator</a> and <a href={`${backend}/base.py#L38-L59`}>sorting and input validation</a>.</>,
    },
  ],
};

export default description;
