import { encoderAuc, encoders } from "./encoder-auc";

export default function EncoderAucTable({
  resultLabel,
  results,
  caption = "Synthetic AUC scores by dataset",
  formatScore = (score) => score.toFixed(2),
}) {
  return (
    <div className="method-table" role="region" aria-label={caption} tabIndex={0}>
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Dataset</th>
            {encoders.map((encoder) => <th key={encoder} scope="col">{encoder}</th>)}
          </tr>
        </thead>
        <tbody>
          {encoderAuc.map(({ dataset, scores }, rowIndex) => (
            <tr key={dataset}>
              <th scope="row">{dataset}</th>
              {encoders.map((encoder, i) => <td key={encoder}>{formatScore(scores[i], rowIndex, i)}</td>)}
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">{resultLabel}</th>
            {encoders.map((encoder, i) => <td key={encoder}>{results[i]}</td>)}
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
