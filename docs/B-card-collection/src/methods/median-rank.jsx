import EncoderAucTable from "../examples/EncoderAucTable";
import { encoderRanks, encoders } from "../examples/encoder-auc";
import { vocabularyHref } from "../vocabulary";
import {
  automlBenchmark, automlReference, backend, demsar, demsarReference,
  encoderBenchmark, encoderReference,
} from "./references";

const medianRanks = encoders.map((_, column) => {
  const sorted = encoderRanks.map((row) => row[column]).sort((a, b) => a - b);
  const lower = Math.floor((sorted.length - 1) / 2);
  const upper = Math.floor(sorted.length / 2);
  return (sorted[lower] + sorted[upper]) / 2;
});

const description = {
  inputLabel: "Rank",
  sections: [
    {
      title: "What it does",
      body: <p>Median rank (R-Md) compares alternatives by their middle finishing position across experiments. Like mean rank, it counts places, not score gaps. The difference is that it takes the median of those places instead of averaging them all.</p>,
    },
    {
      title: "Inputs and output",
      body: (
        <p>
          Start with the ranks of the <a href={vocabularyHref("alternative", "median-rank")}>alternatives</a> under each{" "}
          <a href={vocabularyHref("experimental-condition", "median-rank")}>experimental condition</a>, with rank 1 meaning best.
          If you have scores instead, rank the alternatives separately in each experiment, using the direction of the metric.
          The output is one median rank per alternative. Lower medians come first in the{" "}
          <a href={vocabularyHref("consensus-ranking", "median-rank")}>consensus ranking</a>.
        </p>
      ),
    },
    {
      title: "How it works",
      body: (
        <>
          <p>Sort the ranks and take the middle one. If there are two middle ranks, average them.</p>
          <div className="method-formula">
            <math display="block" aria-label="R-Md of a equals the median of r sub one of a through r sub n sub a of a, with n sub a at least one.">
              <mrow>
                <mtext>R-Md</mtext><mo>(</mo><mi>a</mi><mo>)</mo><mo>=</mo>
                <mi>median</mi><mo>(</mo><msub><mi>r</mi><mn>1</mn></msub><mo>(</mo><mi>a</mi><mo>)</mo>
                <mo>,</mo><mo>…</mo><mo>,</mo><msub><mi>r</mi><msub><mi>n</mi><mi>a</mi></msub></msub>
                <mo>(</mo><mi>a</mi><mo>)</mo><mo>)</mo><mo>,</mo><mspace width="1em" />
                <msub><mi>n</mi><mi>a</mi></msub><mo>≥</mo><mn>1</mn>
              </mrow>
            </math>
          </div>
          <p>Here, <var>r</var><sub>i</sub>(<var>a</var>) is alternative <var>a</var>’s rank in the <var>i</var>-th included experiment, and <var>n</var><sub>a</sub> is the number of ranks included. If no ranks are included, the median is undefined.</p>
          <p>
            <strong>Ties within an experiment.</strong> Use the same rule for turning equal scores into ranks in every experiment.
            A common rule, used by <a href={demsar}>Demšar (2006, §3.2.2)</a> when ranking classifiers within each dataset for the Friedman test, is to give each tied alternative the average of the positions it shares (a <em>midrank</em>).
            When higher scores are better, 0.90, 0.90, and 0.80 produce ranks of 1.5, 1.5, and 3.
            This rule applies before aggregation, whether the next step takes the mean or the median.
          </p>
          <p><strong>Ties in the consensus ranking.</strong> Equal median ranks are ties. If you need a single ordering, choose a secondary criterion in advance and report it separately from the median ranks.</p>
          <p><strong>Missing scores.</strong> Decide how to handle missing scores before you aggregate the ranks. There are three common choices:</p>
          <ul>
            <li>
              <strong>Use each alternative’s available ranks.</strong> <a href={`${encoderBenchmark}#page=17`}>Matteucci et al. (2023, §7.2.2 and Table 12)</a> used this approach.
              An encoder with no score on a dataset received no rank, but the other encoders’ ranks on that dataset still counted.
              First out of two and first out of five both count as rank 1, and the medians can be based on different experiments. Report how many ranks went into each median.
            </li>
            <li>
              <strong>Use only experiments with scores for everyone.</strong> This keeps the comparison on the same set of experiments.
              Report how many you dropped. If missing results cluster on difficult datasets, this can leave an overly favorable picture, a risk discussed by{" "}
              <a href={`${automlBenchmark}#page=16`}>Gijsbers et al. (2024, §5.1.3)</a>.
            </li>
            <li>
              <strong>Make failed runs count against the alternative.</strong> If reliability is part of the comparison, you can decide upfront to rank failures below successful runs and give multiple failures the midrank of the remaining positions.
              That is a penalty, not evidence that the missing scores were low. Another option is to assign a predefined fallback score before ranking.{" "}
              <a href={`${automlBenchmark}#page=17`}>Gijsbers et al. (2024, §5.1.3)</a> used the score of a constant predictor rather than assigning last place.
            </li>
          </ul>
          <p>Report which rule you used. The catalogue’s linked implementation takes rank lists of the same nonzero length. It does not rank scores or decide how to handle missing results for you.</p>
        </>
      ),
    },
    {
      title: "Small example",
      body: (
        <>
          <p>
            The alternatives are three categorical encoders, A, B and C.
            We vary the dataset and keep the ML model, tuning strategy and{" "}
            <a href={vocabularyHref("quality-metric", "median-rank")}>quality metric</a> (AUC) fixed.
            We use the same synthetic scores as in <a href="#/method/mean-quality">Mean quality</a> and <a href="#/method/median-quality">Median quality</a>.
            Higher AUC is better, so the highest AUC on each dataset gets rank 1.
          </p>
          <EncoderAucTable
            caption="Synthetic AUC scores and ranks by dataset"
            resultLabel="Median rank"
            results={medianRanks.map((rank) => rank === Math.min(...medianRanks) ? <strong key={rank}>{rank}</strong> : rank)}
            formatScore={(score, row, column) => `${score.toFixed(2)} → ${encoderRanks[row][column]}`}
          />
          <p>
            C comes first under both median rank and <a href="#/method/mean-rank">mean rank</a>.
            Its ranks are 1, 1 and 3, so its median is 1.
            A and B have different rank lists, but the middle rank is 2 for both.
            Mean rank puts A ahead of B (2.00 vs. 2.33).
            Median quality instead puts B first because it takes the middle <strong>AUC</strong>, not the middle <strong>position</strong>.
          </p>
        </>
      ),
    },
    {
      title: "When I’d use it (and when I wouldn’t)",
      body: <p>I’d use median rank if I want to know where an alternative typically finishes and don’t want an unusually good or bad placement to pull the result as much as it can pull the mean. I wouldn’t report it on its own if consistency matters. Here, A finishes first, second and third. B finishes second twice and third once. Their medians are the same, but their rank lists tell different stories.</p>,
    },
  ],
  references: [
    demsarReference,
    encoderReference,
    automlReference,
    {
      citation: "MedianRankAggregator",
      content: <>Implementation: <a href={`${backend}/_methods/rank_based.py#L23-L32`}>MedianRankAggregator</a> and <a href={`${backend}/base.py#L38-L59`}>input validation and sorting</a>.</>,
    },
  ],
};

export default description;
