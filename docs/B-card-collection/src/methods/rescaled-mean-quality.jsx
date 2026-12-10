import AggregationFormula, { FormulaVariable } from "../AggregationFormula";
import { encoderAuc, encoders } from "../examples/encoder-auc";
import EncoderAucTable from "../examples/EncoderAucTable";

const format = (score) => String(Number(score.toFixed(3)));
const rescaled = encoderAuc.flatMap(({ scores }) => {
  const minimum = Math.min(...scores);
  const range = Math.max(...scores) - minimum;
  return range === 0 ? [] : [scores.map((score) => (score - minimum) / range)];
});
const means = encoders.map((_, column) => format(
  rescaled.reduce((sum, row) => sum + row[column], 0) / rescaled.length,
));

function endpointTerm(endpoint) {
  return (
    <msubsup><mi>q</mi><mi>i</mi><mtext>{endpoint}</mtext></msubsup>
  );
}

function rescalingFormula() {
  const argument = <mrow><mo stretchy="false">(</mo><mi>a</mi><mo stretchy="false">)</mo></mrow>;
  return (
    <div className="method-formula">
      <math display="block" aria-label="Rescaled q sub i of a equals q sub i of a minus the minimum score in experiment i, divided by the maximum minus the minimum in experiment i.">
        <mrow>
          <msub><FormulaVariable symbol="q" tilde /><mi>i</mi></msub>{argument}
          <mo>=</mo>
          <mfrac>
            <mrow><msub><mi>q</mi><mi>i</mi></msub>{argument}<mo>−</mo>{endpointTerm("min")}</mrow>
            <mrow>{endpointTerm("max")}<mo>−</mo>{endpointTerm("min")}</mrow>
          </mfrac>
        </mrow>
      </math>
    </div>
  );
}

const description = {
  sections: [
    {
      title: "What it does",
      body: (
        <>
          <p>{"Rescaled mean quality (Q-RM) compares "}<a href={"#/vocabulary/alternative?from=rescaled-mean-quality"}>{"alternatives"}</a>{" by their average position within the observed score range of each "}<a href={"#/vocabulary/experiment?from=rescaled-mean-quality"}>{"experiment"}</a>{". It keeps the size of score gaps relative to that range. A gap of 0.05 is half a range of 0.10, but only a quarter of a range of 0.20."}</p>
        </>
      ),
    },
    {
      title: "Inputs and output",
      body: (
        <>
          <p>{"Start with one "}<a href={"#/vocabulary/quality-score?from=rescaled-mean-quality"}>{"quality score"}</a>{" per alternative and "}<a href={"#/vocabulary/experimental-condition?from=rescaled-mean-quality"}>{"experimental condition"}</a>{". The formula below assumes higher scores are better. For a metric where lower is better, reverse the score direction before rescaling. The output is one "}<a href={"#/vocabulary/aggregate-score?from=rescaled-mean-quality"}>{"aggregate score"}</a>{" between 0 and 1 per alternative. Higher values come first in the "}<a href={"#/vocabulary/consensus-ranking?from=rescaled-mean-quality"}>{"consensus ranking"}</a>{"."}</p>
        </>
      ),
    },
    {
      title: "How it works",
      body: (
        <>
          <p>{"In each experiment, subtract the lowest score from every score and divide by the difference between the highest and lowest scores. This puts the lowest at 0 and the highest at 1. Then average the rescaled scores for each alternative. "}<a href={"https://proceedings.neurips.cc/paper_files/paper/2023/file/ac01e21bb14609416760f790dd8966ae-Paper-Datasets_and_Benchmarks.pdf#page=18"}>{"Matteucci et al. (2023), §4.5 and Table 12"}</a>{" give this min–max formula."}</p>
          {rescalingFormula()}
          <AggregationFormula label="Q-RM" symbol="q" tilde />
          <p>{"Here, "}<em>{"qᵢ(a)"}</em>{" is alternative "}<em>{"a"}</em>{"’s score in experiment "}<em>{"i"}</em>{". The minimum and maximum are taken across alternatives in that experiment. "}<em>{"nₐ"}</em>{" is the number of rescaled scores included for "}<em>{"a"}</em>{". The mean is defined when "}<em>{"nₐ"}</em>{" is at least one."}</p>
          <p><strong>{"Choice of scale."}</strong>{" "}<a href={"https://proceedings.neurips.cc/paper_files/paper/2023/file/ac01e21bb14609416760f790dd8966ae-Paper-Datasets_and_Benchmarks.pdf#page=18"}>{"Table 12 of Matteucci et al. (2023)"}</a>{" and the worked example below divide by the full range (maximum minus minimum). The "}<a href={"https://github.com/DrCohomology/EncoderBenchmarking/blob/f3e2f35618fcef35cece308ed83b821a868d00ad/src/rank_utils.py#L143-L152"}>{"released encoder benchmark code"}</a>{" divides by the interquartile range (75th minus 25th percentile) instead."}</p>
          <p><strong>{"Zero score range."}</strong>{" If all scores in an experiment are equal, the denominator is zero. Omit that experiment for all alternatives: it provides no basis for distinguishing them. If none remain for an alternative, its rescaled mean is undefined."}</p>
          <p><strong>{"Missing scores."}</strong>{" Decide which values enter both the range and the mean before calculating either."}</p>
          <ul>
            <li><strong>{"Use each alternative’s observed scores."}</strong>{" Calculate the endpoints from the available scores in each experiment and average the resulting values separately for each alternative. A missing score can change the endpoints and thus change "}<em>{"other"}</em>{" alternatives’ rescaled scores. The means can also cover different experiments; report how many contribute to each mean. "}<a href={"https://proceedings.neurips.cc/paper_files/paper/2023/file/ac01e21bb14609416760f790dd8966ae-Paper-Datasets_and_Benchmarks.pdf#page=17"}>{"Matteucci et al. (2023), §7.2.2"}</a>{" omit missing evaluations from their heuristic calculations."}</li>
            <li><strong>{"Keep only experiments with scores for everyone."}</strong>{" Drop any incomplete experiment for all alternatives. This keeps both the comparison group and the experiments the same for everyone, but can leave out difficult conditions. For example, "}<a href={"https://wires.onlinelibrary.wiley.com/doi/full/10.1002/wics.1626"}>{"Hornung et al. (2024), §3.3.1"}</a>{" compare predictive performance only on repetitions where all seven methods produced a result."}</li>
            <li><strong>{"Prespecify a fallback for failed runs."}</strong>{" If failures should count against an alternative, choose a fallback score before rescaling and distinguish it from an observed score. If it sets a new minimum, it changes the rescaled scores for the others too. "}<a href={"https://jmlr.org/papers/volume25/22-0493/22-0493.pdf#page=17"}>{"Gijsbers et al. (2024), §5.1.3"}</a>{" use the score of a constant predictor as the fallback in their AutoML benchmark."}</li>
          </ul>
        </>
      ),
    },
    {
      title: "Small example",
      body: (
        <>
          <p>{"The alternatives are three categorical encoders, A, B and C. We vary the dataset and keep the ML model, tuning strategy and "}<a href={"#/vocabulary/quality-metric?from=rescaled-mean-quality"}>{"quality metric"}</a>{" (AUC) fixed. We use the same synthetic scores as in "}<a href={"#/method/mean-quality"}>{"Mean quality"}</a>{". Higher AUC is better."}</p>
          <EncoderAucTable
            caption="Synthetic AUC scores and rescaled scores by dataset"
            resultLabel="Mean rescaled AUC"
            results={means}
            formatScore={(score, row, column) => `${format(score)} → ${format(rescaled[row][column])}`}
          />
          <p>{"Each cell shows raw AUC → rescaled score. On Dataset 1, A’s score becomes (0.7 − 0.65) / (0.75 − 0.65) = 0.5. To get the footer, average down each column using the unrounded rescaled values. For C, that is (1 + 1 + 0) / 3 ≈ 0.667. A wins on raw mean AUC because of its 0.98 on Dataset 3. After rescaling, that win contributes 1, the same as either of C’s wins. Like "}<a href={"#/method/mean-rank"}>{"Mean rank"}</a>{", Q-RM puts C first here, but it can distinguish a second-place score close to the winner from one close to last place."}</p>
        </>
      ),
    },
    {
      title: "When I’d use it (and when I wouldn’t)",
      body: (
        <>
          <p>{"I’d use Q-RM when I care about how far apart the alternatives are "}<em>{"relative to the spread in each experiment"}</em>{". I’d keep the raw scores alongside it: a dataset where the alternatives barely differ still gets stretched from 0 to 1, and adding an alternative with a new minimum or maximum can change everyone else’s rescaled scores. "}<a href={"https://www.oecd.org/content/dam/oecd/en/publications/reports/2008/08/handbook-on-constructing-composite-indicators-methodology-and-user-guide_g1gh9301/9789264043466-en.pdf#page=87"}>{"OECD et al. (2008), §5.3"}</a>{" discuss this sensitivity to extreme values and narrow ranges."}</p>
        </>
      ),
    },
  ],
  references: [
    {
      "citation": "Matteucci, F., Arzamasov, V., & Böhm, K. (2023). A benchmark of categorical encoders for binary classification. §4.5, §7.2.2 and Table 12.",
      "url": "https://proceedings.neurips.cc/paper_files/paper/2023/file/ac01e21bb14609416760f790dd8966ae-Paper-Datasets_and_Benchmarks.pdf"
    },
    {
      "citation": "OECD, European Union, & EC Joint Research Centre. (2008). Handbook on Constructing Composite Indicators: Methodology and User Guide. §5.3, Min-Max.",
      "url": "https://www.oecd.org/content/dam/oecd/en/publications/reports/2008/08/handbook-on-constructing-composite-indicators-methodology-and-user-guide_g1gh9301/9789264043466-en.pdf#page=87"
    },
    {
      "citation": "Hornung, R., Ludwigs, F., Hagenberg, J., & Boulesteix, A.-L. (2024). Prediction approaches for partly missing multi-omics covariate data: A literature review and an empirical comparison study. §3.3.1.",
      "url": "https://wires.onlinelibrary.wiley.com/doi/full/10.1002/wics.1626"
    },
    {
      "citation": "Gijsbers, P., Bueno, M. L. P., Coors, S., LeDell, E., Poirier, S., Thomas, J., Bischl, B., & Vanschoren, J. (2024). AMLB: an AutoML Benchmark. §5.1.3.",
      "url": "https://jmlr.org/papers/volume25/22-0493/22-0493.pdf#page=17"
    }
  ],
};

export default description;
