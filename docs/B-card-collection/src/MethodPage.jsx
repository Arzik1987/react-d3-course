import { useEffect, useRef } from "react";
import { vocabularyHref } from "./vocabulary";
import "./method-page.css";

const descriptions = import.meta.glob("./methods/*.jsx", {
  eager: true,
  import: "default",
});

const defaultSections = [
  "What it does",
  "Inputs and output",
  "How it works",
  "Small example",
  "When I’d use it (and when I wouldn’t)",
];

function referenceHref(value) {
  if (!value) return undefined;

  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") return url.href;
  } catch {
    return undefined;
  }
}

export default function MethodPage({ method }) {
  const heading = useRef(null);
  const description = method && descriptions[`./methods/${method.slug}.jsx`];
  const sections = description?.sections ??
    defaultSections.map((title) => ({ title }));
  const references = description?.references ?? [];
  const title = method?.name ?? "Method not found";

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} | Aggregation Methods`;
    heading.current.focus();
    return () => {
      document.title = previousTitle;
    };
  }, [title]);

  return (
    <article className="method-page">
      <nav className="detail-nav" aria-label="Catalogue">
        <a href="#/">← Back to aggregation methods</a>
        <a href={vocabularyHref(undefined, method?.slug)}>Vocabulary</a>
      </nav>
      <h1 ref={heading} tabIndex={-1}>{title}</h1>
      {method && (
        <>
          <p><strong>Input type:</strong> {method.input === "score" ? "Score" : description?.inputLabel ?? method.input}</p>
          {!description && <p role="status">Draft · Description pending.</p>}
          {sections.map(({ title, body }) => (
            <section key={title}>
              <h2>{title}</h2>
              {body}
            </section>
          ))}
          <section>
            <h2>References</h2>
            {references.length > 0 && (
              <ol>
                {references.map(({ citation, url, content }) => {
                  const href = referenceHref(url);
                  return (
                    <li key={citation}>
                      {content ?? (href ? <a href={href}>{citation}</a> : citation)}
                    </li>
                  );
                })}
              </ol>
            )}
          </section>
        </>
      )}
    </article>
  );
}
