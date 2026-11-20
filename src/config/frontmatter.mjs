const frontmatterPattern = /^---\s*\n([\s\S]*?)\n---\s*\n?/;

export function parseFrontmatter(source, fileName = "Markdown document") {
  const match = source.match(frontmatterPattern);

  if (!match) {
    throw new Error(`${fileName} is missing frontmatter`);
  }

  const data = Object.fromEntries(
    match[1]
      .split("\n")
      .map((line) => line.match(/^([\w-]+):\s*(.*)$/))
      .filter((entry) => entry !== null)
      .map(([, key, value]) => {
        const normalizedValue = value.replace(/^['"]|['"]$/g, "").trim();
        return [
          key,
          normalizedValue === "true" ? true : normalizedValue === "false" ? false : normalizedValue,
        ];
      }),
  );

  return {
    data,
    content: source.slice(match[0].length).trim(),
  };
}
