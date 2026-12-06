import { useEffect, useRef } from "react";
import { terminologySource, vocabularyHref } from "./vocabulary";

const entries = [
  ["alternative", "Alternative", "An object being compared, such as a categorical encoder or a language model."],
  ["experiment", "Experiment", "An evaluation of the same alternatives under one experimental condition."],
  ["experimental-factor", "Experimental factor", "A dimension of the experimental design, such as the dataset or ML model. A factor can vary or be held fixed."],
  ["level", "Level", "A particular setting of an experimental factor, such as Dataset 1 for the dataset factor."],
  ["experimental-condition", "Experimental condition", "A combination of levels, one for each experimental factor. For example, Dataset 1 with a specified ML model, tuning strategy, and quality metric."],
  ["quality-metric", "Quality metric", "The rule used to measure performance, such as the area under the ROC curve (AUC)."],
  ["quality-score", "Quality score", "The value reported by the metric for one alternative under one condition, such as an AUC of 0.70."],
  ["aggregate-score", "Aggregate score", "A value that combines results for an alternative across experiments, such as its mean AUC."],
  ["consensus-ranking", "Consensus ranking", "The combined ordering of the alternatives across experiments. In a score-based method, it comes from ordering the aggregate scores."],
];

export default function VocabularyPage({ term, from }) {
  const page = useRef(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Vocabulary | Aggregation Methods";
    const entry = [...page.current.querySelectorAll("h2")].find(({ id }) => id === term);
    const target = entry ?? page.current.querySelector("h1");
    target.focus({ preventScroll: true });
    (entry ?? page.current).scrollIntoView({ block: "start" });
    return () => {
      document.title = previousTitle;
    };
  }, [term]);

  return (
    <article className="method-page" ref={page}>
      <nav className="detail-nav" aria-label="Catalogue">
        {from && <a href={`#/method/${from.slug}`}>← Back to {from.name}</a>}
        <a href="#/">{from ? "Browse aggregation methods" : "← Back to aggregation methods"}</a>
      </nav>
      <h1 tabIndex={-1}>Vocabulary</h1>
      <p>Terminology follows <a href={terminologySource}>Can you trust your experiments? Generalizability of Experimental Studies, §3.1</a>.</p>
      <nav aria-label="Vocabulary entries">
        <ul className="vocabulary-index">
          {entries.map(([id, title]) => (
            <li key={id}><a href={vocabularyHref(id, from?.slug)}>{title}</a></li>
          ))}
        </ul>
      </nav>
      {entries.map(([id, title, definition]) => (
        <section key={id}>
          <h2 id={id} tabIndex={-1}>{title}</h2>
          <p>{definition}</p>
        </section>
      ))}
    </article>
  );
}
