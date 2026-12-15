/**
 * Keep post-processing intentionally conservative. Do not rewrite claims,
 * names, numbers, quotations, citations, URLs, or code blocks here.
 */
export function postProcessHumanizedText(rawText: string): string {
  let text = rawText.trim();
  const wrapper = text.match(
    /^<(?:rewritten_text|output)>\s*([\s\S]*?)\s*<\/(?:rewritten_text|output)>$/i
  );

  if (wrapper) text = wrapper[1].trim();

  return text;
}
