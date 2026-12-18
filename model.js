// Runs the exported TF-IDF + Logistic Regression model in the browser.
// Mirrors scikit-learn: lowercase, tokens of 2+ word characters, 1-2 grams,
// sublinear tf (1 + log tf), idf weighting, L2 normalisation, sigmoid.
export function tokenize(text) {
  return (text.toLowerCase().match(/[\p{L}\p{N}_]+/gu) || []).filter(t => t.length >= 2);
}

export function analyse(model, text) {
  const toks = tokenize(text);
  const grams = [...toks];
  for (let i = 0; i + 1 < toks.length; i++) grams.push(toks[i] + " " + toks[i + 1]);
  const counts = new Map();
  for (const g of grams) {
    const j = model.vocab[g];
    if (j !== undefined) counts.set(j, (counts.get(j) || 0) + 1);
  }
  let norm = 0;
  const vals = new Map();
  for (const [j, c] of counts) {
    const v = (1 + Math.log(c)) * model.idf[j];
    vals.set(j, v); norm += v * v;
  }
  norm = Math.sqrt(norm) || 1;
  let z = model.intercept;
  const contrib = new Map();   // per-term contribution to the decision
  for (const [j, v] of vals) {
    const c = (v / norm) * model.coef[j];
    z += c; contrib.set(j, c);
  }
  const p = 1 / (1 + Math.exp(-z));
  return { p, contrib, known: counts.size, tokens: toks.length };
}
