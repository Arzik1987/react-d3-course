const description = {
  inputLabel: "Rank",
  sections: [
  { title: "What it does", body: (<>
<p>{"Kemeny–Young chooses the ranking with the smallest total distance to the individual rankings. "}<a href={"https://doi.org/10.1137/0135023"}>{"Young and Levenglick (1978)"}</a>{" characterized the rule as an extension of Condorcet’s principle."}</p>
  </>) },
  { title: "Inputs and output", body: (<>
<p>{"Start with rankings of the same "}<a href={"#/vocabulary/alternative?from=kemeny-young"}>{"alternatives"}</a>{", one ranking per "}<a href={"#/vocabulary/experimental-condition?from=kemeny-young"}>{"experimental condition"}</a>{". The output is a "}<a href={"#/vocabulary/consensus-ranking?from=kemeny-young"}>{"consensus ranking"}</a>{". The total distance belongs to the "}<strong>{"whole order"}</strong>{", not to each alternative separately. More than one order can be optimal."}</p>
  </>) },
  { title: "How it works", body: (<>
<p><strong>{"Count disagreements, then add across experiments."}</strong>{" Compare a proposed ranking with each experiment’s ranking. If one puts A above B and the other puts B above A, that pair adds one to the distance. For example, A > B > C and C > A > B disagree on A versus C and B versus C, so their distance is 2. Add the distances and choose the ranking with the smallest total. "}<a href={"https://archives.iw3c2.org/www10/cdrom/papers/577/"}>{"Dwork et al. (2001, §2.1)"}</a>{" describe this formulation."}</p>
<div className="method-formula">
  <math display="block" aria-label="Total distance of R equals the sum from i equals one to n of d of R and R sub i.">
    <mrow><mtext>TotalDistance</mtext><mo stretchy="false">(</mo><mi>R</mi><mo stretchy="false">)</mo><mo>=</mo>
      <munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover>
      <mi>d</mi><mo stretchy="false">(</mo><mi>R</mi><mo>,</mo><msub><mi>R</mi><mi>i</mi></msub><mo stretchy="false">)</mo>
    </mrow>
  </math>
</div>
<p>{"Here, R is a proposed consensus ranking, Rᵢ is the ranking from experiment i, n is the number of experiments, and d is the distance between two rankings. With complete, untied rankings, every pair either agrees or disagrees, so minimizing total distance gives the same answer as maximizing agreements. "}<strong>{"If rankings contain ties or missing results, specify what the distance counts and whether the consensus itself may contain ties."}</strong></p>
<p><strong>{"Ties within an experiment."}</strong>{" If the consensus must be a strict order, an input tie can count the same against either direction, so it does not favor A over B or B over A. The variant "}<a href={"https://proceedings.neurips.cc/paper_files/paper/2023/file/ac01e21bb14609416760f790dd8966ae-Paper-Datasets_and_Benchmarks.pdf#page=6"}>{"Matteucci et al. (2023, §4.5)"}</a>{" used, following "}<a href={"https://par.nsf.gov/servlets/purl/10295052"}>{"Yoo and Escobedo (2021)"}</a>{", treats a tie as a relation the consensus can also match. It can therefore return a ranking with a tied pair, not just choose among strict orders. Their distance also handles missing ranks; see the normalization option below."}</p>
<p><strong>{"Ties between proposed orders."}</strong>{" Different orders can have the same minimum total distance. For example, suppose three experiments give A > B > C, B > C > A, and C > A > B. Each majority is 2–1. All three of those orders have distance 4: each agrees with five of the nine pairwise comparisons and disagrees with four. Report them as equally supported orders, not as one ranking in which every alternative is tied. If you need one order, specify a secondary rule separately."}</p>
<p><strong>{"Missing results."}</strong>{" A missing result is not a tie: the experiment tells us nothing about that pair. Decide which comparisons to include, how to weight them, and whether failed runs should count against an alternative."}</p>
<ul><li><strong>{"Use only observed pairs."}</strong>{" If an experiment ranks A above B but has no result for C, compare the proposed order with A > B and skip both pairs involving C. Different pairs can then have different amounts of evidence. "}<a href={"https://archives.iw3c2.org/www10/cdrom/papers/577/"}>{"Dwork et al. (2001, §2.1.1)"}</a>{" explain how to compare a proposed order with just the alternatives present in each partial list."}</li>
<li><strong>{"Use only experiments with scores for everyone."}</strong>{" Every pair is then compared on the same set of experiments. Report how many experiments you dropped: dropping failures can make performance look better if those runs concentrated on difficult conditions. "}<a href={"https://jmlr.org/papers/volume25/22-0493/22-0493.pdf#page=16"}>{"Gijsbers et al. (2024, §5.1.3)"}</a>{" discuss that risk."}</li>
<li><strong>{"Make failed runs count against the alternative."}</strong>{" If reliability is part of the comparison, decide in advance whether to rank failed runs below successful ones or assign a fallback score before forming pairs. "}<a href={"https://jmlr.org/papers/volume25/22-0493/22-0493.pdf#page=16"}>{"Gijsbers et al. (2024, §5.1.3)"}</a>{" used the score of a constant predictor. A fallback is not an observed result."}</li>
<li><strong>{"Normalize each experiment’s disagreement."}</strong>{" Compare the proposed order only on the alternatives ranked in that experiment, then divide the disagreement by the number of comparable pairs. An experiment with two ranked alternatives contributes one pair; one with three contributes three. Unlike raw pair counts, normalization stops the second experiment from having three times the influence just because it covers more alternatives. "}<a href={"https://proceedings.neurips.cc/paper_files/paper/2023/file/ac01e21bb14609416760f790dd8966ae-Paper-Datasets_and_Benchmarks.pdf#page=6"}>{"Matteucci et al. (2023, §4.5)"}</a>{" used this variant in their encoder benchmark, drawing on "}<a href={"https://par.nsf.gov/servlets/purl/10295052"}>{"Yoo and Escobedo (2021)"}</a>{" and the distance for incomplete rankings of "}<a href={"https://doi.org/10.1080/0740817X.2015.1109737"}>{"Moreno-Centeno and Escobedo (2016)"}</a>{"."}</li></ul>
  </>) },
  { title: "Small example", body: (<>
<p>{"Three encoders are compared on nine synthetic datasets; only the dataset varies. The rankings are: three A > B > C, one B > A > C, two B > C > A, and three C > A > B. This gives A over B "}<strong>{"6–3"}</strong>{", B over C "}<strong>{"6–3"}</strong>{", and C over A "}<strong>{"5–4"}</strong>{". Each encoder wins one pair and loses one, so "}<a href={"#/method/copeland-pairwise"}>{"Copeland"}</a>{" ties all three."}</p>
<div className="method-table" role="region" aria-label="Agreement and distance for the six possible orders" tabIndex={0}><table>
 <caption>Agreement and distance for the six possible orders</caption><thead><tr><th scope="col">{"Proposed order"}</th><th scope="col">{"Pairwise agreements added"}</th><th scope="col">{"Total agreement"}</th><th scope="col">{"Total distance"}</th></tr></thead>
 <tbody><tr><th scope="row"><strong>{"A > B > C"}</strong></th><td><strong>{"6 + 4 + 6"}</strong></td><td><strong>{"16"}</strong></td><td><strong>{"11"}</strong></td></tr>
<tr><th scope="row">{"A > C > B"}</th><td>{"4 + 6 + 3"}</td><td>{"13"}</td><td>{"14"}</td></tr>
<tr><th scope="row">{"B > A > C"}</th><td>{"3 + 6 + 4"}</td><td>{"13"}</td><td>{"14"}</td></tr>
<tr><th scope="row">{"B > C > A"}</th><td>{"6 + 3 + 5"}</td><td>{"14"}</td><td>{"13"}</td></tr>
<tr><th scope="row">{"C > A > B"}</th><td>{"5 + 3 + 6"}</td><td>{"14"}</td><td>{"13"}</td></tr>
<tr><th scope="row">{"C > B > A"}</th><td>{"3 + 5 + 3"}</td><td>{"11"}</td><td>{"16"}</td></tr></tbody></table></div>
<p><strong>{"Kemeny–Young chooses A > B > C."}</strong>{" The nine datasets give 27 pairwise comparisons in total. This order agrees with 16 and disagrees with 11, the smallest total distance. No order can preserve all three majorities. Reversing the narrow 5–4 majority adds one disagreement compared with keeping it; reversing either 6–3 majority adds three."}</p>
  </>) },
  { title: "When I’d use it (and when I wouldn’t)", body: (<>
<p>{"I’d use Kemeny–Young when I want a single order that respects as much of the pairwise evidence as possible, especially if the size of each majority matters. I wouldn’t use it to capture the size of an AUC difference: six close wins and six comfortable wins contribute equally. I’d also be cautious with many alternatives: exact optimization is NP-hard "}<a href={"https://archives.iw3c2.org/www10/cdrom/papers/577/"}>{"(Dwork et al., 2001, Appendix B)"}</a>{", and a heuristic result need not be optimal."}</p>
  </>) },
  ],
  references: [
  { citation: "Source 1", content: <>{"Kemeny, J. G. (1959). "}<a href={"https://www.jstor.org/stable/20026529"}><em>{"Mathematics without Numbers"}</em></a>{". Daedalus, 88(4)."}</> },
  { citation: "Source 2", content: <>{"Young, H. P., & Levenglick, A. (1978). "}<a href={"https://doi.org/10.1137/0135023"}><em>{"A Consistent Extension of Condorcet’s Election Principle"}</em></a>{". SIAM Journal on Applied Mathematics, 35(2)."}</> },
  { citation: "Source 3", content: <>{"Young, H. P. (1988). "}<a href={"https://www.cambridge.org/core/journals/american-political-science-review/article/abs/condorcets-theory-of-voting/ECA771E9F03D580843319566957ACC40"}><em>{"Condorcet’s Theory of Voting"}</em></a>{". American Political Science Review, 82(4), 1231–1244."}</> },
  { citation: "Source 4", content: <>{"Dwork, C., Kumar, R., Naor, M., & Sivakumar, D. (2001). "}<a href={"https://archives.iw3c2.org/www10/cdrom/papers/577/"}><em>{"Rank Aggregation Methods for the Web"}</em></a>{". WWW, §2 and Appendix B."}</> },
  { citation: "Source 5", content: <>{"Gijsbers, P., Bueno, M. L. P., Coors, S., LeDell, E., Poirier, S., Thomas, J., Bischl, B., & Vanschoren, J. (2024). "}<a href={"https://jmlr.org/papers/volume25/22-0493/22-0493.pdf#page=16"}><em>{"AMLB: an AutoML Benchmark"}</em></a>{". Journal of Machine Learning Research, §5.1.3."}</> },
  { citation: "Source 6", content: <>{"Matteucci, F., Arzamasov, V., & Böhm, K. (2023). "}<a href={"https://proceedings.neurips.cc/paper_files/paper/2023/file/ac01e21bb14609416760f790dd8966ae-Paper-Datasets_and_Benchmarks.pdf#page=6"}><em>{"A benchmark of categorical encoders for binary classification"}</em></a>{". NeurIPS, §4.5."}</> },
  { citation: "Source 7", content: <>{"Yoo, Y., & Escobedo, A. R. (2021). "}<a href={"https://par.nsf.gov/servlets/purl/10295052"}><em>{"A New Binary Programming Formulation and Social Choice Property for Kemeny Rank Aggregation"}</em></a>{". Decision Analysis 18(4), 296–320. "}<a href={"https://doi.org/10.1287/deca.2021.0433"}>{"DOI"}</a>{"."}</> },
  { citation: "Source 8", content: <>{"Moreno-Centeno, E., & Escobedo, A. R. (2016). "}<a href={"https://doi.org/10.1080/0740817X.2015.1109737"}><em>{"Axiomatic aggregation of incomplete rankings"}</em></a>{". IIE Transactions, 48(6), 475–488."}</> },
  { citation: "Implementation", content: <><strong>{"Implementation:"}</strong>{" "}<a href={"https://github.com/Arzik1987/aggregation_methods/blob/8e03194c12de8aea2b18bfe1fadc3c0090a870e2/rank_aggregation/_methods/rank_based.py#L189-L213"}>{"Kemeny–Young in the aggregation methods repository"}</a>{"."}</> },
  ],
};

export default description;
