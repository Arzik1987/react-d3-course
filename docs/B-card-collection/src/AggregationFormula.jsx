export function FormulaVariable({ symbol, tilde = false }) {
  const variable = <mi>{symbol}</mi>;
  return tilde ? <mover accent="true">{variable}<mo stretchy="false">~</mo></mover> : variable;
}

function Observation({ symbol, tilde, children }) {
  return (
    <mrow>
      <msub><FormulaVariable symbol={symbol} tilde={tilde} />{children}</msub>
      <mo stretchy="false">(</mo><mi>a</mi><mo stretchy="false">)</mo>
    </mrow>
  );
}

export default function AggregationFormula({ label, symbol, median = false, tilde = false }) {
  const count = <msub><mi>n</mi><mi>a</mi></msub>;
  const spokenSymbol = tilde ? `${symbol} with a tilde` : symbol;
  const expression = median
    ? `the median of ${spokenSymbol} sub one of a through ${spokenSymbol} sub n sub a of a`
    : `one over n sub a times the sum from i equals one through n sub a of ${spokenSymbol} sub i of a`;

  return (
    <div className="method-formula">
      <math display="block" aria-label={`${label} of a equals ${expression}.`}>
        <mrow>
          <mrow>
            <mtext>{label}</mtext>
            <mo stretchy="false">(</mo><mi>a</mi><mo stretchy="false">)</mo>
          </mrow>
          <mo>=</mo>
          {median ? (
            <mrow>
              <mi mathvariant="normal">median</mi>
              <mo stretchy="false">(</mo>
              <Observation symbol={symbol} tilde={tilde}><mn>1</mn></Observation>
              <mo>,</mo><mo>…</mo><mo>,</mo>
              <Observation symbol={symbol} tilde={tilde}>{count}</Observation>
              <mo stretchy="false">)</mo>
            </mrow>
          ) : (
            <mrow>
              <mfrac><mn>1</mn>{count}</mfrac>
              <munderover>
                <mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow>{count}
              </munderover>
              <Observation symbol={symbol} tilde={tilde}><mi>i</mi></Observation>
            </mrow>
          )}
        </mrow>
      </math>
    </div>
  );
}
