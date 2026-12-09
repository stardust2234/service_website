import { marked } from "marked";

export function renderMarkdown(
  content: string,
  replacements: Record<string, string> = {},
) {
  const resolvedContent = content.replace(
    /\{\{(\w+)\}\}/g,
    (_, key: string) => replacements[key] ?? `{{${key}}}`,
  );

  return marked.parse(resolvedContent);
}
