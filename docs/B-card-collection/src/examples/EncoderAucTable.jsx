import { encoderAuc, encoders } from "./encoder-auc";

export default function EncoderAucTable({ resultLabel, results }) {
  return (
    <div className="method-table" role="region" aria-label="Synthetic encoder AUC table" tabIndex={0}>
      <table>
        <caption>Synthetic AUC scores by dataset</caption>
        <thead>
          <tr>
            <th scope="col">Dataset</th>
            {encoders.map((encoder) => <th key={encoder} scope="col">{encoder}</th>)}
          </tr>
        </thead>
        <tbody>
          {encoderAuc.map(({ dataset, scores }) => (
            <tr key={dataset}>
              <th scope="row">{dataset}</th>
              {encoders.map((encoder, i) => <td key={encoder}>{scores[i].toFixed(2)}</td>)}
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
