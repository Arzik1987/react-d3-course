export const terminologySource = "https://arxiv.org/html/2406.17374v3#S3.SS1";

export function vocabularyHref(term, from) {
  const entry = term ? `/${term}` : "";
  const origin = from ? `?from=${encodeURIComponent(from)}` : "";
  return `#/vocabulary${entry}${origin}`;
}
